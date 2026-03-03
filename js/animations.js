/* ═══════════════════════════════════
   DA & Co EmpowerX — Animations JS
═══════════════════════════════════ */

'use strict';

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll(
  '.reveal, .reveal-left, .reveal-right'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

// ── PAUSE MARQUEE ON HOVER ──
const marqueeTrack = document.querySelector('.marquee-track');
const trustBar = document.querySelector('.trust-bar');
if (trustBar && marqueeTrack) {
  trustBar.addEventListener('mouseenter', () => {
    marqueeTrack.style.animationPlayState = 'paused';
  });
  trustBar.addEventListener('mouseleave', () => {
    marqueeTrack.style.animationPlayState = 'running';
  });
}
