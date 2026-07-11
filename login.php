<?php
session_start();
if (isset($_SESSION['user_id'])) { header('Location: index.php'); exit; }
$page_title = 'Login';
require_once 'includes/header.php';

// Error messages
$errors = [
    'empty_fields'       => 'Please fill in all fields.',
    'invalid_credentials'=> 'Invalid username or password.',
    'username_taken'     => 'That username is already taken.',
    'username_length'    => 'Username must be 3–50 characters.',
    'password_short'     => 'Password must be at least 6 characters.',
    'login_required'     => 'Please log in to continue.',
    'db_error'           => 'Something went wrong. Please try again.',
];
$error_key = $_GET['error'] ?? '';
$error_msg = $errors[$error_key] ?? '';
$active_tab = $_GET['tab'] ?? 'login';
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
                    <h2>Login</h2>
                    <form action="actions/login.php" method="POST">
    <input type="hidden" name="csrf_token" value="<?php echo $_SESSION['csrf_token']; ?>">
                        <label for="login-username">Username:</label>
                        <input type="text" id="login-username" name="username" required>
                        <label for="login-password">Password:</label>
                        <input type="password" id="login-password" name="password" required>
                        <button type="submit">Login</button>
                    </form>
                    <p style="text-align:center; margin-top:1.5rem;">
                        New User? <a href="register.php" style="color:var(--primary); font-weight:bold; text-decoration:none;">Sign Up</a>
                    </p>
                </div>
            <?php endif; ?>
        </section>
    </main>
<?php require_once 'includes/footer.php'; ?>
