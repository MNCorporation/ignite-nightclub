document.addEventListener('DOMContentLoaded', () => {

    /* --- Navbar Scroll Effect --- */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* --- Parallax Hero Effect (Kept sharp as requested) --- */
    const heroBg = document.querySelector('.hero-bg');
    window.addEventListener('scroll', () => {
        const scroll = window.scrollY;
        if (scroll < window.innerHeight) {
            heroBg.style.transform = `scale(1.05) translateY(${scroll * 0.3}px)`;
        }
    });

    /* --- Intersection Observer for Scroll Animations --- */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.glide-up').forEach(el => {
        observer.observe(el);
    });

    /* --- Hero Floating Neon Particles --- */
    const heroParticlesContainer = document.getElementById('hero-particles');
    // Colors: Cyan, Magenta, Purple
    createNeonParticles(heroParticlesContainer, 50, ['#00f3ff', '#ff007f', '#b829ea', '#ffffff']);

    /* --- Cyberpunk Explosion Section Particles --- */
    const explosionContainer = document.getElementById('explosion-effect');
    
    // Add interactive neon explosion on hover
    const centralCocktails = document.querySelector('.central-cocktails');
    let hasExploded = false;
    
    centralCocktails.addEventListener('mouseenter', () => {
        if (!hasExploded) {
            createNeonExplosion(explosionContainer);
            hasExploded = true;
            setTimeout(() => { hasExploded = false; }, 2500); // Allow re-explosion
        }
    });
});

/* Neon Particle creation helper */
function createNeonParticles(container, count, colors) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        
        // Random properties
        const size = Math.random() * 4 + 1;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const opacity = Math.random() * 0.8 + 0.2;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.background = color;
        particle.style.borderRadius = '50%';
        particle.style.left = `${left}%`;
        particle.style.top = `${top}%`;
        particle.style.opacity = opacity;
        // Neon Glow
        particle.style.boxShadow = `0 0 ${size * 3}px ${color}, 0 0 ${size * 5}px ${color}`;

        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 5;
        
        // Float up and drift
        particle.animate([
            { transform: `translate(0, 0) scale(1)`, opacity: opacity },
            { transform: `translate(${Math.random() * 100 - 50}px, -${Math.random() * 300 + 100}px) scale(0)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            delay: delay * 1000,
            iterations: Infinity,
            easing: 'linear'
        });

        container.appendChild(particle);
    }
}

function createNeonExplosion(container) {
    container.innerHTML = ''; // clear previous
    const count = 80;
    const colors = ['#00f3ff', '#ff007f', '#b829ea', '#ffd700'];
    
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.top = '50%';
        particle.style.left = '50%';
        
        // Mixed shapes (circles and short streaks)
        const isStreak = Math.random() > 0.7;
        const size = Math.random() * 8 + 2;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.background = color;
        particle.style.boxShadow = `0 0 ${size * 3}px ${color}`;
        
        if (isStreak) {
            particle.style.width = `${size * 4}px`;
            particle.style.height = `2px`;
            particle.style.borderRadius = '2px';
        } else {
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.borderRadius = '50%';
        }
        
        // Math for radial burst
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 400 + 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        if (isStreak) {
            particle.style.transform = `translate(-50%, -50%) rotate(${angle}rad)`;
        }
        
        container.appendChild(particle);
        
        particle.animate([
            { transform: `translate(-50%, -50%) ${isStreak ? `rotate(${angle}rad)` : ''} scale(1)`, opacity: 1 },
            { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) ${isStreak ? `rotate(${angle}rad)` : ''} scale(0)`, opacity: 0 }
        ], {
            duration: Math.random() * 1000 + 500,
            easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)',
            fill: 'forwards'
        });
    }
}
