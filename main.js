/* BB Art Studio — Landing Page Script */
(function () {
  'use strict';

  // ── Sticky header ──────────────────────────────────────────────
  const header = document.getElementById('site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── Mobile navigation toggle ───────────────────────────────────
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      primaryNav.classList.toggle('open', !expanded);
    });

    // Close nav on link click (mobile)
    primaryNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('open');
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!header.contains(e.target)) {
        navToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('open');
      }
    });
  }

  // ── Portfolio filter ───────────────────────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      portfolioCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // ── Contact form validation ────────────────────────────────────
  const form = document.getElementById('contact-form');
  if (form) {
    const successMsg = document.getElementById('form-success');

    const validators = {
      name:    { el: document.getElementById('name'),    errEl: document.getElementById('name-error'),    validate: v => v.trim().length >= 2 ? '' : 'Please enter your full name.' },
      email:   { el: document.getElementById('email'),   errEl: document.getElementById('email-error'),   validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.' },
      message: { el: document.getElementById('message'), errEl: document.getElementById('message-error'), validate: v => v.trim().length >= 10 ? '' : 'Message must be at least 10 characters.' },
    };

    // Live validation on blur
    Object.values(validators).forEach(({ el, errEl, validate }) => {
      if (!el || !errEl) return;
      el.addEventListener('blur', () => {
        const msg = validate(el.value);
        errEl.textContent = msg;
        el.classList.toggle('invalid', !!msg);
      });
      el.addEventListener('input', () => {
        if (el.classList.contains('invalid')) {
          const msg = validate(el.value);
          errEl.textContent = msg;
          el.classList.toggle('invalid', !!msg);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      Object.values(validators).forEach(({ el, errEl, validate }) => {
        if (!el || !errEl) return;
        const msg = validate(el.value);
        errEl.textContent = msg;
        el.classList.toggle('invalid', !!msg);
        if (msg) valid = false;
      });

      if (!valid) return;

      // Simulate send (no backend in this demo)
      const submitBtn = form.querySelector('[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';

      setTimeout(() => {
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
        if (successMsg) {
          successMsg.textContent = '✓ Message sent! I\u2019ll be in touch soon.';
          setTimeout(() => { successMsg.textContent = ''; }, 6000);
        }
      }, 1200);
    });
  }

  // ── Footer year ────────────────────────────────────────────────
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // ── Scroll-reveal (simple IntersectionObserver) ────────────────
  const revealEls = document.querySelectorAll('.portfolio-card, .service-card, .about-grid > *');
  if ('IntersectionObserver' in window && revealEls.length) {
    const style = document.createElement('style');
    style.textContent = `
      .reveal { opacity: 0; transform: translateY(24px); transition: opacity .5s ease, transform .5s ease; }
      .reveal.visible { opacity: 1; transform: none; }
    `;
    document.head.appendChild(style);

    revealEls.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    revealEls.forEach(el => observer.observe(el));
  }
}());
