// ============================================
//  script.js — Abdul Rosyid Portfolio
// ============================================


// ── Custom Cursor ──────────────────────────
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
    ring.style.left   = e.clientX + 'px';
    ring.style.top    = e.clientY + 'px';
});


// ── Navbar Scroll Effect ───────────────────
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    navbar.classList.toggle('scrolled', window.scrollY > 40);
});


// ── Scroll Reveal (IntersectionObserver) ───
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => {
    revealObserver.observe(el);
});


// ── Contact Form Submit ────────────────────
function handleSubmit(e) {
    e.preventDefault();

    const btn = e.target.querySelector('button[type="submit"]');
    const originalHTML = btn.innerHTML;

    // Show success state
    btn.textContent = '✓ Sent!';
    btn.style.background = '#00b894';

    // Reset after 3 seconds
    setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        e.target.reset();
    }, 3000);
}