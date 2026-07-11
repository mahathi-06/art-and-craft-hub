<?php
require_once 'includes/auth_check.php';
$page_title = 'Craft Idea';
require_once 'includes/header.php';
?>
    <main>
        <section class="idea-detail-section">
            <h2 id="idea-title"></h2>
            <img id="idea-img" />
        </section>
        <p id="idea-desc"></p>
        <section class="idea-detail-section">
            <h4>Steps:</h4>
            <ol id="idea-steps"></ol>
            <h4>Tutorial Video:</h4>
            <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;">
                <iframe id="idea-video" style="position:absolute;top:0;left:0;width:100%;height:100%;" frameborder="0" allowfullscreen></iframe>
            </div>
        </section>
    </main>
    <script src="js/idea.js?v=<?php echo time(); ?>"></script>
<?php require_once 'includes/footer.php'; ?>

