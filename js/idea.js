// Art & Craft Hub - idea.js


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
        const sections = document.querySelectorAll('.idea-detail-section');
        if (sections.length > 1) sections[1].style.display = 'none';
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
    
    // We get the container so we can append a fallback link below the video
    const videoContainer = videoFrame.parentElement;
    // Remove any existing fallback link if the page doesn't hard-refresh
    const existingFallback = document.getElementById('yt-fallback-link');
    if (existingFallback) existingFallback.remove();

    if (idea.video && idea.video.includes('youtube.com/embed')) {
        videoFrame.src = '';
        setTimeout(() => {
            videoFrame.src = idea.video;
        }, 100);

        // Extract the video ID from the embed URL
        // Example: https://www.youtube.com/embed/GC_Szxdqh2Y
        const videoId = idea.video.split('/embed/')[1].split('?')[0];
        const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

        // Create the fallback link
        const fallbackP = document.createElement('p');
        fallbackP.id = 'yt-fallback-link';
        fallbackP.style.marginTop = '1rem';
        fallbackP.style.textAlign = 'center';
        fallbackP.style.fontSize = '0.9rem';
        fallbackP.style.color = '#555';
        fallbackP.innerHTML = `<em>Video unavailable? <a href="${watchUrl}" target="_blank" style="color:var(--primary);font-weight:bold;text-decoration:underline;">Click here to watch it directly on YouTube</a>.</em>`;
        
        videoContainer.after(fallbackP);
    } else {
        videoContainer.style.display = 'none'; // Hide if no video
    }
});

