<?php
// Handle comment submission
session_start();
require_once __DIR__ . '/../config/db.php';


if (!isset($_POST['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $_POST['csrf_token'])) {
    die('Invalid CSRF token. Please go back and try again.');
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../categories.php');
    exit;
}

if (!isset($_SESSION['user_id'])) {
    header('Location: ../login.php?error=login_required');
    exit;
}

$category = $_POST['category'] ?? '';
$text = trim($_POST['comment_text'] ?? '');

$allowed_cats = ['origami', 'quilling', 'clay', 'diy'];
if (!in_array($category, $allowed_cats) || empty($text)) {
    header('Location: ../categories.php');
    exit;
}

try {
    $stmt = $pdo->prepare('INSERT INTO comments (category, user_id, comment_text) VALUES (?, ?, ?)');
    $stmt->execute([$category, $_SESSION['user_id'], $text]);
    header("Location: ../categories.php#$category");
    exit;
} catch (PDOException $e) {
    header('Location: ../categories.php?error=db_error');
    exit;
}
