/**
 * BeeSafe - Humane Bee Relocation & Safety
 * Main Functional Logic & Animation Engine
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initRTL();
    initNavbar();
    initBackToTop();
    initBeeAnimationSystem();
    initScrollAnimations();
    initPasswordToggle();
});

/**
 * PASSWORD VISIBILITY TOGGLE
 */
function initPasswordToggle() {
    const toggles = document.querySelectorAll('.password-toggle');
    toggles.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const container = btn.closest('.password-group');
            const input = container.querySelector('input');
            const icon = btn.querySelector('i');
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.replace('bi-eye', 'bi-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.replace('bi-eye-slash', 'bi-eye');
            }
        });
    });
}

/**
 * THEME TOGGLE LOGIC
 */
function initTheme() {
    const themeToggles = document.querySelectorAll('.theme-toggle');
    const root = document.documentElement;
    
    // Check saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    root.setAttribute('data-theme', savedTheme);
    themeToggles.forEach(toggle => updateThemeIcon(toggle, savedTheme));

    themeToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            // Prevent theme toggle if the element is a real navigation link (like Dashboard)
            // or an RTL switch that shares the same styling class
            if ((toggle.tagName === 'A' && toggle.getAttribute('href') && toggle.getAttribute('href') !== '#') || 
                toggle.classList.contains('rtl-toggle-btn')) {
                return;
            }
            
            const currentTheme = root.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            root.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            themeToggles.forEach(t => updateThemeIcon(t, newTheme));
        });
    });
}

function updateThemeIcon(toggle, theme) {
    const icon = toggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.replace('bi-moon-fill', 'bi-sun-fill');
    } else {
        icon.classList.replace('bi-sun-fill', 'bi-moon-fill');
    }
}

/**
 * RTL TOGGLE LOGIC
 */
function initRTL() {
    const rtlToggles = document.querySelectorAll('#rtl-toggle, #rtl-toggle-off, .rtl-toggle-input, .rtl-toggle-btn');
    const root = document.documentElement;
    
    // Load saved preference
    const savedRTL = localStorage.getItem('rtl') === 'true';
    if (savedRTL) {
        root.setAttribute('dir', 'rtl');
        rtlToggles.forEach(toggle => {
            if (toggle.type === 'checkbox') toggle.checked = true;
        });
    }

    rtlToggles.forEach(toggle => {
        const toggleAction = (state) => {
            root.setAttribute('dir', state ? 'rtl' : 'ltr');
            localStorage.setItem('rtl', state);
            // Sync all toggles
            rtlToggles.forEach(t => {
                if (t.type === 'checkbox') t.checked = state;
            });
        };

        if (toggle.type === 'checkbox') {
            toggle.addEventListener('change', () => toggleAction(toggle.checked));
        } else {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                const currentState = root.getAttribute('dir') === 'rtl';
                toggleAction(!currentState);
            });
        }
    });

    console.log('RTL Logic Unified');
}

/**
 * NAVBAR & OFFCANVAS LOGIC
 */
function initNavbar() {
    const header = document.querySelector('header');
    const hamburger = document.getElementById('hamburger');
    const offcanvas = document.getElementById('offcanvas-menu');
    const backdrop = document.getElementById('offcanvas-backdrop');
    const offcanvasLinks = document.querySelectorAll('.offcanvas-link');
    const closeBtn = document.getElementById('offcanvas-close');

    // Scroll Sticky
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Toggle Menu
    function toggleOffcanvas() {
        offcanvas.classList.toggle('active');
        backdrop.classList.toggle('active');
    }

    hamburger.addEventListener('click', toggleOffcanvas);
    backdrop.addEventListener('click', toggleOffcanvas);
    if (closeBtn) closeBtn.addEventListener('click', toggleOffcanvas);

    offcanvasLinks.forEach(link => {
        link.addEventListener('click', toggleOffcanvas);
    });

    // Close on ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && offcanvas.classList.contains('active')) {
            toggleOffcanvas();
        }
    });
}

/**
 * BACK-TO-TOP "BEE FLIGHT" ANIMATION
 */
function initBackToTop() {
    const btt = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btt.classList.add('show');
        } else {
            btt.classList.remove('show');
        }
    });

    btt.addEventListener('click', () => {
        // Simple smooth scroll
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // Add flight animation to icon
        // Usually, the bee would fly up as you scroll up
        const icon = btt.querySelector('i');
        icon.style.transition = 'transform 1s cubic-bezier(0.17, 0.67, 0.83, 0.67)';
        icon.style.transform = 'translateY(-100vh) scale(0.5)';
        
        setTimeout(() => {
            icon.style.transition = 'none';
            icon.style.transform = 'translateY(0) scale(1)';
        }, 1000);
    });
}

/**
 * BEE ANIMATION SYSTEM (requestAnimationFrame)
 * Creates floating bees across the sections.
 */
function initBeeAnimationSystem() {
    const containers = document.querySelectorAll('.bee-container');
    
    containers.forEach(container => {
        const beeCount = parseInt(container.dataset.beeCount) || 3;
        for (let i = 0; i < beeCount; i++) {
            createBee(container);
        }
    });

    function createBee(container) {
        const bee = document.createElement('div');
        bee.className = 'floating-bee';
        bee.innerHTML = '<i class="bi bi-bug-fill"></i>';
        
        // Initial setup
        let posX = Math.random() * container.offsetWidth;
        let posY = Math.random() * container.offsetHeight;
        let angle = Math.random() * Math.PI * 2;
        let speed = 0.5 + Math.random() * 1.5;
        
        container.appendChild(bee);

        function update() {
            // Add subtle noise to angle
            angle += (Math.random() - 0.5) * 0.1;
            
            posX += Math.cos(angle) * speed;
            posY += Math.sin(angle) * speed;

            // Wrap around boundaries
            if (posX < 0) posX = container.offsetWidth;
            if (posX > container.offsetWidth) posX = 0;
            if (posY < 0) posY = container.offsetHeight;
            if (posY > container.offsetHeight) posY = 0;

            bee.style.transform = `translate(${posX}px, ${posY}px) rotate(${angle}rad) scale(${0.8 + Math.random() * 0.4})`;
            
            requestAnimationFrame(update);
        }

        update();
    }
}

/**
 * SCROLL ANIMATIONS (Intersection Observer)
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-active');
                // observer.unobserve(entry.target); // If we want it only once
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(el => observer.observe(el));
}

/**
 * HONEY-DRIP EFFECT LOAD (Auto)
 */
window.addEventListener('load', () => {
    const drippers = document.querySelectorAll('.honey-drip');
    drippers.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('drip-reveal');
        }, index * 200);
    });
});
