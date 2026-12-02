export const formatCLP = (amount) => '$' + Math.round(amount).toLocaleString('es-CL') + ' CLP';
export const formatCompactCLP = (amount) => {
  if (amount >= 1000000) return '$' + (amount / 1000000).toFixed(1) + 'M';
  if (amount >= 1000) return '$' + Math.round(amount / 1000) + 'k';
  return '$' + Math.round(amount);
};

let toastTimer = null;
let lastFocusedEl = null;
const closeHooks = new Set();

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])'
].join(', ');

function prefersReducedMotion() {
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function withViewTransition(fn) {
  if (typeof document !== 'undefined'
      && typeof document.startViewTransition === 'function'
      && !prefersReducedMotion()) {
    try {
      document.startViewTransition(() => fn());
      return;
    } catch {}
  }
  fn();
}

export function onOverlayClose(fn) {
  closeHooks.add(fn);
}

export function showToast(message) {
  const el = document.getElementById('appToast');
  if (!el) return;
  if (!el.getAttribute('role')) el.setAttribute('role', 'status');
  if (!el.getAttribute('aria-live')) el.setAttribute('aria-live', 'polite');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

function getFocusableElements(container) {
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR))
    .filter(el => el.offsetParent !== null && !el.hasAttribute('aria-hidden'));
}

export function openOverlay(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (!document.querySelector('.backdrop.open')) {
    lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');

  requestAnimationFrame(() => {
    const focusables = getFocusableElements(el);
    if (focusables.length) focusables[0].focus({ preventScroll: true });
  });
}

export function closeOverlay(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
  closeHooks.forEach(fn => fn(id));
  const anyOpen = document.querySelector('.backdrop.open');
  if (!anyOpen) {
    document.body.classList.remove('no-scroll');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus({ preventScroll: true });
      lastFocusedEl = null;
    }
  }
}

export function closeAllOverlays() {
  document.querySelectorAll('.backdrop.open').forEach(el => {
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    closeHooks.forEach(fn => fn(el.id));
  });
  document.body.classList.remove('no-scroll');
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus({ preventScroll: true });
    lastFocusedEl = null;
  }
}

function initScrollReveal() {
  const targets = Array.from(document.querySelectorAll('main > section:not(:first-child)'));
  if (!targets.length || prefersReducedMotion() || !('IntersectionObserver' in window)) {
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('atelier-revealed');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.04 });

  targets.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      sec.classList.add('atelier-revealed');
    } else {
      sec.classList.add('atelier-reveal');
      io.observe(sec);
    }
  });
}

export function initGlobalUI() {
  document.querySelectorAll('.backdrop').forEach(bg => {
    if (!bg.hasAttribute('aria-hidden')) bg.setAttribute('aria-hidden', 'true');
    if (!bg.hasAttribute('role')) bg.setAttribute('role', 'dialog');
    bg.setAttribute('aria-modal', 'true');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllOverlays();
      return;
    }
    if (e.key === 'Tab') {
      const openModals = Array.from(document.querySelectorAll('.backdrop.open'));
      if (!openModals.length) return;
      const topModal = openModals[openModals.length - 1];
      const focusables = getFocusableElements(topModal);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  document.querySelectorAll('.backdrop').forEach(bg => {
    bg.addEventListener('click', (e) => {
      if (e.target === bg) closeOverlay(bg.id);
    });
  });

  const menuBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Top Hairline Scroll Progress Bar
  const progressBar = document.getElementById('scrollProgress');
  if (progressBar) {
    const updateScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - doc.clientHeight);
      progressBar.style.width = `${Math.min(100, (window.scrollY / max) * 100).toFixed(1)}%`;
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
  }

  // Active Section Scroll-Spy
  const links = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const targets = links
    .map(l => ({ link: l, section: document.querySelector(l.getAttribute('href')) }))
    .filter(item => item.section);

  if ('IntersectionObserver' in window && targets.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          const hit = targets.find(t => t.section === entry.target);
          if (hit) hit.link.classList.add('active');
        }
      });
    }, { rootMargin: '-28% 0px -58% 0px', threshold: 0.05 });

    targets.forEach(t => io.observe(t.section));
  }

  initScrollReveal();
}
