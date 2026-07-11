<?php
// Handle user registration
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
    header('Location: ../register.php?error=empty_fields');
    exit;
}

if (strlen($username) < 3 || strlen($username) > 50) {
    header('Location: ../register.php?error=username_length');
    exit;
}

if (strlen($password) < 6) {
    header('Location: ../register.php?error=password_short');
    exit;
}

try {
    // Check if username already exists
    $stmt = $pdo->prepare('SELECT id FROM users WHERE username = ?');
    $stmt->execute([$username]);
    if ($stmt->fetch()) {
        header('Location: ../register.php?error=username_taken');
        exit;
    }

    // Hash password and insert user
    $hash = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $pdo->prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)');
    $stmt->execute([$username, $hash]);

    // Redirect to login page to complete flow
    header('Location: ../login.php?success=registered');
    exit;

} catch (PDOException $e) {
    header('Location: ../register.php?error=db_error');
    exit;
}
