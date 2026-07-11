<?php
require_once 'includes/auth_check.php';
$page_title = 'Feedback';
require_once 'config/db.php';
require_once 'includes/header.php';

// Fetch all feedbacks with usernames
$stmt = $pdo->query('SELECT feedbacks.*, users.username FROM feedbacks JOIN users ON feedbacks.user_id = users.id ORDER BY feedbacks.created_at DESC');
$feedbacks = $stmt->fetchAll();

$success = isset($_GET['success']);
?>
    <main>
        <section class="feedback-section">
            <h2>Leave Your Feedback</h2>

            <?php if ($success): ?>
                <div style="background:#e0ffe0; color:#27ae60; padding:0.8rem 1.2rem; border-radius:8px; margin-bottom:1rem; text-align:center; font-weight:bold;">
                    Feedback submitted successfully!
                </div>
            <?php endif; ?>

            <?php if (isset($_SESSION['user_id'])): ?>
                <form action="actions/submit_feedback.php" method="POST">
    <input type="hidden" name="csrf_token" value="<?php echo $_SESSION['csrf_token']; ?>">
                    <textarea name="feedback_text" placeholder="Your feedback..." required></textarea>
                    <button type="submit">Submit</button>
                </form>
            <?php else: ?>
                <p style="text-align:center; color:#aaa; font-style:italic;">
                    <a href="login.php" style="color:var(--primary); font-weight:bold;">Log in</a> to leave feedback.
                </p>
            <?php endif; ?>

            <h3>All Feedback</h3>
            <ul class="feedback-list" id="feedback-list">
                <?php if (empty($feedbacks)): ?>
                    <li style="text-align:center; color:#aaa;">No feedback yet. Be the first!</li>
                <?php endif; ?>
                <?php foreach ($feedbacks as $fb): ?>
                    <li>
                        <span>
                            <?php echo htmlspecialchars($fb['feedback_text']); ?>
                            <small>— <?php echo htmlspecialchars($fb['username']); ?></small>
                        </span>
                        <span style="display:flex; align-items:center; gap:4px;">
                            <form action="actions/like.php" method="POST" style="display:inline;">
    <input type="hidden" name="csrf_token" value="<?php echo $_SESSION['csrf_token']; ?>">
                                <input type="hidden" name="type" value="feedback">
                                <input type="hidden" name="id" value="<?php echo $fb['id']; ?>">
                                <input type="hidden" name="redirect" value="feedback.php">
                                <button type="submit" class="like-btn" title="Like">
                                    <i class="fa fa-thumbs-up"></i>
                                    <span class="like-count"><?php echo $fb['likes']; ?></span>
                                </button>
                            </form>
                            <?php if (isset($_SESSION['user_id']) && $_SESSION['user_id'] == $fb['user_id']): ?>
                                <form action="actions/delete_feedback.php" method="POST" style="display:inline;">
    <input type="hidden" name="csrf_token" value="<?php echo $_SESSION['csrf_token']; ?>">
                                    <input type="hidden" name="id" value="<?php echo $fb['id']; ?>">
                                    <button type="submit" class="delete-btn" title="Delete feedback" style="margin-left:8px;color:var(--primary);background:none;border:none;cursor:pointer;">
                                        <i class="fa fa-trash"></i>
                                    </button>
                                </form>
                            <?php endif; ?>
                        </span>
                    </li>
                <?php endforeach; ?>
            </ul>
        </section>
    </main>
<?php require_once 'includes/footer.php'; ?>

