/**
 * Nepal Economic Observatory: shared behavior
 * Mobile navigation, back-to-top, active nav link, Q&A accordion
 */

function closeMobileNav() {
  const nav = document.querySelector('nav[aria-label="Main navigation"]');
  const toggle = document.querySelector('.nav-toggle');
  if (nav) nav.classList.remove('nav-mobile-open');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
}

function initMobileNav() {
  const nav = document.querySelector('nav[aria-label="Main navigation"]');
  const toggle = document.querySelector('.nav-toggle');
  if (!nav || !toggle) return;

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('nav-mobile-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  nav.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileNav();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileNav();
  });
}

function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  const onScroll = () => {
    if (window.scrollY > 300) {
      btn.classList.add('is-visible');
    } else {
      btn.classList.remove('is-visible');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initActiveNav() {
  const p = (window.location.pathname || '').replace(/\\/g, '/').toLowerCase();
  const keys = {
    about: /about\.html$/i,
    books: /(books|world-bank-in-nepal|nepal-economy-2026|nepal-ldc-transition)\.html$/i,
    author: /author\.html$/i,
    research: /research\.html$/i,
    qa: /book-qa\.html$/i,
    podcasts: /podcasts\.html$/i,
    contact: /contact\.html$/i
  };
  document.querySelectorAll('.nav-links a[data-nav]').forEach((a) => {
    const k = a.getAttribute('data-nav');
    if (keys[k] && keys[k].test(p)) a.classList.add('active');
  });
}

function initQaAccordion() {
  const accordion = document.getElementById('qa-accordion');
  if (!accordion) return;

  const items = Array.from(accordion.querySelectorAll('.qa-item'));

  const setPanelHeight = (item, open) => {
    const panel = item.querySelector('.qa-panel');
    if (!panel) return;
    if (open) {
      panel.style.height = panel.scrollHeight + 'px';
    } else {
      panel.style.height = panel.scrollHeight + 'px';
      // Force reflow so the close transition starts from the current height
      void panel.offsetHeight;
      panel.style.height = '0px';
    }
  };

  const openItem = (item, updateHash) => {
    const trigger = item.querySelector('.qa-trigger');
    const panel = item.querySelector('.qa-panel');
    if (!trigger || !panel) return;
    item.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
    setPanelHeight(item, true);
    if (updateHash && item.id) {
      history.replaceState(null, '', '#' + item.id);
    }
  };

  const closeItem = (item) => {
    const trigger = item.querySelector('.qa-trigger');
    if (!trigger) return;
    item.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
    setPanelHeight(item, false);
  };

  // Initialize heights: open items expand, closed stay at 0
  items.forEach((item) => {
    const panel = item.querySelector('.qa-panel');
    if (!panel) return;
    if (item.classList.contains('is-open')) {
      panel.style.height = 'auto';
    } else {
      panel.style.height = '0px';
    }
  });

  items.forEach((item) => {
    const trigger = item.querySelector('.qa-trigger');
    const panel = item.querySelector('.qa-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      if (isOpen) {
        closeItem(item);
        if (item.id && window.location.hash === '#' + item.id) {
          history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      } else {
        openItem(item, true);
      }
    });

    panel.addEventListener('transitionend', (e) => {
      if (e.propertyName !== 'height') return;
      if (item.classList.contains('is-open')) {
        panel.style.height = 'auto';
      }
    });
  });

  const openFromHash = () => {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return;
    const target = document.getElementById(hash);
    if (!target || !target.classList.contains('qa-item')) return;
    items.forEach((item) => {
      if (item === target) {
        openItem(item, false);
      } else if (item.classList.contains('is-open')) {
        closeItem(item);
      }
    });
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  openFromHash();
  window.addEventListener('hashchange', openFromHash);
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initBackToTop();
  initActiveNav();
  initQaAccordion();
});
