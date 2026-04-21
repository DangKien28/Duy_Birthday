// Audio control integration
const audio = document.getElementById('birthday-audio');
let isPlaying = false;

function toggleMusic() {
    if (!audio) return;
    
    const musicBtn = document.getElementById('music-btn');
    if (isPlaying) {
        audio.pause();
        musicBtn.classList.remove('music-playing');
    } else {
        audio.play().catch(e => console.error("Audio play failed:", e));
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
            if (audio) {
                audio.play().then(() => {
                    isPlaying = true;
                    musicBtn.style.display = 'flex';
                    musicBtn.classList.add('music-playing');
                }).catch(e => {
                    console.log("Auto-play blocked, user need to toggle manually:", e);
                    // Show button anyway so user can click
                    musicBtn.style.display = 'flex';
                });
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
