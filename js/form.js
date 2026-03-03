/* ═══════════════════════════════════
   DA & Co EmpowerX — Form JS
═══════════════════════════════════ */

'use strict';

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
  return /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,8}$/.test(phone);
}

function showError(input, message) {
  const group = input.closest('.form-group');
  let errorEl = group.querySelector('.form-error');
  if (!errorEl) {
    errorEl = document.createElement('span');
    errorEl.className = 'form-error';
    errorEl.setAttribute('role', 'alert');
    errorEl.setAttribute('aria-live', 'polite');
    group.appendChild(errorEl);
  }
  errorEl.textContent = message;
  input.setAttribute('aria-invalid', 'true');
  input.style.borderColor = '#E05050';
}

function clearError(input) {
  const group = input.closest('.form-group');
  const errorEl = group.querySelector('.form-error');
  if (errorEl) errorEl.remove();
  input.setAttribute('aria-invalid', 'false');
  input.style.borderColor = '';
}

function handleSubmit(e) {
  if (e) e.preventDefault();
  const btn = document.querySelector('.form-submit');
  if (!btn) return;

  let valid = true;

  const nameEl  = document.getElementById('input-name');
  const emailEl = document.getElementById('input-email');
  const phoneEl = document.getElementById('input-phone');

  if (nameEl && nameEl.value.trim().length < 2) {
    showError(nameEl, 'Please enter your full name.');
    valid = false;
  } else if (nameEl) clearError(nameEl);

  if (emailEl && !validateEmail(emailEl.value)) {
    showError(emailEl, 'Please enter a valid email address.');
    valid = false;
  } else if (emailEl) clearError(emailEl);

  if (phoneEl && !validatePhone(phoneEl.value)) {
    showError(phoneEl, 'Please enter a valid phone number.');
    valid = false;
  } else if (phoneEl) clearError(phoneEl);

  if (!valid) return;

  btn.textContent = '✓ Request Sent! We\'ll call you within 24hrs';
  btn.style.background = '#2D7A4F';
  btn.disabled = true;
  btn.setAttribute('aria-busy', 'false');
}

// Add CSS for errors inline
const errorStyle = document.createElement('style');
errorStyle.textContent = `
  .form-error {
    display: block;
    color: #E07070;
    font-size: 0.78rem;
    margin-top: 5px;
    padding-left: 4px;
  }
`;
document.head.appendChild(errorStyle);
