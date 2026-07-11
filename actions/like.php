<?php
// Handle likes for feedback and comments
session_start();
require_once __DIR__ . '/../config/db.php';


if (!isset($_POST['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $_POST['csrf_token'])) {
    die('Invalid CSRF token. Please go back and try again.');
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../index.php');
    exit;
}

$type = $_POST['type'] ?? '';      // 'feedback' or 'comment'
$id = intval($_POST['id'] ?? 0);
$redirect = $_POST['redirect'] ?? 'index.php';

// Sanitize redirect to prevent open redirect
$allowed_pages = ['feedback.php', 'categories.php', 'index.php'];
if (!in_array($redirect, $allowed_pages)) {
    $redirect = 'index.php';
}

if ($id <= 0 || !in_array($type, ['feedback', 'comment'])) {
    header("Location: ../$redirect");
    exit;
}

try {
    if ($type === 'feedback') {
        $stmt = $pdo->prepare('UPDATE feedbacks SET likes = likes + 1 WHERE id = ?');
    } else {
        $stmt = $pdo->prepare('UPDATE comments SET likes = likes + 1 WHERE id = ?');
    }
    $stmt->execute([$id]);

    header("Location: ../$redirect");
    exit;
} catch (PDOException $e) {
    header("Location: ../$redirect");
    exit;
}
