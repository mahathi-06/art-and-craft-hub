    <footer>
        <div class="footer-links">
            <a href="categories.php">Categories</a>
            <a href="shop.php">Shop</a>
            <a href="feedback.php">Feedback</a>
            <?php if (isset($_SESSION['user_id'])): ?>
                <a href="actions/logout.php">Logout</a>
            <?php else: ?>
                <a href="login.php">Login</a>
            <?php endif; ?>
        </div>
        <p>&copy; 2024 Art &amp; Craft Hub. All rights reserved.</p>
    </footer>
    <script src="js/app.js?v=<?php echo time(); ?>"></script>
</body>
</html>
