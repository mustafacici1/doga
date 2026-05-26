// shared.js - Doğa Kalorifer Kazan - Shared JavaScript

// ========== LANGUAGE SYSTEM ==========
let currentLang = localStorage.getItem('lang') || 'tr';

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  applyLang();
  updateLangButtons();
  window.dispatchEvent(new CustomEvent('langChanged', { detail: lang }));
}

function applyLang() {
  document.querySelectorAll('.i18n').forEach(el => {
    const text = el.getAttribute('data-' + currentLang);
    if (text) {
      if (text.includes('<br') || text.includes('<span')) el.innerHTML = text;
      else el.textContent = text;
    }
  });
  document.querySelectorAll('.mobile-nav-link').forEach(el => {
    const text = el.getAttribute('data-' + currentLang);
    if (text) el.textContent = text;
  });
  // Update placeholders
  document.querySelectorAll('[data-placeholder-tr]').forEach(el => {
    const ph = el.getAttribute('data-placeholder-' + currentLang);
    if (ph) el.placeholder = ph;
  });
}

function updateLangButtons() {
  ['lang-tr', 'lang-en', 'mobile-lang-tr', 'mobile-lang-en'].forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return;
    const lang = id.includes('en') ? 'en' : 'tr';
    btn.classList.toggle('active', currentLang === lang);
  });
}

// ========== MOBILE MENU ==========
function openMobileMenu() {
  document.getElementById('mobile-menu')?.classList.add('open');
  document.getElementById('mobile-overlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMobileMenu() {
  document.getElementById('mobile-menu')?.classList.remove('open');
  document.getElementById('mobile-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

// ========== SCROLL REVEAL ==========
function revealOnScroll() {
  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
}

// ========== NAVBAR SCROLL ==========
function handleNavbarScroll() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  if (window.scrollY > 50) {
    nav.classList.add('shadow-lg');
    nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
  } else {
    nav.classList.remove('shadow-lg');
    nav.style.boxShadow = '';
  }
}

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => {
  applyLang();
  updateLangButtons();
  revealOnScroll();
  window.addEventListener('scroll', revealOnScroll, { passive: true });
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  // Video fallback
  const video = document.getElementById('hero-video');
  if (video) {
    video.addEventListener('error', () => { video.style.display = 'none'; });
    video.play().catch(() => {});
  }

  // Active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('a.nav-link, a.mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
});
