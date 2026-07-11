<?php
// Handle feedback deletion — only the owner can delete
session_start();
require_once __DIR__ . '/../config/db.php';


if (!isset($_POST['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $_POST['csrf_token'])) {
    die('Invalid CSRF token. Please go back and try again.');
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !isset($_SESSION['user_id'])) {
    header('Location: ../feedback.php');
    exit;
}

$id = intval($_POST['id'] ?? 0);
if ($id <= 0) {
    header('Location: ../feedback.php');
    exit;
}

try {
    // Only delete if the logged-in user owns this feedback
    $stmt = $pdo->prepare('DELETE FROM feedbacks WHERE id = ? AND user_id = ?');
    $stmt->execute([$id, $_SESSION['user_id']]);
    header('Location: ../feedback.php');
    exit;
} catch (PDOException $e) {
    header('Location: ../feedback.php?error=db_error');
    exit;
}
