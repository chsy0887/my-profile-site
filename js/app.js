// ===================================
// DOM Elements
// ===================================

const navbar     = document.getElementById('navbar');
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks   = document.querySelectorAll('.nav-link');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');
const sections   = document.querySelectorAll('section[id]');
const contactItems = document.querySelectorAll('.contact-item');
const fadeEls    = document.querySelectorAll('.fade-in-up');

// ===================================
// 1. Nav Scroll Shadow
// ===================================

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
});

// ===================================
// 2. Active Nav Link (IntersectionObserver)
// ===================================

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const id = entry.target.id;

        [...navLinks, ...mobileLinks].forEach(link => {
            link.classList.remove('nav-active');
            if (link.getAttribute('href') === `#${id}`) {
                link.classList.add('nav-active');
            }
        });
    });
}, { threshold: 0.35, rootMargin: '-50px 0px -50px 0px' });

sections.forEach(s => navObserver.observe(s));

// ===================================
// 3. Section Entrance Animations
// ===================================

const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            animObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

fadeEls.forEach(el => animObserver.observe(el));

// ===================================
// 4. Hamburger Menu
// ===================================

hamburger.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden');
    hamburger.textContent = isOpen ? '☰' : '✕';
});

// Close menu on link click
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        hamburger.textContent = '☰';
    });
});

// ===================================
// 5. Smooth Scroll (CTA / Footer)
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        const href = anchor.getAttribute('href');
        if (href === '#') { e.preventDefault(); return; }
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===================================
// 6. Clipboard Copy + Tooltip
// ===================================

contactItems.forEach(item => {
    item.addEventListener('click', async () => {
        const text = item.getAttribute('data-contact');
        if (!text) return;

        try {
            await navigator.clipboard.writeText(text);
        } catch {
            // Fallback
            const ta = document.createElement('textarea');
            ta.value = text;
            Object.assign(ta.style, { position: 'fixed', opacity: '0' });
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); } catch {}
            document.body.removeChild(ta);
        }

        const tip = item.querySelector('.tooltip');
        if (!tip) return;
        tip.classList.add('show');
        setTimeout(() => tip.classList.remove('show'), 2000);
    });
});

// ===================================
// 7. Touch feedback (mobile)
// ===================================

if ('ontouchstart' in window) {
    document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('touchstart', () => { el.style.opacity = '0.75'; }, { passive: true });
        el.addEventListener('touchend',   () => { el.style.opacity = ''; });
    });
}

console.log('정승영 포트폴리오 로드 완료! 💼');
