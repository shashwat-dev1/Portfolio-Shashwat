/* =========================================
   SHASHWAT JAIN PORTFOLIO - ANIMATIONS
   ========================================= */

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    initTypingAnimation();
    initParallaxEffects();
});

/* === TYPING ANIMATION === */
function initTypingAnimation() {
    const typingElement = document.getElementById('typing-text');

    if (!typingElement) return;

    const roles = [
        'Data Scientist',
        'ML Engineer',
        'NLP Enthusiast',
        'AI Researcher',
        'LLM Developer',
        'Full Stack Developer'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            // Deleting characters
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            // Typing characters
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        // If word is complete
        if (!isDeleting && charIndex === currentRole.length) {
            typingSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before next word
        }

        setTimeout(type, typingSpeed);
    }

    // Start typing animation with a delay
    setTimeout(type, 1000);
}

/* === PARALLAX EFFECTS === */
function initParallaxEffects() {
    const heroGlow = document.querySelector('.hero-glow');
    const imageGlow = document.querySelector('.image-glow');

    // Subtle parallax on mouse move
    if (heroGlow) {
        document.addEventListener('mousemove', (e) => {
            const moveX = (e.clientX - window.innerWidth / 2) * 0.02;
            const moveY = (e.clientY - window.innerHeight / 2) * 0.02;

            heroGlow.style.transform = `translate(calc(-50% + ${moveX}px), ${moveY}px)`;
        });
    }

    // Parallax on scroll for floating cards
    const floatingCards = document.querySelectorAll('.floating-card');

    if (floatingCards.length > 0) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroSection = document.getElementById('home');

            if (heroSection && scrolled < heroSection.offsetHeight) {
                floatingCards.forEach((card, index) => {
                    const speed = 0.1 + (index * 0.05);
                    card.style.transform = `translateY(${scrolled * speed}px)`;
                });
            }
        });
    }
}

/* === COUNTER ANIMATION === */
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');

    counters.forEach(counter => {
        const target = counter.textContent;

        // Skip non-numeric values like "∞"
        if (isNaN(parseInt(target))) return;

        const targetNum = parseInt(target);
        const increment = targetNum / 50;
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < targetNum) {
                counter.textContent = Math.ceil(current) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = targetNum + '+';
            }
        };

        // Start counting when element is in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
}

/* === TILT EFFECT FOR CARDS === */
function initTiltEffect() {
    const cards = document.querySelectorAll('.project-card, .skill-category');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

/* === SMOOTH REVEAL ON SCROLL === */
function initRevealOnScroll() {
    const revealElements = document.querySelectorAll('.section-header, .about-text, .contact-info');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });
}

// Initialize additional animations after page load
window.addEventListener('load', () => {
    // Small delay to ensure all elements are rendered
    setTimeout(() => {
        animateCounters();
        initRevealOnScroll();
        // Uncomment below for tilt effect (can be resource-intensive)
        // initTiltEffect();
    }, 500);
});
