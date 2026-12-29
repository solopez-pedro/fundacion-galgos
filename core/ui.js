export const formatCLP = (amount) => '$' + Math.round(amount).toLocaleString('es-CL') + ' CLP';
export const formatCompactCLP = (amount) => {
  if (amount >= 1000000) return '$' + (amount / 1000000).toFixed(1) + 'M';
  if (amount >= 1000) return '$' + Math.round(amount / 1000) + 'k';
  return '$' + Math.round(amount);
};

let toastTimer = null;
let lastFocusedEl = null;
let closeMobileNavFn = null;
const closeHooks = new Set();

const MOBILE_NAV_MEDIA = '(max-width: 1140px)';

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
  if (!container) return [];
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR))
    .filter(el => {
      if (el.offsetParent === null) return false;
      if (el.getAttribute('aria-hidden') === 'true') return false;
      if (el.closest('.hidden') || el.closest('[inert]')) return false;
      if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
        const style = window.getComputedStyle(el);
        if (style.visibility === 'hidden' || style.display === 'none') return false;
      }
      return true;
    });
}

function syncOverlayTriggers(id, isOpen) {
  if (!id) return;
  const val = String(Boolean(isOpen));
  document.querySelectorAll(`[aria-controls="${id}"]`).forEach(btn => {
    btn.setAttribute('aria-expanded', val);
  });
  if (id === 'memberModal') {
    document.getElementById('openMemberBtn')?.setAttribute('aria-expanded', val);
  } else if (id === 'bagDrawer') {
    document.getElementById('openBagBtn')?.setAttribute('aria-expanded', val);
  }
}

export function syncTablistAria(tabs, activePredicate) {
  const list = Array.from(tabs || []).filter(Boolean);
  list.forEach(tab => {
    const isSelected = Boolean(activePredicate(tab));
    tab.classList.toggle('active', isSelected);
    tab.setAttribute('aria-selected', String(isSelected));
    tab.setAttribute('tabindex', isSelected ? '0' : '-1');
  });
}

export function bindTablistKeyboard(tabs, onSelect) {
  const list = Array.from(tabs || []).filter(Boolean);
  if (!list.length) return;
  list.forEach((tab, idx) => {
    tab.addEventListener('keydown', (e) => {
      let nextIdx = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextIdx = (idx + 1) % list.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        nextIdx = (idx - 1 + list.length) % list.length;
      } else if (e.key === 'Home') {
        nextIdx = 0;
      } else if (e.key === 'End') {
        nextIdx = list.length - 1;
      }
      if (nextIdx >= 0) {
        e.preventDefault();
        const nextTab = list[nextIdx];
        onSelect(nextTab, nextIdx);
        if (nextTab && nextTab.isConnected) {
          nextTab.focus();
        }
      }
    });
  });
}

export function bindClickableRowKeyboard(el, onActivate) {
  if (!el) return;
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      if (e.target !== el && e.target.closest('button, a, input, select, textarea')) return;
      e.preventDefault();
      onActivate(e);
    }
  });
}

export function openOverlay(id) {
  const el = document.getElementById(id);
  if (!el) return;

  if (typeof closeMobileNavFn === 'function') {
    closeMobileNavFn(false);
  }

  const openOverlays = Array.from(document.querySelectorAll('.backdrop.open'));
  if (!openOverlays.length) {
    lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }

  // Enforce Zero Nested Modals invariant: close any other open overlay before opening `id`
  openOverlays.forEach(other => {
    if (other === el) return;
    other.classList.remove('open');
    other.setAttribute('aria-hidden', 'true');
    syncOverlayTriggers(other.id, false);
    closeHooks.forEach(fn => fn(other.id));
  });

  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
  syncOverlayTriggers(id, true);
  document.body.classList.add('no-scroll');

  requestAnimationFrame(() => {
    const focusables = getFocusableElements(el);
    if (focusables.length) focusables[0].focus({ preventScroll: true });
  });
}

export function closeOverlay(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const wasOpen = el.classList.contains('open');
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
  syncOverlayTriggers(id, false);
  if (wasOpen) {
    closeHooks.forEach(fn => fn(id));
  }
  const anyOpen = document.querySelector('.backdrop.open');
  if (!anyOpen) {
    document.body.classList.remove('no-scroll');
    if (lastFocusedEl && lastFocusedEl.isConnected && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus({ preventScroll: true });
    }
    lastFocusedEl = null;
  }
}

