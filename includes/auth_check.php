<?php
// Include this file at the top of any page that requires a logged-in user.
// If the user is not logged in, they are redirected to login.php.

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (!isset($_SESSION['user_id'])) {
    header('Location: login.php?error=login_required');
    exit;
}
