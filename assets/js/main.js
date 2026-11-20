/**
 * Granaria Grain Merchants — Core Interactive Scripts
 * Handles: Theme Toggle, RTL Toggle, Sticky Header, Mobile Drawer,
 * Scroll Animations, Interactive Sourcing Timeline, Variety Tabs, FAQ Accordion,
 * Trade Enquiry Validation (Demo Mode), and Smooth Back-to-Top.
 */

(function () {
  'use strict';

  const THEME_KEY = 'granaria-theme';
  const DIR_KEY = 'granaria-dir';

  // -------------------------------------------------------------------------
  // 1. Theme (Light / Dark) & Direction (LTR / RTL) Persistence
  // -------------------------------------------------------------------------
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.innerHTML = isDark
        ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
        : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    });
  }

  function applyDirection(dir) {
    document.documentElement.setAttribute('dir', dir);
    localStorage.setItem(DIR_KEY, dir);
    document.querySelectorAll('[data-rtl-toggle]').forEach((btn) => {
      const isRtl = dir === 'rtl';
      btn.setAttribute('aria-pressed', String(isRtl));
      btn.setAttribute('title', isRtl ? 'Switch to LTR' : 'Switch to RTL');
      btn.setAttribute('aria-label', isRtl ? 'Switch to LTR' : 'Switch to RTL');
      btn.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4L4 8l4 4"/><path d="M4 8h16"/><path d="M16 20l4-4-4-4"/><path d="M20 16H4"/></svg>';
    });
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  const savedDir = localStorage.getItem(DIR_KEY) || 'ltr';
  applyTheme(savedTheme);
  applyDirection(savedDir);

  document.addEventListener('click', (e) => {
    const themeBtn = e.target.closest('[data-theme-toggle]');
    if (themeBtn) {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    }

    const rtlBtn = e.target.closest('[data-rtl-toggle]');
    if (rtlBtn) {
      const next = document.documentElement.getAttribute('dir') === 'rtl' ? 'ltr' : 'rtl';
      applyDirection(next);
    }
  });

  // -------------------------------------------------------------------------
  // 2. Sticky Header & Active Navigation State
  // -------------------------------------------------------------------------
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // -------------------------------------------------------------------------
  // 3. Mobile Hamburger Drawer
  // -------------------------------------------------------------------------
  const menuBtn = document.querySelector('[data-mobile-menu-open]');
  const closeBtn = document.querySelector('[data-mobile-menu-close]');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.mobile-drawer-backdrop');

  function toggleDrawer(open) {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuBtn) menuBtn.addEventListener('click', () => toggleDrawer(true));
  if (closeBtn) closeBtn.addEventListener('click', () => toggleDrawer(false));
  if (backdrop) backdrop.addEventListener('click', () => toggleDrawer(false));

  // -------------------------------------------------------------------------
  // 4. Scroll-Triggered Animations (IntersectionObserver)
  // -------------------------------------------------------------------------
  const animatedEls = document.querySelectorAll('[data-animate]');
  if ('IntersectionObserver' in window && animatedEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    animatedEls.forEach((el) => observer.observe(el));
  } else {
    animatedEls.forEach((el) => el.classList.add('in-view'));
  }

  // -------------------------------------------------------------------------
  // 5. Home 1 — Interactive Bulk Supply Process Timeline
  // -------------------------------------------------------------------------
  const timelineBtns = document.querySelectorAll('[data-timeline-step]');
  const timelineImg = document.getElementById('timeline-display-img');
  const timelineTitle = document.getElementById('timeline-display-title');
  const timelineDesc = document.getElementById('timeline-display-desc');
  const timelineBadge = document.getElementById('timeline-display-badge');

  if (timelineBtns.length && timelineImg && timelineTitle && timelineDesc) {
    timelineBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        timelineBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        timelineBadge.textContent = btn.dataset.stepBadge || '';
        timelineTitle.textContent = btn.dataset.stepTitle || '';
        timelineDesc.textContent = btn.dataset.stepDesc || '';
        if (btn.dataset.stepImg) {
          timelineImg.src = btn.dataset.stepImg;
          timelineImg.alt = btn.dataset.stepAlt || btn.dataset.stepTitle;
        }
      });
    });
  }

  // -------------------------------------------------------------------------
  // 6. Home 2 — Interactive Core Grain Category Showcase
  // -------------------------------------------------------------------------
  const treatBtns = document.querySelectorAll('[data-treatment-tab]');
  const treatImg = document.getElementById('treatment-panel-img');
  const treatTitle = document.getElementById('treatment-panel-title');
  const treatDesc = document.getElementById('treatment-panel-desc');
  const treatTag = document.getElementById('treatment-panel-tag');

  if (treatBtns.length && treatImg && treatTitle && treatDesc) {
    treatBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        treatBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        treatTag.textContent = btn.dataset.treatTag || '';
        treatTitle.textContent = btn.dataset.treatTitle || '';
        treatDesc.textContent = btn.dataset.treatDesc || '';
        if (btn.dataset.treatImg) {
          treatImg.src = btn.dataset.treatImg;
          treatImg.alt = btn.dataset.treatTitle || '';
        }
      });
    });
  }

  // -------------------------------------------------------------------------
  // 7. FAQ Accordion (Home 2)
  // -------------------------------------------------------------------------
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const panel = item.querySelector('.faq-panel');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item.open').forEach((openItem) => {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        openItem.querySelector('.faq-panel').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  // -------------------------------------------------------------------------
  // 8. Newsletter Subscription (Footer Demo)
  // -------------------------------------------------------------------------
  document.querySelectorAll('.newsletter-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const feedback = form.parentElement.querySelector('.newsletter-feedback');
      const val = input ? input.value.trim() : '';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        if (feedback) feedback.textContent = 'Please enter a valid business email address.';
        return;
      }
      if (feedback) {
        feedback.textContent = 'Demo Preview: Thank you for subscribing to Granaria market & harvest updates.';
      }
      form.reset();
    });
  });

  // -------------------------------------------------------------------------
  // 9. Trade Enquiry Form Validation (Demo Notice)
  // -------------------------------------------------------------------------
  const enquiryForm = document.getElementById('enquiry-form');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const setErr = (id, msg) => {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
        if (msg) valid = false;
      };

      const name = document.getElementById('enq-name').value.trim();
      const email = document.getElementById('enq-email').value.trim();
      const phone = document.getElementById('enq-phone').value.trim();
      const consent = document.getElementById('enq-consent').checked;

      setErr('err-name', name.length >= 2 ? '' : 'Please enter your full name or company.');
      setErr('err-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Please enter a valid business email address.');
      setErr('err-phone', phone.length >= 7 ? '' : 'Please enter a valid phone number.');
      setErr('err-consent', consent ? '' : 'Please acknowledge the trade notice before submitting.');

      const status = document.getElementById('enquiry-status');
      if (!valid) {
        status.className = 'form-status-banner error';
        status.textContent = 'Please review the highlighted fields above.';
        return;
      }
      status.className = 'form-status-banner success';
      status.textContent = 'Demo Mode: Trade RFQ validation succeeded. No data was transmitted—connect a CRM endpoint before collecting live orders.';
      enquiryForm.reset();
    });
  }

  // -------------------------------------------------------------------------
  // 10. Smooth Floating Back to Top
  // -------------------------------------------------------------------------
  const backToTopBtns = document.querySelectorAll('[data-back-to-top]');
  if (backToTopBtns.length) {
    const toggleBackToTop = () => {
      const show = window.scrollY > 260;
      backToTopBtns.forEach((btn) => btn.classList.toggle('visible', show));
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTopBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }
})();
