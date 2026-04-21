// Animation utilities and effects

/**
 * Observe elements for scroll-triggered animations
 */
function observeAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });
}

/**
 * Add smooth scroll behavior
 */
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

function initNavObserver() {
    const navLinks = document.querySelectorAll('.site-navbar .nav-link');
    const sections = [];

    navLinks.forEach(link => {
        const hash = link.getAttribute('href');
        if (!hash.startsWith('#')) return;
        const section = document.querySelector(hash);
        if (section) {
            sections.push({ section, link });
        }
    });

    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
        let activeLink = null;
        let maxRatio = 0;

        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            if (entry.intersectionRatio > maxRatio) {
                maxRatio = entry.intersectionRatio;
                activeLink = sections.find(item => item.section === entry.target)?.link;
            }
        });

        if (activeLink) {
            navLinks.forEach(link => link.classList.remove('active'));
            activeLink.classList.add('active');
        }
    }, {
        root: null,
        rootMargin: '-35% 0px -55% 0px',
        threshold: [0.3, 0.5, 0.75]
    });

    sections.forEach(item => observer.observe(item.section));
}

function initEducationToggle() {
    const toggle = document.querySelector('.coursework-toggle');
    const pills = document.querySelector('.coursework-pills');
    if (!toggle || !pills) return;

    toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        pills.classList.toggle('hidden');
        toggle.textContent = expanded ? '// coursework covered ↓' : '// coursework covered ↑';
    });
}

/**
 * Typewriter role animation
 */
function initTypewriter() {
    const textEl = document.getElementById('typewriter-text');
    if (!textEl) return;

    const roles = [
        'Software Engineer',
        'ML Engineer',
        'MLOps Engineer',
        'AI Systems Builder'
    ];

    let currentRoleIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    const typingSpeed = 90;
    const deletingSpeed = 50;
    const pauseDuration = 1200;

    function updateText() {
        const currentRole = roles[currentRoleIndex];
        if (isDeleting) {
            currentCharIndex = Math.max(0, currentCharIndex - 1);
        } else {
            currentCharIndex = Math.min(currentRole.length, currentCharIndex + 1);
        }

        textEl.textContent = currentRole.substring(0, currentCharIndex);

        if (!isDeleting && currentCharIndex === currentRole.length) {
            setTimeout(() => {
                isDeleting = true;
                updateText();
            }, pauseDuration);
            return;
        }

        if (isDeleting && currentCharIndex === 0) {
            isDeleting = false;
            currentRoleIndex = (currentRoleIndex + 1) % roles.length;
        }

        const nextDelay = isDeleting ? deletingSpeed : typingSpeed;
        setTimeout(updateText, nextDelay);
    }

    updateText();
}

function initNeuralRoad() {
    const button = document.getElementById('neural-road-btn');
    const section = document.getElementById('neural-road');
    const whatidoSection = document.getElementById('what-i-do');
    const runner = document.getElementById('road-runner');
    const node = document.getElementById('road-node');
    const content = document.getElementById('road-content');

    if (button && section) {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            const top = section.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    }

    function updateRunner() {
        if (!section || !runner || !node || !content) return;
        const rect = section.getBoundingClientRect();
        const viewHeight = window.innerHeight;
        const progress = Math.min(Math.max((viewHeight - rect.top) / (viewHeight + rect.height), 0), 1);
        const topPercent = 12 + progress * 55;
        runner.style.top = `${topPercent}%`;
        runner.style.left = '50%';
        runner.style.position = 'absolute';

        const whatidoRect = whatidoSection ? whatidoSection.getBoundingClientRect() : null;
        if (whatidoRect && whatidoRect.top < viewHeight && whatidoRect.bottom > 0) {
            const whatidoProgress = Math.min(Math.max((viewHeight - whatidoRect.top) / (viewHeight + whatidoRect.height), 0), 1);
            runner.style.position = 'fixed';
            runner.style.left = `${50 + whatidoProgress * 50}vw`;
            runner.style.top = `${rect.bottom + window.scrollY - 20}px`;
        }

        const activate = rect.top < viewHeight * 0.7 && rect.bottom > viewHeight * 0.3;
        node.classList.toggle('active', activate);
        content.classList.toggle('active', activate);
    }

    window.addEventListener('scroll', updateRunner);
    window.addEventListener('resize', updateRunner);
    updateRunner();
}

/**
 * Initialize animations on page load
 */
document.addEventListener('DOMContentLoaded', () => {
    observeAnimations();
    setupSmoothScroll();
    initNavObserver();
    initEducationToggle();
    initTypewriter();
    initNeuralRoad();
});

/**
 * Debounce function for optimization
 */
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
