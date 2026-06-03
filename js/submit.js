// Art & Craft Hub - submit.js

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('submit-form');
    const preview = document.getElementById('image-preview');
    if (!form) return;
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('creation-name').value.trim();
        const cat = document.getElementById('creation-category').value;
        const desc = document.getElementById('creation-desc').value.trim();
        const imgInput = document.getElementById('creation-image');
        if (!name || !cat || !desc) {
            alert('Please fill all fields.');
            return;
        }
        let imgSrc = '';
        const onlineImages = {
            origami: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80',
            quilling: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
            clay: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
            diy: 'https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=400&q=80',
            science: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80'
        };
        if (imgInput.files && imgInput.files[0]) {
            const reader = new FileReader();
            reader.onload = function(e) {
                imgSrc = e.target.result;
                saveCraft(imgSrc);
            };
            reader.readAsDataURL(imgInput.files[0]);
        } else {
            imgSrc = onlineImages[cat] || '';
            saveCraft(imgSrc);
        }
        function saveCraft(imgSrc) {
            let crafts = JSON.parse(localStorage.getItem('ach_crafts') || '[]');
            const id = cat[0] + Date.now();
            crafts.push({ id, name, cat, img: imgSrc, desc });
            localStorage.setItem('ach_crafts', JSON.stringify(crafts));
            alert('Craft submitted!');
            form.reset();
            preview.innerHTML = '';
        }
    });
    // Image preview
    document.getElementById('creation-image').addEventListener('change', function(e) {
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
}); 