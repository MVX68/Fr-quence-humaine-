// ============================================
// WAVE CANVAS ANIMATION
// ============================================
class WaveAnimation {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.waves = [];
        this.numWaves = 5;
        this.init();
    }

    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());

        // Créer plusieurs vagues avec des propriétés différentes
        for (let i = 0; i < this.numWaves; i++) {
            this.waves.push({
                y: this.canvas.height / 2,
                length: 0.01 + i * 0.001,
                amplitude: 30 + i * 20,
                frequency: 0.01 + i * 0.005,
                phase: i * Math.PI / 4,
                color: `rgba(138, 43, 226, ${0.1 + i * 0.1})`
            });
        }

        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    drawWave(wave, increment) {
        this.ctx.beginPath();
        this.ctx.strokeStyle = wave.color;
        this.ctx.lineWidth = 2;

        for (let x = 0; x < this.canvas.width; x++) {
            const y = wave.y + Math.sin(x * wave.length + wave.phase + increment) * wave.amplitude;

            if (x === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
        }

        this.ctx.stroke();
    }

    animate() {
        let increment = 0;

        const loop = () => {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

            this.waves.forEach(wave => {
                wave.phase += wave.frequency;
                this.drawWave(wave, increment);
            });

            increment += 0.01;
            requestAnimationFrame(loop);
        };

        loop();
    }
}

// ============================================
// PARTICLES ANIMATION
// ============================================
class ParticleSystem {
    constructor(containerId, numParticles = 50) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.numParticles = numParticles;
        this.init();
    }

    init() {
        for (let i = 0; i < this.numParticles; i++) {
            this.createParticle();
        }
    }

    createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';

        // Position aléatoire
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';

        // Taille aléatoire
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        // Animation aléatoire
        particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';

        this.container.appendChild(particle);
    }
}

// ============================================
// NAVIGATION BURGER MENU
// ============================================
class Navigation {
    constructor() {
        this.burger = document.querySelector('.burger');
        this.nav = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.navbar = document.querySelector('.navbar');

        this.init();
    }

    init() {
        // Burger menu toggle
        if (this.burger) {
            this.burger.addEventListener('click', () => {
                this.nav.classList.toggle('active');
                this.burger.classList.toggle('active');
            });
        }

        // Fermer le menu au clic sur un lien
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.nav.classList.remove('active');
                this.burger.classList.remove('active');
            });
        });

        // Navbar scrolled effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
        });

        // Smooth scroll
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// ============================================
// SCROLL ANIMATIONS (AOS Alternative)
// ============================================
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('[data-aos]');
        this.init();
    }

    init() {
        this.observeElements();
        window.addEventListener('scroll', () => this.checkElements());
        this.checkElements(); // Initial check
    }

    observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        });

        this.elements.forEach(element => observer.observe(element));
    }

    checkElements() {
        this.elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementTop < windowHeight - 100) {
                element.classList.add('aos-animate');
            }
        });
    }
}

// ============================================
// FORM HANDLING
// ============================================
class FormHandler {
    constructor(formSelector) {
        this.form = document.querySelector(formSelector);
        if (!this.form) return;

        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });

        // Floating labels effect
        const inputs = this.form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });

            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.parentElement.classList.remove('focused');
                }
            });
        });
    }

    async handleSubmit() {
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);

        // Animation de soumission
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        submitBtn.textContent = 'Envoi en cours...';
        submitBtn.disabled = true;

        // Simuler l'envoi (à remplacer par votre logique d'envoi)
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Afficher un message de succès
        this.showNotification('Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.', 'success');

        // Réinitialiser le formulaire
        this.form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;

        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#e74c3c'};
            color: white;
            padding: 1.5rem 2rem;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideInRight 0.5s ease;
            max-width: 400px;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => notification.remove(), 500);
        }, 4000);
    }
}

// ============================================
// CURSOR EFFECT
// ============================================
class CursorEffect {
    constructor() {
        this.cursor = document.createElement('div');
        this.cursorDot = document.createElement('div');
        this.init();
    }

    init() {
        // Créer le curseur personnalisé
        this.cursor.className = 'custom-cursor';
        this.cursorDot.className = 'custom-cursor-dot';

        this.cursor.style.cssText = `
            width: 40px;
            height: 40px;
            border: 2px solid rgba(138, 43, 226, 0.5);
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            z-index: 9999;
            transition: all 0.3s ease;
            transform: translate(-50%, -50%);
        `;

        this.cursorDot.style.cssText = `
            width: 8px;
            height: 8px;
            background: #8A2BE2;
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            z-index: 10000;
            transform: translate(-50%, -50%);
            box-shadow: 0 0 10px #8A2BE2;
        `;

        document.body.appendChild(this.cursor);
        document.body.appendChild(this.cursorDot);

        // Suivre le curseur
        document.addEventListener('mousemove', (e) => {
            this.cursorDot.style.left = e.clientX + 'px';
            this.cursorDot.style.top = e.clientY + 'px';

            setTimeout(() => {
                this.cursor.style.left = e.clientX + 'px';
                this.cursor.style.top = e.clientY + 'px';
            }, 50);
        });

        // Effet hover sur les éléments cliquables
        const clickables = document.querySelectorAll('a, button, .btn, .service-card');
        clickables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
                this.cursor.style.borderColor = 'rgba(138, 43, 226, 1)';
            });

            el.addEventListener('mouseleave', () => {
                this.cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                this.cursor.style.borderColor = 'rgba(138, 43, 226, 0.5)';
            });
        });
    }
}

