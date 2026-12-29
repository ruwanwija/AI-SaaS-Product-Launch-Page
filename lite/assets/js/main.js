/**
 * SynthFlow AI Lite — Lightweight Vanilla JS (< 2 KB)
 * Handles Dark/Light theme toggle, mobile navigation drawer, and footer year.
 *
 * Want the full interactive suite (Workflow Simulator, Pricing Toggle, ROI Calculator,
 * Playbook Code Copy, Searchable Integrations & Modals)?
 * Upgrade to Full Edition: https://YOUR-GUMROAD-STORE.gumroad.com/l/synthflow-ai-pro
 */
(function () {
  'use strict';

  // 1. Dark / Light Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      try {
        localStorage.setItem('synthflow-lite-theme', isDark ? 'dark' : 'light');
      } catch (_) {}
    });
  }

  // 2. Mobile Menu Drawer
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    const setOpen = (open) => {
      mobileMenu.classList.toggle('hidden', !open);
      menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn.addEventListener('click', () => {
      setOpen(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    mobileMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setOpen(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  // 3. Footer Year
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
