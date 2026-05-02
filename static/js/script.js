// SnapClass — Enhanced interactions
document.addEventListener('DOMContentLoaded', () => {

    // ── Scroll Reveal ─────────────────────────────────────
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .flow-step, .tech-card').forEach((el, i) => {
        el.style.opacity    = '0';
        el.style.transform  = 'translateY(32px)';
        el.style.transition = `opacity 0.7s cubic-bezier(0.2,0.8,0.2,1) ${i * 60}ms,
                               transform 0.7s cubic-bezier(0.2,0.8,0.2,1) ${i * 60}ms`;
        revealObserver.observe(el);
    });

    const styleTag = document.createElement('style');
    styleTag.textContent = `.revealed { opacity:1 !important; transform:translateY(0) !important; }`;
    document.head.appendChild(styleTag);

    // ── Navbar shadow on scroll ───────────────────────────
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        navbar.style.boxShadow = window.scrollY > 20
            ? '0 4px 24px rgba(0,0,0,0.5)'
            : 'none';
        navbar.style.borderBottomColor = window.scrollY > 20 ? '#333' : '#2e2e2e';
    });

    // ── Smooth scroll ─────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    console.log('SnapClass Dark Theme Active');
});