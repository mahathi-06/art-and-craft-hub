// Art & Craft Hub - idea.js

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
                'Collapse the paper into a square base.',
                'Fold lower edges to center, unfold.',
                'Lift and squash fold.',
                'Repeat on other side.',
                'Fold bottom points to form neck and tail.',
                'Reverse fold neck and head.',
                'Fold wings down.',
                'Pull wings gently to inflate.'
            ],
            video: 'https://www.youtube.com/embed/GC_Szxdqh2Y'
        }
        // remaining origami items unchanged
    ],

    quilling: [
        {
            id: 'q2',
            name: 'Quilled Butterfly',
            img: 'assets/img/quilled_butterfly3.jpg',
            desc: '',
            steps: [
                'Roll strips into coils.',
                'Shape wings.',
                'Attach body.',
                'Add antennae.',
                'Let dry.'
            ],
            video: 'https://www.youtube.com/embed/rXgusBO0gz0'
        }
        // remaining quilling items unchanged
    ],

    clay: [
        {
            id: 'c1',
            name: 'Clay Elephant',
            img: 'assets/img/clay_elephant.jpg',
            desc: '',
            steps: [
                'Roll clay for body.',
                'Shape head.',
                'Add legs and trunk.',
                'Attach ears.',
                'Let dry.'
            ],
            video: 'https://www.youtube.com/embed/Lmn2Lnu1ndY'
        }
    ],

    diy: [
        {
            id: 'd1',
            name: 'Wall Hanging',
            img: 'assets/img/wall_hanging.jpg',
            desc: '',
            steps: [
                'Cut yarn.',
                'Tie to stick.',
                'Decorate.',
                'Hang on wall.'
            ],
            video: 'https://www.youtube.com/embed/rh9uAwSYPDM'
        }
    ]
};

// ---------- HELPERS ----------
function getAllIdeas() {
    return Object.values(craftIdeas).flat();
}

function getIdeaById(id) {
    return getAllIdeas().find(idea => idea.id === id);
}

function getQueryParam(param) {
    return new URLSearchParams(window.location.search).get(param);
}

// ---------- MAIN ----------
document.addEventListener('DOMContentLoaded', () => {

    const ideaId = getQueryParam('id');
    const idea = getIdeaById(ideaId);

    if (!idea) {
        document.getElementById('idea-title').textContent = 'Idea not found';
        return;
    }

    document.getElementById('idea-title').textContent = idea.name;
    document.getElementById('idea-img').src = idea.img;
    document.getElementById('idea-desc').textContent = idea.desc || '';

    const stepsList = document.getElementById('idea-steps');
    stepsList.innerHTML = '';
    idea.steps.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        stepsList.appendChild(li);
    });

    // ✅ FIXED YOUTUBE EMBED HANDLING
    const videoFrame = document.getElementById('idea-video');

    if (idea.video && idea.video.includes('youtube.com/embed')) {
        videoFrame.src = '';
        setTimeout(() => {
            videoFrame.src = idea.video;
        }, 100);
    }
});
