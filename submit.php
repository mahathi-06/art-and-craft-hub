<?php
require_once 'includes/auth_check.php';
$page_title = 'Submit Your Creation';
require_once 'includes/header.php';

$success = isset($_GET['success']);
$error_key = $_GET['error'] ?? '';
$errors = [
    'empty_fields'  => 'Please fill in all fields.',
    'invalid_file'  => 'Only JPG, PNG, and WebP images are allowed (max 2MB).',
    'upload_failed'  => 'Image upload failed. Please try again.',
    'db_error'       => 'Something went wrong. Please try again.',
];
$error_msg = $errors[$error_key] ?? '';
?>
    <main>
        <section class="submit-section">
            <h2>Submit Your Creation</h2>

            <?php if ($success): ?>
                <div style="background:#e0ffe0; color:#27ae60; padding:0.8rem 1.2rem; border-radius:8px; margin-bottom:1rem; text-align:center; font-weight:bold;">
                    Craft submitted successfully!
                </div>
            <?php endif; ?>

            <?php if ($error_msg): ?>
                <div style="background:#ffe0e0; color:#c0392b; padding:0.8rem 1.2rem; border-radius:8px; margin-bottom:1rem; text-align:center; font-weight:bold;">
                    <?php echo htmlspecialchars($error_msg); ?>
                </div>
            <?php endif; ?>

            <form action="actions/submit_creation.php" method="POST" enctype="multipart/form-data">
    <input type="hidden" name="csrf_token" value="<?php echo $_SESSION['csrf_token']; ?>">
                <label for="creation-name">Name of Creation:</label>
                <input type="text" id="creation-name" name="name" required>

                <label for="creation-category">Category:</label>
                <select id="creation-category" name="category" required>
                    <option value="">Select Category</option>
                    <option value="origami">Origami</option>
                    <option value="quilling">Paper Quilling</option>
                    <option value="clay">Clay Models</option>
                    <option value="diy">DIY Décor</option>
                </select>

                <label for="creation-image">Upload Image:</label>
                <input type="file" id="creation-image" name="image" accept="image/jpeg,image/png,image/webp">
                <div id="image-preview"></div>

                <label for="creation-desc">Description:</label>
                <textarea id="creation-desc" name="description" required></textarea>

                <button type="submit">Submit</button>
            </form>
        </section>
    </main>
    <script>
    // Client-side image preview (keep this nice UX)
    document.getElementById('creation-image').addEventListener('change', function() {
        const preview = document.getElementById('image-preview');
        preview.innerHTML = '';
        if (this.files && this.files[0]) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const img = document.createElement('img');
                img.src = e.target.result;
                img.style.maxWidth = '180px';
                img.style.marginTop = '1rem';
                preview.appendChild(img);
            };
            reader.readAsDataURL(this.files[0]);
        }
    });
    </script>
<?php require_once 'includes/footer.php'; ?>
