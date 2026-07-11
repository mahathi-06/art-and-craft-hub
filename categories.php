<?php
require_once 'includes/auth_check.php';
$page_title = 'Categories';
require_once 'config/db.php';
require_once 'includes/header.php';

// Fetch all comments grouped by category
$categories = ['origami', 'quilling', 'clay', 'diy'];
$comments_by_cat = [];
foreach ($categories as $cat) {
    $stmt = $pdo->prepare('SELECT comments.*, users.username FROM comments JOIN users ON comments.user_id = users.id WHERE comments.category = ? ORDER BY comments.created_at DESC');
    $stmt->execute([$cat]);
    $comments_by_cat[$cat] = $stmt->fetchAll();
}

$cat_labels = [
    'origami'  => 'Origami',
    'quilling' => 'Paper Quilling',
    'clay'     => 'Clay Models',
    'diy'      => 'DIY Décor',
];
?>
    <main>
        <h1>Craft Categories</h1>
        <div class="categories-list">
            <?php foreach ($categories as $cat): ?>
                <section id="<?php echo $cat; ?>" class="category-section">
                    <h2><?php echo $cat_labels[$cat]; ?></h2>
                    <div class="gallery" id="<?php echo $cat; ?>-gallery">
                        <!-- Craft cards rendered by js/app.js (hardcoded data) -->
                    </div>

                    <?php if (isset($_SESSION['user_id'])): ?>
                        <form action="actions/submit_comment.php" method="POST" style="margin-top:1rem;">
    <input type="hidden" name="csrf_token" value="<?php echo $_SESSION['csrf_token']; ?>">
                            <input type="hidden" name="category" value="<?php echo $cat; ?>">
                            <input type="text" name="comment_text" placeholder="Leave a comment..." required>
                            <button type="submit">Submit</button>
                        </form>
                    <?php else: ?>
                        <p style="color:#aaa; font-style:italic; margin-top:1rem;">
                            <a href="login.php" style="color:var(--primary); font-weight:bold;">Log in</a> to comment.
                        </p>
                    <?php endif; ?>

                    <ul class="comments-list" id="<?php echo $cat; ?>-comments">
                        <?php foreach ($comments_by_cat[$cat] as $c): ?>
                            <li>
                                <span>
                                    <?php echo htmlspecialchars($c['comment_text']); ?>
                                    <small>— <?php echo htmlspecialchars($c['username']); ?></small>
                                </span>
                                <span style="display:flex; align-items:center; gap:4px;">
                                    <form action="actions/like.php" method="POST" style="display:inline;">
    <input type="hidden" name="csrf_token" value="<?php echo $_SESSION['csrf_token']; ?>">
                                        <input type="hidden" name="type" value="comment">
                                        <input type="hidden" name="id" value="<?php echo $c['id']; ?>">
                                        <input type="hidden" name="redirect" value="categories.php">
                                        <button type="submit" class="like-btn" title="Like">
                                            <i class="fa fa-thumbs-up"></i>
                                            <span class="like-count"><?php echo $c['likes']; ?></span>
                                        </button>
                                    </form>
                                    <?php if (isset($_SESSION['user_id']) && $_SESSION['user_id'] == $c['user_id']): ?>
                                        <form action="actions/delete_comment.php" method="POST" style="display:inline;">
    <input type="hidden" name="csrf_token" value="<?php echo $_SESSION['csrf_token']; ?>">
                                            <input type="hidden" name="id" value="<?php echo $c['id']; ?>">
                                            <button type="submit" class="delete-btn" title="Delete comment" style="margin-left:8px;color:var(--primary);background:none;border:none;cursor:pointer;">
                                                <i class="fa fa-trash"></i>
                                            </button>
                                        </form>
                                    <?php endif; ?>
                                </span>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                </section>
            <?php endforeach; ?>
        </div>
    </main>
<?php require_once 'includes/footer.php'; ?>

