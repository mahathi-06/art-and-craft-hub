<?php
session_start();
if (isset($_SESSION['user_id'])) { header('Location: index.php'); exit; }
$page_title = 'Register';
require_once 'includes/header.php';

// Error messages
$errors = [
    'empty_fields'       => 'Please fill in all fields.',
    'username_taken'     => 'That username is already taken.',
    'username_length'    => 'Username must be 3–50 characters.',
    'password_short'     => 'Password must be at least 6 characters.',
    'db_error'           => 'Something went wrong. Please try again.',
];
$error_key = $_GET['error'] ?? '';
$error_msg = $errors[$error_key] ?? '';
?>
    <main>
        <section class="login-section">
            <?php if (isset($_SESSION['user_id'])): ?>
                <div style="text-align:center; padding:2rem;">
                    <h2>Welcome, <?php echo htmlspecialchars($_SESSION['username']); ?>!</h2>
                    <p>You are already logged in.</p>
                    <a href="index.php" class="btn" style="margin-right:1rem;">Go Home</a>
                    <a href="actions/logout.php" class="btn">Logout</a>
                </div>
            <?php else: ?>
                <?php if ($error_msg): ?>
                    <div style="background:#ffe0e0; color:#c0392b; padding:0.8rem 1.2rem; border-radius:8px; margin-bottom:1rem; text-align:center; font-weight:bold;">
                        <?php echo htmlspecialchars($error_msg); ?>
                    </div>
                <?php endif; ?>
                <div id="auth-container">
                    <h2>Complete Registration</h2>
                    <form action="actions/register.php" method="POST">
    <input type="hidden" name="csrf_token" value="<?php echo $_SESSION['csrf_token']; ?>">
                        <label for="register-username">Username:</label>
                        <input type="text" id="register-username" name="username" required minlength="3" maxlength="50">
                        <label for="register-password">Password:</label>
                        <input type="password" id="register-password" name="password" required minlength="6">
                        <button type="submit">Sign Up</button>
                    </form>
                    <p style="text-align:center; margin-top:1.5rem;">
                        Already have an account? <a href="login.php" style="color:var(--primary); font-weight:bold; text-decoration:none;">Login</a>
                    </p>
                </div>
            <?php endif; ?>
        </section>
    </main>
<?php require_once 'includes/footer.php'; ?>
