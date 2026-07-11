<?php
require_once 'includes/auth_check.php';
$page_title = '';
$body_class = 'home';
require_once 'includes/header.php';
?>
    <section class="hero-section">
        <div class="hero-content">
            <h1>Master the Art of <span class="highlight">Crafts</span></h1>
            <p>Discover the beauty of origami, quilling, clay, and DIY décor through our creative tutorials, guides, and resources. From beginner to advanced, find inspiration and start crafting today!</p>
            <div class="hero-buttons">
                <a href="categories.php" class="primary"><i class="fa fa-paper-plane"></i> Explore Crafts</a>
                <a href="shop.php" class="secondary"><i class="fa fa-shopping-bag"></i> Shop Supplies</a>
            </div>
        </div>
        <div class="hero-img">
            <img src="assets/img/art-craft-logo.jpg" alt="Art and Craft Logo">
        </div>
    </section>
    <main>
        <section class="categories-preview">
            <h2 style="text-align:center;color:var(--primary);">Explore Categories</h2>
            <div class="categories-grid">
                <div class="category-card">
                    <img src="assets/img/crane.jpg.webp" alt="Origami">
                    <h3>Origami</h3>
                    <a href="categories.php#origami" class="view-more">View More</a>
                </div>
                <div class="category-card">
                    <img src="assets/img/quilled_flower.jpg" alt="Paper Quilling">
                    <h3>Paper Quilling</h3>
                    <a href="categories.php#quilling" class="view-more">View More</a>
                </div>
                <div class="category-card">
                    <img src="assets/img/clay_elephant.jpg" alt="Clay Models">
                    <h3>Clay Models</h3>
                    <a href="categories.php#clay" class="view-more">View More</a>
                </div>
                <div class="category-card">
                    <img src="assets/img/wall_hanging.jpg" alt="DIY Décor">
                    <h3>DIY Décor</h3>
                    <a href="categories.php#diy" class="view-more">View More</a>
                </div>
            </div>
        </section>
    </main>
<?php require_once 'includes/footer.php'; ?>

