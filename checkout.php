<?php
require_once 'includes/auth_check.php';
$page_title = 'Checkout';
require_once 'includes/header.php';
?>
    <main>
        <section class="checkout-section" style="max-width:500px;margin:2rem auto;background:#fff;padding:2rem;border-radius:16px;box-shadow:0 2px 8px #0001;">
            <h2>Customer Details</h2>
            <form id="checkout-form">
                <label for="customer-name">Full Name:</label>
                <input type="text" id="customer-name" required>
                <label for="customer-address">Address:</label>
                <textarea id="customer-address" required></textarea>
                <label for="customer-phone">Phone Number:</label>
                <input type="tel" id="customer-phone" required pattern="[0-9]{10,15}">
                <label for="customer-email">Email:</label>
                <input type="email" id="customer-email" required>
                <label for="customer-notes">Additional Notes:</label>
                <textarea id="customer-notes" placeholder="Any delivery instructions or notes..."></textarea>
                <button type="submit" class="btn" style="margin-top:1rem;">Place Order</button>
            </form>
            <div id="thank-you-message" style="display:none;margin-top:2rem;font-size:1.2rem;color:var(--primary);font-weight:bold;text-align:center;">Thank you for your order! We will contact you soon.</div>
        </section>
    </main>
    <script>
    document.getElementById('checkout-form').addEventListener('submit', function(e) {
        e.preventDefault();
        document.getElementById('checkout-form').style.display = 'none';
        document.getElementById('thank-you-message').style.display = 'block';
    });
    </script>
<?php require_once 'includes/footer.php'; ?>

