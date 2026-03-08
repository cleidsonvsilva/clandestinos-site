document.addEventListener('DOMContentLoaded', function() {
    loadVideos();
    loadGallery();
    loadEpisodes();
    setupMobileMenu();
});

function loadVideos() {
    const defaultVideos = [
        { title: "Trailer Oficial", duration: "2:30", youtube_id: "dQw4w9WgXcQ", description: "Conheça a história" }
    ];
    const container = document.getElementById('videos-container');
    if (container) {
        container.innerHTML = defaultVideos.map(v => `
            <div class="video-card">
                <div class="video-wrapper"><iframe src="https://www.youtube.com/embed/${v.youtube_id}" frameborder="0" allowfullscreen></iframe></div>
                <div class="video-info"><h3>${v.title}</h3><p>${v.description}</p></div>
            </div>
        `).join('');
    }
}

function loadGallery() {
    const defaultPhotos = [
        { title: "Lançamento Lisboa", image: "https://via.placeholder.com/600x400/c9a962/ffffff?text=Lisboa", caption: "Evento em Lisboa", category: "Lançamento Lisboa" },
        { title: "Lançamento Paris", image: "https://via.placeholder.com/600x400/2c2c2c/ffffff?text=Paris", caption: "Evento em Paris", category: "Lançamento Paris" }
    ];
    const container = document.getElementById('gallery-container');
    if (container) {
        container.innerHTML = defaultPhotos.map(p => `
            <div class="gallery-item">
                <img src="${p.image}" alt="${p.title}">
                <div class="gallery-caption"><h3>${p.title}</h3><p>${p.caption}</p></div>
            </div>
        `).join('');
    }
}

function loadEpisodes() {
    const defaultEpisodes = [
        { title: "Episódio 1", duration: "45:00", description: "Histórias inspiradoras" }
    ];
    const container = document.getElementById('episodes-container');
    if (container) {
        container.innerHTML = defaultEpisodes.map(e => `
            <div class="episode-card">
                <h4>${e.title}</h4><p>${e.description}</p>
            </div>
        `).join('');
    }
}

function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    }
}