<?php
// Start session on every page
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo isset($page_title) ? htmlspecialchars($page_title) . ' | ' : ''; ?>Art &amp; Craft Hub</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Poppins:wght@600;700&display=swap" rel="stylesheet">
    <script src="js/data.js?v=<?php echo time(); ?>"></script>
</head>
<body<?php echo isset($body_class) ? ' class="' . htmlspecialchars($body_class) . '"' : ''; ?>>
    <header>
        <nav class="navbar">
            <div class="logo" style="color:#00bfff;font-weight:bold;font-size:1.5rem;">Art &amp; Craft Hub</div>
            <ul class="nav-links">
                <li><a href="index.php">Home</a></li>
                <li><a href="categories.php">Categories</a></li>
                <li><a href="submit.php">Submit</a></li>
                <li><a href="shop.php">Shop</a></li>
                <?php if (isset($_SESSION['user_id'])): ?>
                    <li><a href="actions/logout.php"><i class="fa fa-sign-out-alt"></i> Logout (<?php echo htmlspecialchars($_SESSION['username']); ?>)</a></li>
                <?php else: ?>
                    <li><a href="login.php" id="login-link">Login</a></li>
                <?php endif; ?>
                <li><a href="feedback.php">Feedback</a></li>
            </ul>
        </nav>
    </header>
