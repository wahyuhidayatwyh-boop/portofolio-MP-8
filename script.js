document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Simple Intersection Observer for reveal animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('section > div');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });

    // Audio Control
    const audio = document.getElementById('bg-audio');
    const playButtons = document.querySelectorAll('.play-btn');
    
    const playIcon = `<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
    const pauseIcon = `<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`;

    function toggleAudio() {
        if (audio.paused) {
            audio.play().catch(e => console.log("Audio play blocked by browser. User must interact first."));
            updatePlayButtons(true);
        } else {
            audio.pause();
            updatePlayButtons(false);
        }
    }

    function updatePlayButtons(isPlaying) {
        playButtons.forEach(btn => {
            btn.innerHTML = isPlaying ? pauseIcon : playIcon;
        });
    }

    playButtons.forEach(btn => {
        btn.addEventListener('click', toggleAudio);
    });
});
