// Art & Craft Hub - app.js
// Shared JS: login, likes, feedback, homepage/category DOM updates

document.addEventListener('DOMContentLoaded', function() {
    // --- LOGIN SYSTEM (cosmetic only) ---
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const greeting = document.getElementById('login-greeting');
    const logoutBtn = document.getElementById('logout-btn');
    const authContainer = document.getElementById('auth-container');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('login-username').value.trim();
            if (!username) return alert('Please enter a username.');
            greeting.textContent = `Welcome, ${username}!`;
            greeting.style.display = 'block';
            if (authContainer) authContainer.style.display = 'none';
        });
    }
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('register-username').value.trim();
            if (!username) return alert('Please enter a username.');
            greeting.textContent = `Welcome, ${username}!`;
            greeting.style.display = 'block';
            if (authContainer) authContainer.style.display = 'none';
        });
    }
    if (greeting) {
        greeting.addEventListener('click', function() {
            greeting.style.display = 'none';
            if (authContainer) {
                authContainer.style.display = 'block';
                if (loginForm) loginForm.reset();
                if (registerForm) registerForm.reset();
            }
        });
    }

    // --- LIKES (for crafts, feedback, comments) ---
    function likeItem(type, id) {
        // type: 'craft', 'feedback', 'comment'
        let likes = JSON.parse(localStorage.getItem('ach_likes') || '{}');
        likes[id] = (likes[id] || 0) + 1;
        localStorage.setItem('ach_likes', JSON.stringify(likes));
        return likes[id];
    }
    function getLikes(id) {
        let likes = JSON.parse(localStorage.getItem('ach_likes') || '{}');
        return likes[id] || 0;
    }
    // Attach like button listeners
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = btn.dataset.id;
            const count = likeItem('craft', id);
            btn.querySelector('.like-count').textContent = count;
            btn.classList.add('liked');
        });
    });

    // --- FEEDBACK (general) ---
    const feedbackForm = document.getElementById('feedback-form');
    const feedbackList = document.getElementById('feedback-list');
    if (feedbackForm && feedbackList) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = document.getElementById('feedback-input');
            const text = input.value.trim();
            if (!text) return;
            let feedbacks = JSON.parse(localStorage.getItem('ach_feedbacks') || '[]');
            const fb = { id: Date.now(), text, user: 'Guest', likes: 0 }; // Changed user to 'Guest' for cosmetic
            feedbacks.push(fb);
            localStorage.setItem('ach_feedbacks', JSON.stringify(feedbacks));
            input.value = '';
            renderFeedbacks();
        });
        function renderFeedbacks() {
            let feedbacks = JSON.parse(localStorage.getItem('ach_feedbacks') || '[]');
            feedbackList.innerHTML = '';
            feedbacks.reverse().forEach(fb => {
                const li = document.createElement('li');
                li.innerHTML = `<span>${fb.text} <small>— ${fb.user}</small></span>
                    <button class="like-btn" data-id="fb${fb.id}"><i class="fa fa-thumbs-up"></i> <span class="like-count">${getLikes('fb'+fb.id)}</span></button>
                    <button class="delete-btn" title="Delete feedback" style="margin-left:8px;color:var(--primary);background:none;border:none;cursor:pointer;"><i class="fa fa-trash"></i></button>`;
                li.querySelector('.like-btn').addEventListener('click', function() {
                    const count = likeItem('feedback', 'fb'+fb.id);
                    li.querySelector('.like-count').textContent = count;
                    this.classList.add('liked');
                });
                li.querySelector('.delete-btn').addEventListener('click', function() {
                    let feedbacks = JSON.parse(localStorage.getItem('ach_feedbacks') || '[]');
                    feedbacks = feedbacks.filter(item => item.id !== fb.id);
                    localStorage.setItem('ach_feedbacks', JSON.stringify(feedbacks));
                    renderFeedbacks();
                });
                feedbackList.appendChild(li);
            });
        }
        renderFeedbacks();
    }

    // --- CATEGORY COMMENTS ---
    document.querySelectorAll('.comment-form').forEach(form => {
        const cat = form.dataset.category;
        const list = document.getElementById(`${cat}-comments`);
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = form.querySelector('input');
            const text = input.value.trim();
            if (!text) return;
            let comments = JSON.parse(localStorage.getItem(`ach_comments_${cat}`) || '[]');
            const comment = { id: Date.now(), text, user: 'Guest', likes: 0 }; // Changed user to 'Guest' for cosmetic
            comments.push(comment);
            localStorage.setItem(`ach_comments_${cat}`, JSON.stringify(comments));
            input.value = '';
            renderComments();
        });
        function renderComments() {
            let comments = JSON.parse(localStorage.getItem(`ach_comments_${cat}`) || '[]');
            list.innerHTML = '';
            comments.reverse().forEach(c => {
                const li = document.createElement('li');
                li.innerHTML = `<span>${c.text} <small>— ${c.user}</small></span>
                    <button class="like-btn" data-id="cmt${cat}${c.id}"><i class="fa fa-thumbs-up"></i> <span class="like-count">${getLikes('cmt'+cat+c.id)}</span></button>
                    <button class="delete-btn" title="Delete comment" style="margin-left:8px;color:var(--primary);background:none;border:none;cursor:pointer;"><i class="fa fa-trash"></i></button>`;
                li.querySelector('.like-btn').addEventListener('click', function() {
                    const count = likeItem('comment', 'cmt'+cat+c.id);
                    li.querySelector('.like-count').textContent = count;
                    this.classList.add('liked');
                });
                li.querySelector('.delete-btn').addEventListener('click', function() {
                    let comments = JSON.parse(localStorage.getItem(`ach_comments_${cat}`) || '[]');
                    comments = comments.filter(item => item.id !== c.id);
                    localStorage.setItem(`ach_comments_${cat}`, JSON.stringify(comments));
                    renderComments();
                });
                list.appendChild(li);
            });
        }
        renderComments();
    });

    // --- HOMEPAGE FEATURED & TOP LIKED (simulate) ---
    const featured = document.getElementById('featured-crafts');
    const topLiked = document.getElementById('top-liked-crafts');
    if (featured || topLiked) {
        // Simulate crafts
        let crafts = [
            {id:'o1', name:'Paper Crane', cat:'origami', img:'assets/img/crane.jpg.webp', desc:''},
            {id:'q1', name:'Quilled Flower', cat:'quilling', img:'assets/img/quilled_flower.jpg', desc:''},
            {id:'c1', name:'Clay Elephant', cat:'clay', img:'assets/img/clay_elephant.jpg', desc:''},
            {id:'d1', name:'Wall Hanging', cat:'diy', img:'assets/img/wall_hanging.jpg', desc:''}
        ];
        localStorage.setItem('ach_crafts', JSON.stringify(crafts));
        function renderCrafts(list, craftsArr) {
            list.innerHTML = '';
            craftsArr.forEach(craft => {
                const div = document.createElement('div');
                div.className = 'craft-card';
                div.innerHTML = `<img src="${craft.img}" alt="${craft.name}">
                    <h4>${craft.name}</h4>
                    <p>${craft.desc}</p>
                    <button class="like-btn" data-id="${craft.id}"><i class="fa fa-heart"></i> <span class="like-count">${getLikes(craft.id)}</span></button>`;
                div.querySelector('.like-btn').addEventListener('click', function() {
                    const count = likeItem('craft', craft.id);
                    div.querySelector('.like-count').textContent = count;
                    this.classList.add('liked');
                });
                list.appendChild(div);
            });
        }
        if (featured) renderCrafts(featured, crafts.slice(0,3));
        if (topLiked) {
            // Sort by likes
            let craftsWithLikes = crafts.map(c => ({...c, likes: getLikes(c.id)}));
            craftsWithLikes.sort((a,b) => b.likes - a.likes);
            renderCrafts(topLiked, craftsWithLikes.slice(0,3));
        }
    }

    // --- CATEGORY GALLERIES ---
    const catIds = ['origami','quilling','clay','diy'];
    const craftIdeas = {
        origami: [
            {
                id: 'o1',
                name: 'Paper Crane',
                img: 'assets/img/crane.jpg.webp',
                desc: '',
                steps: [
                    'Start with a square paper, colored side up.',
                    'Fold diagonally both ways, then horizontally and vertically; unfold each time.',
                    'Collapse the paper into a square base (diamond shape with open flaps at the bottom).',
                    'Fold the lower edges of the top layer to the center crease (kite shape), then unfold.',
                    'Fold the top triangle down, crease, and unfold.',
                    'Lift the top layer at the bottom point and squash fold it upwards into a long diamond; flip and repeat on the other side.',
                    'Fold the lower edges of the top layer to the center again (kite shape); flip and repeat.',
                    'Fold the bottom points (legs) up as far as they go, crease, and unfold.',
                    'Inside reverse fold one leg up to form the neck, and the other for the tail; then inside reverse fold the tip of the neck to make the head.',
                    'Fold down the wings on both sides and gently pull them apart to inflate the body.'
                ],
                video: 'https://www.youtube.com/embed/GC_Szxdqh2Y'
            },
            {
                id: 'o3',
                name: 'Origami Heart',
                img: 'assets/img/heart.jpg',
                desc: '',
                steps: [
                    'Start with a square piece of paper, color side down.',
                    'Fold the paper in half from top to bottom, then unfold.',
                    'Fold the paper in half from left to right, then unfold.',
                    'Fold the top corner down to meet the center crease.',
                    'Fold the bottom corner up to meet the top edge.',
                    'Fold the left and right corners up to the center line, forming a house shape.',
                    'Flip the paper over.',
                    'Fold the top two side corners in slightly to round the top of the heart.',
                    'Fold the top two points down a little to further round the heart shape.',
                    'Press all the folds well. Flip it over—your origami heart is ready!'
                ],
                video: 'https://www.youtube.com/embed/Z-BIL6p1Te8'
            },
            {
                id: 'o4',
                name: 'Origami Fox Face',
                img: 'assets/img/fox.jpg',
                desc: '',
                steps: [
                    'Start with a square paper, color side down.',
                    'Fold in half diagonally to make a triangle.',
                    'Place the triangle with the flat side at the bottom.',
                    'Fold the left corner up to the top point.',
                    'Fold the right corner up to the top point.',
                    'You now have two ears.',
                    'Fold the bottom tip up a little to make the chin.',
                    'Flip the paper over.',
                    'Draw eyes and a nose on the face.',
                    'Your fox face is done.'
                ],
                video: 'https://www.youtube.com/embed/Z-BIL6p1Te8'
            },
            {
                id: 'o5',
                name: 'Origami Boat',
                img: 'assets/img/boat.jpg',
                desc: '',
                steps: [
                    'Start with a rectangular paper.',
                    'Fold in half from top to bottom.',
                    'Fold in half from side to side, then unfold.',
                    'Fold the top corners to the center line.',
                    'Fold the bottom flap up on one side, then flip and fold the other flap up.',
                    'Tuck the corners in to make a triangle.',
                    'Open the triangle to make a square.',
                    'Fold the bottom corners up to the top.',
                    'Open again to make a square.',
                    'Pull the sides out gently to form the boat.'
                ],
                video: 'https://www.youtube.com/embed/3N7EUi3-PG8'
            },
            {
                id: 'o6',
                name: 'Origami Tulip',
                img: 'assets/img/tulip.jpg',
                desc: '',
                steps: [
                    'Start with a square paper, color side up.',
                    'Fold in half diagonally both ways, then unfold.',
                    'Fold the top and bottom corners to the center.',
                    'Fold the left and right corners to the center.',
                    'Fold in half to make a triangle.',
                    'Fold the left and right corners up to the top point.',
                    'Open the bottom and blow gently to inflate.',
                    'Pinch the top to shape the petals.',
                    'Make a stem from green paper if you like.',
                    'Your tulip is ready.'
                ],
                video: 'https://www.youtube.com/embed/pOq1ZI0dqg4'
            },
            {
                id: 'o7',
                name: 'Origami Frog',
                img: 'assets/img/frog.jpeg',
                desc: '',
                steps: [
                    'Start with a rectangular paper.',
                    'Fold in half, then unfold.',
                    'Fold the top corners to the center to make a triangle.',
                    'Fold the top down along the base of the triangles.',
                    'Fold the sides in to meet at the center.',
                    'Fold the bottom up to the top.',
                    'Fold the bottom corners out to make the legs.',
                    'Fold the bottom edge up to make the back legs.',
                    'Fold the frog in half, legs outside.',
                    'Press the back and let go to make it jump.'
                ],
                video: 'https://www.youtube.com/embed/Vlb2udqPx-M'
            },
            {
                id: 'o8',
                name: 'Origami Star',
                img: 'assets/img/star.jpg',
                desc: '',
                steps: [
                    'Cut a long strip of paper.',
                    'Tie a loose knot at one end and flatten it.',
                    'Wrap the short end around the knot.',
                    'Start wrapping the long end around the shape.',
                    'Keep wrapping until you reach the end.',
                    'Tuck the last bit into the folds.',
                    'Pinch the edges to make the star points.',
                    'Go around all sides to shape the star.',
                    'Make sure all points are sharp.',
                    'Your lucky star is ready.'
                ],
                video: 'https://www.youtube.com/embed/ht5ti_yoZcs'
            },
            {
                id: 'o9',
                name: 'Origami Cat Face',
                img: 'assets/img/catface.jpg',
                desc: '',
                steps: [
                    'Start with a square paper, color side down.',
                    'Fold in half diagonally to make a triangle.',
                    'Fold the left and right corners up to the top point to make ears.',
                    'Fold the bottom tip up a little for the chin.',
                    'Flip the paper over.',
                    'Draw eyes, nose, and whiskers.',
                    'Add any other details you like.',
                    'Press all folds well.',
                    'Your cat face is ready.',
                    'Show your friends!'
                ],
                video: 'https://www.youtube.com/embed/lLmtLKVMoAs'
            },
            {
                id: 'o10',
                name: 'Origami Dog Face',
                img: 'assets/img/dogface.jpg',
                desc: '',
                steps: [
                    'Start with a square paper, color side down.',
                    'Fold in half diagonally to make a triangle.',
                    'Fold the left and right corners down to make ears.',
                    'Fold the bottom tip up a little for the chin.',
                    'Flip the paper over.',
                    'Draw two eyes.',
                    'Draw a nose and a mouth.',
                    'Add spots or patterns if you like.',
                    'Press all folds well.',
                    'Your dog face is ready.'
                ],
                video: 'https://www.youtube.com/embed/lHu3K-ZuOFs'
            }
        ],
        quilling: [
            {
                id: 'q1',
                name: 'Quilled Flower',
                img: 'assets/img/quilled_flower.jpg',
                desc: '',
                steps: [
                    'Take 6 strips of quilling paper for petals and 1 for the center.',
                    'Roll each strip into a coil using a quilling tool.',
                    'Let the coil loosen a bit, then glue the end.',
                    'Pinch one side of each petal coil to make a teardrop shape.',
                    'Make all 6 petals this way.',
                    'Roll the center strip into a tight coil and glue.',
                    'Arrange the 6 petals around the center coil.',
                    'Glue all petals to the center.',
                    'Let the flower dry.',
                    'Use your flower for decoration.'
                ],
                video: 'https://www.youtube.com/embed/ghCYwhLSBx4'
            },
            {
                id: 'q2',
                name: 'Quilled Butterfly',
                img: 'assets/img/quilled_butterfly3.jpg',
                desc: '',
                steps: [
                    'Take 4 strips for wings, 1 for the body, and 1 for the head.',
                    'Roll 2 strips into loose coils and pinch both ends for top wings.',
                    'Roll 2 strips into loose coils and pinch one end for bottom wings.',
                    'Roll 1 strip into a tight coil for the head.',
                    'Roll 1 strip into a tight coil for the body.',
                    'Glue the wings together in a butterfly shape.',
                    'Glue the body and head to the wings.',
                    'Cut two small strips for antennae and curl them.',
                    'Glue the antennae to the head.',
                    'Let everything dry.'
                ],
                video: 'https://www.youtube.com/embed/rXgusBO0gz0'
            },
            {
                id: 'q3',
                name: 'Quilled Heart',
                img: 'assets/img/quilled_heart.jpg',
                desc: '',
                steps: [
                    'Take two strips of quilling paper.',
                    'Roll each strip into a loose coil.',
                    'Pinch one side of each coil to make a teardrop shape.',
                    'Pinch the other side to make a heart shape.',
                    'Glue the two shapes together at the point.',
                    'Add a small tight coil in the center if you want.',
                    'Let the glue dry.',
                    'Press gently to keep the shape.',
                    'Your quilled heart is ready.',
                    'Use it for cards or gifts.'
                ],
                video: 'https://www.youtube.com/embed/6QGg5gkK8iA'
            },
            {
                id: 'q4',
                name: 'Quilled Snowflake',
                img: 'assets/img/snowflake.jpg',
                desc: '',
                steps: [
                    'Take 6 strips of quilling paper.',
                    'Roll each strip into a loose coil.',
                    'Pinch both ends to make marquise shapes.',
                    'Arrange the 6 marquises in a circle.',
                    'Glue the ends together to form a snowflake.',
                    'Add small tight coils between the arms for detail.',
                    'Let the glue dry.',
                    'Press gently to keep the shape.',
                    'Your snowflake is ready.',
                    'Hang it as a decoration.'
                ],
                video: 'https://www.youtube.com/embed/1pA3kK1Z6g8'
            },
            {
                id: 'q5',
                name: 'Quilled Leaf',
                img: 'assets/img/leaf.jpg',
                desc: '',
                steps: [
                    'Take a strip of green quilling paper.',
                    'Roll it into a loose coil.',
                    'Pinch both ends to make a marquise shape.',
                    'Make several marquises for a branch.',
                    'Arrange the marquises in a line.',
                    'Glue them together at the sides.',
                    'Let the glue dry.',
                    'Add a brown strip for the branch if you want.',
                    'Press gently to keep the shape.',
                    'Your leaf branch is ready.'
                ],
                video: 'https://www.youtube.com/embed/0vQy1qkG5jA'
            },
            {
                id: 'q6',
                name: 'Quilled Bird',
                img: 'assets/img/bird.jpg',
                desc: '',
                steps: [
                    'Take a long strip for the body and roll into a tight coil.',
                    'Take a short strip for the head and roll into a tight coil.',
                    'Make two marquise shapes for wings.',
                    'Make two small marquises for the tail.',
                    'Glue the head to the body.',
                    'Glue the wings to the sides.',
                    'Glue the tail pieces at the back.',
                    'Add a tiny orange coil for the beak.',
                    'Let the glue dry.',
                    'Your bird is ready.'
                ],
                video: 'https://www.youtube.com/embed/2QZgkzGQ2rA'
            },
            {
                id: 'q7',
                name: 'Quilled Peacock Feather',
                img: 'assets/img/feather.jpg',
                desc: '',
                steps: [
                    'Take a blue strip and roll into a tight coil for the eye.',
                    'Take green and yellow strips, roll into loose coils.',
                    'Pinch the coils into teardrop shapes.',
                    'Arrange the teardrops around the blue eye.',
                    'Glue all shapes together to form a feather.',
                    'Add more teardrops for feather details.',
                    'Let the glue dry.',
                    'Press gently to keep the shape.',
                    'Your peacock feather is ready.',
                    'Use it for cards or bookmarks.'
                ],
                video: 'https://www.youtube.com/embed/1QwQ1QkQ1Qk'
            },
            {
                id: 'q8',
                name: 'Quilled Greeting Card',
                img: 'assets/img/greetingcard.jpg',
                desc: '',
                steps: [
                    'Take a blank card.',
                    'Make small quilled shapes: flowers, leaves, hearts.',
                    'Arrange the shapes on the card.',
                    'Glue each shape in place.',
                    'Add a message with a pen.',
                    'Add more decorations if you want.',
                    'Let the glue dry.',
                    'Press gently to keep the shapes flat.',
                    'Your card is ready to give.',
                    'Write a note inside.'
                ],
                video: 'https://www.youtube.com/embed/1pA3kK1Z6g8'
            },
            {
                id: 'q9',
                name: 'Quilled Christmas Tree',
                img: 'assets/img/tree.jpg',
                desc: '',
                steps: [
                    'Make several green marquise shapes for branches.',
                    'Arrange the marquises in a triangle shape.',
                    'Glue them together to form a tree.',
                    'Add small tight coils for ornaments.',
                    'Make a brown tight coil for the trunk.',
                    'Glue the trunk at the bottom.',
                    'Add a yellow star on top.',
                    'Let the glue dry.',
                    'Your tree is ready.',
                    'Use it for cards or gifts.'
                ],
                video: 'https://www.youtube.com/embed/1pA3kK1Z6g8'
            },
            {
                id: 'q10',
                name: 'Quilled Star',
                img: 'assets/img/star.jpg',
                desc: '',
                steps: [
                    'Take 5 strips of quilling paper.',
                    'Roll each into a loose coil.',
                    'Pinch one end of each coil to make a teardrop.',
                    'Arrange the 5 teardrops in a star shape.',
                    'Glue the points together.',
                    'Add a tight coil in the center.',
                    'Let the glue dry.',
                    'Press gently to keep the shape.',
                    'Your star is ready.',
                    'Hang it as a decoration.'
                ],
                video: 'https://www.youtube.com/embed/1pA3kK1Z6g8'
            }
        ],
        clay: [
            {
                id: 'c1',
                name: 'Clay Elephant',
                img: 'assets/img/clay_elephant.jpg',
                desc: '',
                steps: [
                    'Take a big piece of clay for the body.',
                    'Roll it into a ball.',
                    'Make a smaller ball for the head.',
                    'Shape a long piece for the trunk.',
                    'Make two flat pieces for the ears.',
                    'Make four small rolls for the legs.',
                    'Attach the head to the body.',
                    'Attach the trunk and ears to the head.',
                    'Attach the legs to the body.',
                    'Let dry and paint if you want.'
                ],
                video: 'https://www.youtube.com/embed/0QZkYQ4hQ2w'
            },
            {
                id: 'c2',
                name: 'Clay Turtle',
                img: 'assets/img/turtle.jpg',
                desc: '',
                steps: [
                    'Take a big ball of clay for the shell.',
                    'Make a smaller ball for the head.',
                    'Make four small rolls for the legs.',
                    'Make a tiny piece for the tail.',
                    'Attach the head to the shell.',
                    'Attach the legs to the shell.',
                    'Attach the tail at the back.',
                    'Make two tiny balls for eyes and stick them on the head.',
                    'Add lines on the shell for pattern.',
                    'Let dry and paint if you want.'
                ],
                video: 'https://www.youtube.com/embed/placeholder1'
            },
            {
                id: 'c3',
                name: 'Clay Rose',
                img: 'assets/img/rose.jpg.png',
                desc: '',
                steps: [
                    'Take small pieces of clay for petals.',
                    'Roll each piece into a ball.',
                    'Flatten each ball to make a petal.',
                    'Make a small cone for the center bud.',
                    'Wrap one petal around the bud.',
                    'Add more petals around the center.',
                    'Keep adding petals to make a rose.',
                    'Make a green roll for the stem.',
                    'Make two flat pieces for leaves.',
                    'Let dry and paint if you want.'
                ],
                video: 'https://www.youtube.com/embed/placeholder2'
            },
            {
                id: 'c4',
                name: 'Clay Cupcake',
                img: 'assets/img/cupcake.jpg',
                desc: '',
                steps: [
                    'Take a piece of clay and roll it into a cylinder for the base.',
                    'Make a ball and flatten it for the frosting.',
                    'Place the frosting on top of the base.',
                    'Make small balls for sprinkles.',
                    'Make a small ball for the cherry.',
                    'Stick the sprinkles and cherry on the frosting.',
                    'Add lines to the base for a cupcake liner look.',
                    'Make a flat circle for the bottom.',
                    'Attach the bottom to the base.',
                    'Let dry and paint if you want.'
                ],
                video: 'https://www.youtube.com/embed/placeholder3'
            },
        ],
        diy: [
            {
                id: 'd1',
                name: 'Wall Hanging',
                img: 'assets/img/wall_hanging.jpg',
                desc: '',
                steps: [
                    'Gather yarn, a stick, and some beads.',
                    'Cut yarn into 10 or more equal pieces.',
                    'Tie each piece of yarn to the stick.',
                    'Add beads to the yarn as you like.',
                    'Make knots to keep beads in place.',
                    'Arrange the yarn pieces evenly.',
                    'Trim the bottom for a neat look.',
                    'Tie a piece of yarn at both ends of the stick for hanging.',
                    'Hang your wall hanging on a hook.',
                    'Adjust the yarn and beads as needed.'
                ],
                video: 'https://www.youtube.com/embed/1bqj2T4QG7k'
            },
            {
                id: 'd2',
                name: 'Paper Lantern',
                img: 'assets/img/paper_lantern.jpg',
                desc: '',
                steps: [
                    'Take a colored paper and fold it in half lengthwise.',
                    'Draw lines from the fold to about 2cm from the edge.',
                    'Cut along the lines, but do not cut all the way.',
                    'Unfold the paper.',
                    'Roll the paper into a cylinder and tape the ends.',
                    'Press gently to open the slits.',
                    'Cut a strip for the handle.',
                    'Tape the handle to the top.',
                    'Decorate with stickers or drawings.',
                    'Hang your lantern up.'
                ],
                video: 'https://www.youtube.com/embed/placeholder4'
            },
            {
                id: 'd3',
                name: 'Yarn Dreamcatcher',
                img: 'assets/img/yarn_dreamcatcher.jpg',
                desc: '',
                steps: [
                    'Take a hoop and wrap it with yarn.',
                    'Tie a knot to secure the end.',
                    'Weave yarn back and forth inside the hoop.',
                    'Make a web pattern by looping yarn around.',
                    'Tie knots to keep the web in place.',
                    'Add beads to the yarn for decoration.',
                    'Attach feathers to the bottom with yarn.',
                    'Tie a loop at the top for hanging.',
                    'Adjust the web and decorations.',
                    'Hang your dreamcatcher.'
                ],
                video: 'https://www.youtube.com/embed/placeholder5'
            },
            {
                id: 'd4',
                name: 'Button Photo Frame',
                img: 'assets/img/button_photo_frame.jpg',
                desc: '',
                steps: [
                    'Take a plain photo frame.',
                    'Sort colorful buttons by size.',
                    'Glue the largest buttons to the corners.',
                    'Glue medium buttons along the sides.',
                    'Fill gaps with small buttons.',
                    'Let the glue dry completely.',
                    'Insert your favorite photo.',
                    'Check that all buttons are secure.',
                    'Display your new frame.',
                    'Show it to your friends and family.'
                ],
                video: 'https://www.youtube.com/embed/placeholder6'
            },
        ]
    };
    catIds.forEach(cat => {
        const gallery = document.getElementById(`${cat}-gallery`);
        if (gallery) {
            let ideas = craftIdeas[cat] || [];
            gallery.innerHTML = '';
            ideas.forEach(idea => {
                const a = document.createElement('a');
                a.href = `idea.html?id=${idea.id}`;
                a.className = 'craft-card-link';
                a.innerHTML = `<div class='craft-card'>
                    <img src="${idea.img}" alt="${idea.name}">
                    <h4>${idea.name}</h4>
                    <p>${idea.desc}</p>
                    <button class="like-btn" data-id="${idea.id}"><i class="fa fa-heart"></i> <span class="like-count">${getLikes(idea.id)}</span></button>
                </div>`;
                a.querySelector('.like-btn').addEventListener('click', function(e) {
                    e.stopPropagation();
                    e.preventDefault();
                    const count = likeItem('craft', idea.id);
                    a.querySelector('.like-count').textContent = count;
                    this.classList.add('liked');
                });
                gallery.appendChild(a);
            });
        }
    });

    // Section filtering for categories.html
    if (window.location.pathname.endsWith('categories.html')) {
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
        window.addEventListener('DOMContentLoaded', showSectionFromHash);
        window.addEventListener('hashchange', showSectionFromHash);
    }
}); 