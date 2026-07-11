<?php
// Handle craft creation submission with file upload
session_start();
require_once __DIR__ . '/../config/db.php';


if (!isset($_POST['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $_POST['csrf_token'])) {
    die('Invalid CSRF token. Please go back and try again.');
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../submit.php');
    exit;
}

if (!isset($_SESSION['user_id'])) {
    header('Location: ../login.php?error=login_required');
    exit;
}

$name     = trim($_POST['name'] ?? '');
$category = $_POST['category'] ?? '';
$desc     = trim($_POST['description'] ?? '');

$allowed_cats = ['origami', 'quilling', 'clay', 'diy'];

if (empty($name) || empty($desc) || !in_array($category, $allowed_cats)) {
    header('Location: ../submit.php?error=empty_fields');
    exit;
}

// Handle file upload
$image_path = null;
if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
    $file = $_FILES['image'];

    // Validate MIME type
    $allowed_types = ['image/jpeg', 'image/png', 'image/webp'];
    $finfo = finfo_open(FILEINFO_MIME_TYPE);
    $mime = finfo_file($finfo, $file['tmp_name']);
    finfo_close($finfo);

    if (!in_array($mime, $allowed_types)) {
        header('Location: ../submit.php?error=invalid_file');
        exit;
    }

    // Validate file size (max 2MB)
    if ($file['size'] > 2 * 1024 * 1024) {
        header('Location: ../submit.php?error=invalid_file');
        exit;
    }

    // Generate unique filename
    $ext_map = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
    $ext = $ext_map[$mime];
    $filename = uniqid('craft_', true) . '.' . $ext;
    $upload_dir = __DIR__ . '/../assets/img/uploads/';
    $dest = $upload_dir . $filename;

    if (!move_uploaded_file($file['tmp_name'], $dest)) {
        header('Location: ../submit.php?error=upload_failed');
        exit;
    }

    $image_path = 'assets/img/uploads/' . $filename;
}

try {
    $stmt = $pdo->prepare('INSERT INTO creations (user_id, name, category, image_path, description) VALUES (?, ?, ?, ?, ?)');
    $stmt->execute([$_SESSION['user_id'], $name, $category, $image_path, $desc]);
    header('Location: ../submit.php?success=1');
    exit;
} catch (PDOException $e) {
    header('Location: ../submit.php?error=db_error');
    exit;
}
