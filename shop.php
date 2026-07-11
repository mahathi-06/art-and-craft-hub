<?php
require_once 'includes/auth_check.php';
$page_title = 'Shop';
require_once 'includes/header.php';
?>
    <main>
        <section class="shop-section">
            <h2>Shop Craft Materials</h2>
            <div class="products-grid" id="products-list">
                <!-- Product cards will be dynamically loaded by shop.js -->
            </div>
            <button id="cart-btn"><i class="fa fa-shopping-cart"></i> View Cart (<span id="cart-count">0</span>)</button>
            <div id="cart-modal" class="modal">
                <div class="modal-content">
                    <span class="close" id="close-cart">&times;</span>
                    <h3>Your Cart</h3>
                    <ul id="cart-items"></ul>
                    <div class="cart-total">Total: ₹<span id="cart-total">0.00</span></div>
                    <button id="checkout-btn">Checkout</button>
                </div>
            </div>
        </section>
    </main>
    <script src="js/shop.js"></script>
<?php require_once 'includes/footer.php'; ?>

