<?php
// Handle feedback submission
session_start();
require_once __DIR__ . '/../config/db.php';


if (!isset($_POST['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $_POST['csrf_token'])) {
    die('Invalid CSRF token. Please go back and try again.');
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../feedback.php');
    exit;
}

// Must be logged in
if (!isset($_SESSION['user_id'])) {
    header('Location: ../login.php?error=login_required');
    exit;
}

$text = trim($_POST['feedback_text'] ?? '');

if (empty($text)) {
    header('Location: ../feedback.php?error=empty');
    exit;
}

try {
    $stmt = $pdo->prepare('INSERT INTO feedbacks (user_id, feedback_text) VALUES (?, ?)');
    $stmt->execute([$_SESSION['user_id'], $text]);
    header('Location: ../feedback.php?success=1');
    exit;
} catch (PDOException $e) {
    header('Location: ../feedback.php?error=db_error');
    exit;
}
