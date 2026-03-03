/* ═══════════════════════════════════
   DA & Co EmpowerX — Main JS
═══════════════════════════════════ */

'use strict';

// ── FONT LOAD DETECTION ──
if (document.fonts) {
  document.fonts.ready.then(() => {
    document.body.classList.add('fonts-loaded');
  });
} else {
  document.body.classList.add('fonts-loaded');
}

// ── ACTIVE NAV LINK STYLE ──
const navStyle = document.createElement('style');
navStyle.textContent = `
  .nav-links a.active { color: #C9622F; }
`;
document.head.appendChild(navStyle);

// ── WHATSAPP FLOAT (mobile) ──
const waFloat = document.createElement('a');
waFloat.href = 'https://wa.me/971585242434';
waFloat.setAttribute('aria-label', 'Chat with us on WhatsApp');
waFloat.setAttribute('target', '_blank');
waFloat.setAttribute('rel', 'noopener noreferrer');
waFloat.style.cssText = `
  position:fixed; bottom:80px; right:20px; z-index:997;
  width:52px; height:52px; border-radius:50%;
  background:#25D366; color:white;
  display:flex; align-items:center; justify-content:center;
  font-size:1.4rem; box-shadow:0 4px 20px rgba(37,211,102,0.4);
  text-decoration:none; transition:transform 0.2s, box-shadow 0.2s;
`;
waFloat.textContent = '💬';
waFloat.addEventListener('mouseenter', () => {
  waFloat.style.transform = 'scale(1.1)';
});
waFloat.addEventListener('mouseleave', () => {
  waFloat.style.transform = 'scale(1)';
});

// Only show on mobile
if (window.innerWidth <= 1023) {
  document.body.appendChild(waFloat);
}
