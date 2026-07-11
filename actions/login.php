<?php
// Handle user login
session_start();
require_once __DIR__ . '/../config/db.php';


if (!isset($_POST['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $_POST['csrf_token'])) {
    die('Invalid CSRF token. Please go back and try again.');
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../login.php');
    exit;
}

$username = trim($_POST['username'] ?? '');
$password = $_POST['password'] ?? '';

// Validate input
if (empty($username) || empty($password)) {
    header('Location: ../login.php?error=empty_fields');
    exit;
}

try {
    // Find user by username
    $stmt = $pdo->prepare('SELECT id, username, password_hash FROM users WHERE username = ?');
    $stmt->execute([$username]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($password, $user['password_hash'])) {
        header('Location: ../login.php?error=invalid_credentials');
        exit;
    }

    // Set session
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['username'] = $user['username'];
    session_regenerate_id(true); // Prevent session fixation

    header('Location: ../index.php');
    exit;

} catch (PDOException $e) {
    header('Location: ../login.php?error=db_error');
    exit;
}