// ============================================
// MAGNETIC BUTTONS
// ============================================
class MagneticButtons {
    constructor() {
        this.buttons = document.querySelectorAll('.btn');
        this.init();
    }

    init() {
        this.buttons.forEach(button => {
            button.addEventListener('mousemove', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            });

            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translate(0, 0)';
            });
        });
    }
}

// ============================================
// PARALLAX EFFECT
// ============================================
class ParallaxEffect {
    constructor() {
        this.elements = document.querySelectorAll('.service-card, .benefit-item');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            this.elements.forEach((element, index) => {
                const speed = 0.5 + (index % 3) * 0.2;
                const yPos = -(window.pageYOffset * speed / 10);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }
}

// ============================================
// TYPING EFFECT
// ============================================
class TypingEffect {
    constructor(element, texts, speed = 100) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.init();
    }

    init() {
        this.type();
    }

    type() {
        const currentText = this.texts[this.textIndex];

        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let typeSpeed = this.speed;

        if (this.isDeleting) {
            typeSpeed /= 2;
        }

        if (!this.isDeleting && this.charIndex === currentText.length) {
            typeSpeed = 2000;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// ============================================
// 3D TILT EFFECT ON CARDS
// ============================================
class TiltEffect {
    constructor() {
        this.cards = document.querySelectorAll('.service-card, .benefit-item, .contact-info');
        this.init();
    }

    init() {
        this.cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            });
        });
    }
}

// ============================================
// INITIALIZE ALL
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialiser toutes les animations et effets
    new WaveAnimation('waveCanvas');
    new ParticleSystem('particles', 30);
    new Navigation();
    new ScrollAnimations();
    new FormHandler('.contact-form');
    new CursorEffect();
    new MagneticButtons();
    new ParallaxEffect();
    new TiltEffect();

    // Effet de typing sur le sous-titre (optionnel)
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const originalText = heroSubtitle.textContent;
        heroSubtitle.textContent = '';
        let charIndex = 0;

        const typeWriter = () => {
            if (charIndex < originalText.length) {
                heroSubtitle.textContent += originalText.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 50);
            }
        };

        setTimeout(typeWriter, 1000);
    }

    // Ajouter une animation de chargement
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 1s ease';
            document.body.style.opacity = '1';
        }, 100);
    });

    // Easter egg: animation spéciale au triple-clic sur le logo
    const logo = document.querySelector('.logo');
    let clickCount = 0;
    let clickTimer = null;

    if (logo) {
        logo.addEventListener('click', () => {
            clickCount++;

            if (clickCount === 1) {
                clickTimer = setTimeout(() => {
                    clickCount = 0;
                }, 500);
            }

            if (clickCount === 3) {
                clearTimeout(clickTimer);
                clickCount = 0;

                // Créer une explosion de particules
                for (let i = 0; i < 20; i++) {
                    const particle = document.createElement('div');
                    particle.style.cssText = `
                        position: fixed;
                        left: 50%;
                        top: 50%;
                        width: 10px;
                        height: 10px;
                        background: linear-gradient(135deg, #667eea, #764ba2);
                        border-radius: 50%;
                        pointer-events: none;
                        z-index: 10000;
                        box-shadow: 0 0 20px rgba(138, 43, 226, 0.8);
                    `;

                    document.body.appendChild(particle);

                    const angle = (Math.PI * 2 * i) / 20;
                    const velocity = 5;
                    const vx = Math.cos(angle) * velocity;
                    const vy = Math.sin(angle) * velocity;

                    let x = 0, y = 0;
                    const animate = () => {
                        x += vx;
                        y += vy;
                        particle.style.transform = `translate(${x}px, ${y}px)`;
                        particle.style.opacity = parseFloat(particle.style.opacity || 1) - 0.02;

                        if (parseFloat(particle.style.opacity) > 0) {
                            requestAnimationFrame(animate);
                        } else {
                            particle.remove();
                        }
                    };

                    animate();
                }
            }
        });
    }
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Lazy loading des images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Debounce pour les événements scroll
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Appliquer le debounce aux événements scroll
const debouncedScroll = debounce(() => {
    // Actions lors du scroll
}, 100);

window.addEventListener('scroll', debouncedScroll);
