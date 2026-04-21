// YouTube Iframe API setup
let player;
function onYouTubeIframeAPIReady() {
    player = new YT.Player('youtube-player', {
        height: '0',
        width: '0',
        videoId: 'S7KA4tQ483o', // HieuThuHai - Happy Birthday
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'showinfo': 0,
            'rel': 0,
            'loop': 1,
            'playlist': 'S7KA4tQ483o'
        },
        events: {
            'onReady': onPlayerReady
        }
    });
}

function onPlayerReady(event) {
    console.log("Music Ready");
}

let isPlaying = false;
function toggleMusic() {
    if (!player) return;
    
    const musicBtn = document.getElementById('music-btn');
    if (isPlaying) {
        player.pauseVideo();
        musicBtn.classList.remove('music-playing');
    } else {
        player.playVideo();
        musicBtn.classList.add('music-playing');
    }
    isPlaying = !isPlaying;
}

// Main Interaction
document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-btn');
    const welcomeSection = document.getElementById('welcome');
    const contentSection = document.getElementById('content');
    const musicBtn = document.getElementById('music-btn');

    openBtn.addEventListener('click', () => {
        // 1. Transition sections
        welcomeSection.style.opacity = '0';
        setTimeout(() => {
            welcomeSection.classList.remove('active');
            contentSection.classList.add('active');
            contentSection.style.display = 'flex';
            
            // Trigger Confetti
            fireConfetti();
            
            // Start Music
            if (player && player.playVideo) {
                player.playVideo();
                isPlaying = true;
                musicBtn.style.display = 'flex';
                musicBtn.classList.add('music-playing');
            }

            // Start scroll observer
            startScrollObserver();
        }, 500);
    });

    musicBtn.addEventListener('click', toggleMusic);
});

// Confetti Effect
function fireConfetti() {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { 
            particleCount, 
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } 
        }));
        confetti(Object.assign({}, defaults, { 
            particleCount, 
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } 
        }));
    }, 250);
}

// Scroll Intersection Observer
function startScrollObserver() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-up').forEach(el => {
        observer.observe(el);
    });
}
