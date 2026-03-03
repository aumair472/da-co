// ── NAV SCROLL EFFECT ──
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => observer.observe(el));

// ── COUNTER ANIMATION ──
const counters = document.querySelectorAll('[data-target]');
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = parseInt(e.target.dataset.target);
      let current = 0;
      const step = target / 60;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          e.target.textContent = target + '+';
          clearInterval(timer);
        } else {
          e.target.textContent = Math.floor(current) + '+';
        }
      }, 20);
      countObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => countObserver.observe(c));

// ── FORM SUBMIT ──
function handleSubmit() {
  const btn = event.target;
  btn.textContent = '✓ Request Sent! We\'ll call you within 24hrs';
  btn.style.background = '#2D7A4F';
  btn.disabled = true;
}

// ── SMOOTH ANCHOR SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    }
  });
});

// ── MOBILE MENU (placeholder) ──
function toggleMenu() {
  // In a real implementation, this would show/hide a mobile nav
  const contactSection = document.querySelector('#contact');
  if (contactSection) {
    window.scrollTo({ top: contactSection.offsetTop - 80, behavior: 'smooth' });
  }
}
