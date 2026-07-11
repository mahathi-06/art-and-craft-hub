// Art & Craft Hub - app.js
// Cleaned up: localStorage login/likes/feedback/comments removed (now handled by PHP + MySQL)
// Kept: Category gallery rendering, homepage crafts, section filtering, UI animations

document.addEventListener('DOMContentLoaded', function() {

    // --- LIKES (client-side for craft gallery cards only) ---
    function getLikes(id) {
        let likes = JSON.parse(localStorage.getItem('ach_likes') || '{}');
        return likes[id] || 0;
    }

    // --- HOMEPAGE FEATURED & TOP LIKED ---
    const featured = document.getElementById('featured-crafts');
    const topLiked = document.getElementById('top-liked-crafts');
    if (featured || topLiked) {
        let crafts = [
            {id:'o1', name:'Paper Crane', cat:'origami', img:'assets/img/crane.jpg.webp', desc:''},
            {id:'q1', name:'Quilled Flower', cat:'quilling', img:'assets/img/quilled_flower.jpg', desc:''},
            {id:'c1', name:'Clay Elephant', cat:'clay', img:'assets/img/clay_elephant.jpg', desc:''},
            {id:'d1', name:'Wall Hanging', cat:'diy', img:'assets/img/wall_hanging.jpg', desc:''}
        ];
        function renderCrafts(list, craftsArr) {
            list.innerHTML = '';
            craftsArr.forEach(craft => {
                const div = document.createElement('div');
                div.className = 'craft-card';
                div.innerHTML = `<img src="${craft.img}" alt="${craft.name}">
                    <h4>${craft.name}</h4>
                    <p>${craft.desc}</p>`;
                list.appendChild(div);
            });
        }
        if (featured) renderCrafts(featured, crafts.slice(0,3));
        if (topLiked) renderCrafts(topLiked, crafts);
    }

    // --- CATEGORY GALLERIES ---
    const catIds = ['origami','quilling','clay','diy'];
    catIds.forEach(cat => {
        const gallery = document.getElementById(`${cat}-gallery`);
        if (gallery) {
            let ideas = craftIdeas[cat] || [];
            gallery.innerHTML = '';
            ideas.forEach(idea => {
                const a = document.createElement('a');
                a.href = `idea.php?id=${idea.id}`;
                a.className = 'craft-card-link';
                a.innerHTML = `<div class='craft-card'>
                    <img src="${idea.img}" alt="${idea.name}">
                    <h4>${idea.name}</h4>
                    <p>${idea.desc}</p>
                </div>`;
                gallery.appendChild(a);
            });
        }
    });

    // Section filtering for categories.php
    if (window.location.pathname.includes('categories')) {
        function showSectionFromHash() {
            const hash = window.location.hash.replace('#', '');
            const sections = document.querySelectorAll('.category-section');
            if (hash) {
                sections.forEach(section => {
                    if (section.id === hash) {
                        section.style.display = '';
                    } else {
                        section.style.display = 'none';
                    }
                });
            } else {
                sections.forEach(section => {
                    section.style.display = '';
                });
            }
        }
        showSectionFromHash();
        window.addEventListener('hashchange', showSectionFromHash);
    }
});
