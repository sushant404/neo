/**
 * Nepal Economic Observatory: shared behavior
 * Smooth scroll, forms, mobile navigation, back-to-top
 */

function closeMobileNav() {
  const nav = document.querySelector('nav[aria-label="Main navigation"]');
  const toggle = document.querySelector('.nav-toggle');
  if (nav) nav.classList.remove('nav-mobile-open');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        closeMobileNav();
      }
    });
  });
}

function initNotifyForms() {
  document.querySelectorAll('.notify-form').forEach((el) => {
    const btn = el.querySelector('button');
    const input = el.querySelector('input[type="email"], input');
    if (!btn || !input) return;

    const handler = (e) => {
      e.preventDefault();
      const v = input.value.trim();
      if (v && v.includes('@')) {
        input.value = '';
        input.placeholder = "✓ You're on the list!";
        input.style.color = 'var(--un-blue)';
        input.style.borderColor = '';
      } else {
        input.style.borderColor = '#e55';
      }
    };

    if (el.tagName === 'FORM') {
      el.addEventListener('submit', handler);
    } else {
      btn.addEventListener('click', handler);
    }
  });
}

function initNewsletterForms() {
  document.querySelectorAll('.newsletter-form').forEach((el) => {
    const btn = el.querySelector('button');
    const input = el.querySelector('input[type="email"], input');
    if (!btn || !input) return;

    const handler = (e) => {
      e.preventDefault();
      const v = input.value.trim();
      if (v && v.includes('@')) {
        input.value = '';
        input.placeholder = '✓ Subscribed! Welcome aboard.';
        input.style.borderColor = '';
      } else {
        input.style.borderColor = 'rgba(255,100,100,0.6)';
      }
    };

    if (el.tagName === 'FORM') {
      el.addEventListener('submit', handler);
    } else {
      btn.addEventListener('click', handler);
    }
  });
}

function initPodcastLaunchNotify() {
  document.querySelectorAll('.podcast-launch-notify').forEach((el) => {
    const btn = el.querySelector('button');
    const input = el.querySelector('input[type="email"], input');
    if (!btn || !input) return;

    const handler = (e) => {
      e.preventDefault();
      const v = input.value.trim();
      if (v && v.includes('@')) {
        input.value = '';
        input.placeholder = "✓ We'll notify you at launch.";
        input.style.color = 'rgba(255,255,255,0.95)';
        input.style.borderColor = '';
      } else {
        input.style.borderColor = 'rgba(255,150,150,0.8)';
      }
    };

    if (el.tagName === 'FORM') {
      el.addEventListener('submit', handler);
    } else {
      btn.addEventListener('click', handler);
    }
  });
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

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function initContactSubjectPrefill() {
  const path = (window.location.pathname || '').replace(/\\/g, '/');
  if (!/contact\.html$/i.test(path)) return;

  const params = new URLSearchParams(window.location.search);
  const raw = params.get('subject');
  if (raw == null || raw === '') return;

  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch (err) {
    decoded = raw;
  }

  const escaped = escapeHtml(decoded);
  const subjectEl = document.getElementById('contact-subject');
  const messageEl = document.getElementById('contact-message');

  if (subjectEl) {
    if (subjectEl.tagName === 'SELECT') {
      let matched = false;
      Array.from(subjectEl.options).forEach((opt) => {
        if (opt.value === decoded || opt.textContent === decoded) {
          subjectEl.value = opt.value;
          matched = true;
        }
      });
      if (!matched) {
        const opt = document.createElement('option');
        opt.value = decoded;
        opt.textContent = decoded;
        opt.selected = true;
        subjectEl.appendChild(opt);
        subjectEl.value = decoded;
      }
    } else {
      subjectEl.value = decoded;
    }
  } else if (messageEl) {
    messageEl.value = decoded + (messageEl.value ? '\n\n' + messageEl.value : '');
  }

  if (subjectEl) {
    subjectEl.setAttribute('data-prefill', escaped);
  }
}

function initActiveNav() {
  const p = (window.location.pathname || '').replace(/\\/g, '/').toLowerCase();
  const keys = {
    about: /about\.html$/i,
    books: /(books|world-bank-in-nepal)\.html$/i,
    author: /author\.html$/i,
    research: /research\.html$/i,
    qa: /book-qa\.html$/i,
    podcasts: /podcasts\.html$/i,
    contact: /contact\.html$/i
  };
  document.querySelectorAll('.nav-links a[data-nav]').forEach((a) => {
    const k = a.getAttribute('data-nav');
    if (!k || k === 'subscribe') return;
    if (keys[k] && keys[k].test(p)) a.classList.add('active');
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const thank = document.getElementById('contact-thankyou');
  if (!form || !thank) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.style.display = 'none';
    thank.classList.add('is-visible');
  });
}

function initSuggestTopicForm() {
  const form = document.getElementById('suggest-topic-form');
  const thank = document.getElementById('suggest-thankyou');
  if (!form || !thank) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    thank.classList.add('is-visible');
    form.reset();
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
  initSmoothScroll();
  initNotifyForms();
  initNewsletterForms();
  initPodcastLaunchNotify();
  initMobileNav();
  initBackToTop();
  initContactForm();
  initContactSubjectPrefill();
  initActiveNav();
  initSuggestTopicForm();
  initQaAccordion();
});