export function closeAllOverlays() {
  document.querySelectorAll('.backdrop.open').forEach(el => {
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    syncOverlayTriggers(el.id, false);
    closeHooks.forEach(fn => fn(el.id));
  });
  document.body.classList.remove('no-scroll');
  if (lastFocusedEl && lastFocusedEl.isConnected && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus({ preventScroll: true });
  }
  lastFocusedEl = null;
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

  // Ensure overlay header trigger ARIA state starts synchronized
  syncOverlayTriggers('memberModal', false);
  syncOverlayTriggers('bagDrawer', false);

  // Unified single-<nav> responsive drawer (#navLinks + #menuToggle)
  const menuBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const mobileMQ = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia(MOBILE_NAV_MEDIA)
    : null;

  const isMobileViewport = () => Boolean(mobileMQ ? mobileMQ.matches : window.innerWidth <= 1140);
  const isMobileNavOpen = () => Boolean(navLinks && isMobileViewport() && navLinks.classList.contains('open'));

  const setMobileNavOpen = (open, restoreFocus = false) => {
    if (!menuBtn || !navLinks) return;
    if (!isMobileViewport()) {
      navLinks.classList.remove('open');
      navLinks.inert = false;
      menuBtn.setAttribute('aria-expanded', 'false');
      return;
    }
    const nextOpen = Boolean(open);
    navLinks.classList.toggle('open', nextOpen);
    navLinks.inert = !nextOpen;
    menuBtn.setAttribute('aria-expanded', String(nextOpen));
    if (nextOpen) {
      requestAnimationFrame(() => {
        const focusables = getFocusableElements(navLinks);
        if (focusables.length) focusables[0].focus({ preventScroll: true });
      });
    } else if (restoreFocus && typeof menuBtn.focus === 'function') {
      menuBtn.focus({ preventScroll: true });
    }
  };

  closeMobileNavFn = (restoreFocus = false) => {
    if (isMobileNavOpen()) {
      setMobileNavOpen(false, restoreFocus);
    }
  };

  const syncNavForViewport = () => {
    if (!menuBtn || !navLinks) return;
    if (isMobileViewport()) {
      const open = navLinks.classList.contains('open');
      navLinks.inert = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
    } else {
      navLinks.classList.remove('open');
      navLinks.inert = false;
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  };

  if (menuBtn && navLinks) {
    menuBtn.setAttribute('aria-controls', 'navLinks');
    syncNavForViewport();

    if (mobileMQ) {
      if (typeof mobileMQ.addEventListener === 'function') {
        mobileMQ.addEventListener('change', syncNavForViewport);
      } else if (typeof mobileMQ.addListener === 'function') {
        mobileMQ.addListener(syncNavForViewport);
      }
    }

    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !navLinks.classList.contains('open');
      setMobileNavOpen(willOpen, !willOpen);
    });

    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        if (isMobileViewport()) setMobileNavOpen(false, false);
      });
    });

    document.addEventListener('click', (e) => {
      if (!isMobileNavOpen()) return;
      const target = e.target;
      if (navLinks.contains(target) || menuBtn.contains(target)) return;
      const clickedInteractive = target instanceof Element
        && Boolean(target.closest('button, a, input, select, textarea, [role="button"]'));
      setMobileNavOpen(false, !clickedInteractive);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (document.querySelector('.backdrop.open')) {
        closeAllOverlays();
      } else if (isMobileNavOpen()) {
        e.preventDefault();
        setMobileNavOpen(false, true);
      }
      return;
    }

    if (e.key === 'Tab') {
      const openModals = Array.from(document.querySelectorAll('.backdrop.open'));
      if (openModals.length) {
        const topModal = openModals[openModals.length - 1];
        const focusables = getFocusableElements(topModal);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!topModal.contains(document.activeElement)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
        return;
      }

      if (isMobileNavOpen() && menuBtn && navLinks) {
        const drawerCycle = [menuBtn, ...getFocusableElements(navLinks)];
        if (drawerCycle.length < 2) return;
        const first = drawerCycle[0];
        const last = drawerCycle[drawerCycle.length - 1];
        if (!drawerCycle.includes(document.activeElement)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });

  document.querySelectorAll('.backdrop').forEach(bg => {
    bg.addEventListener('click', (e) => {
      if (e.target === bg) closeOverlay(bg.id);
    });
  });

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
