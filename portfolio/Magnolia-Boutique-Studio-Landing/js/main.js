/**
 * Magnolia Boutique Studio — Main JavaScript
 * ============================================
 * Handles:
 *  1. Sticky navbar state
 *  2. Active nav link highlighting
 *  3. Scroll reveal (IntersectionObserver)
 *  4. Back-to-top button
 *  5. Portfolio filter (work.html)
 *  6. Portfolio modal (work.html)
 *  7. Contact form validation (contact.html)
 *  8. Mobile nav collapse on link click
 */

'use strict';

/* ─────────────────────────────────────────────
   Reduced-motion preference
───────────────────────────────────────────── */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ─────────────────────────────────────────────
   1. STICKY NAVBAR
───────────────────────────────────────────── */
(function initStickyNav() {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;

  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();

/* ─────────────────────────────────────────────
   2. ACTIVE NAV LINK
───────────────────────────────────────────── */
(function setActiveNav() {
  const path = window.location.pathname;
  const page = path.split('/').pop() || 'index.html';

  document.querySelectorAll('.site-nav .nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    const isHome = (page === '' || page === 'index.html') && (href === 'index.html' || href === './');
    const isMatch = href !== '' && page !== '' && page !== 'index.html' && href === page;

    if (isHome || isMatch) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
})();

/* ─────────────────────────────────────────────
   3. SCROLL REVEAL
───────────────────────────────────────────── */
(function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!targets.length) return;

  if (prefersReducedMotion) {
    targets.forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  targets.forEach(el => observer.observe(el));
})();

/* ─────────────────────────────────────────────
   4. BACK TO TOP
───────────────────────────────────────────── */
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 450);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  });
})();

/* ─────────────────────────────────────────────
   5. PORTFOLIO FILTER (work.html)
───────────────────────────────────────────── */
(function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.portfolio-item');
  if (!filterBtns.length || !items.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update button states
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const filter = btn.dataset.filter;

      items.forEach(item => {
        const cat = item.dataset.category || '';
        const visible = filter === 'all' || cat === filter;

        if (visible) {
          item.style.display = 'block';
          if (!prefersReducedMotion) {
            item.style.opacity = '0';
            requestAnimationFrame(() => {
              item.style.transition = 'opacity 0.4s ease';
              item.style.opacity = '1';
            });
          }
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
})();

/* ─────────────────────────────────────────────
   6. PORTFOLIO MODAL (work.html)
───────────────────────────────────────────── */
(function initPortfolioModal() {
  const items = document.querySelectorAll('.portfolio-item[data-bs-toggle="modal"]');
  const modalEl = document.getElementById('portfolioModal');
  if (!items.length || !modalEl) return;

  const modalTitle  = document.getElementById('modalTitle');
  const modalCat    = document.getElementById('modalCat');
  const modalImg    = document.getElementById('modalImg');
  const modalDesc   = document.getElementById('modalDesc');
  const modalTags   = document.getElementById('modalTags');
  const modalYear   = document.getElementById('modalYear');

  items.forEach(item => {
    item.addEventListener('click', () => {
      if (modalTitle)  modalTitle.textContent  = item.dataset.title    || '';
      if (modalCat)    modalCat.textContent     = item.dataset.category || '';
      if (modalYear)   modalYear.textContent    = item.dataset.year     || '';
      if (modalImg) {
        const imgSrc = item.querySelector('img')?.src || '';
        modalImg.src = imgSrc;
        modalImg.alt = item.dataset.title || 'Project image';
      }
      if (modalDesc)   modalDesc.textContent    = item.dataset.description || '';
      if (modalTags && item.dataset.tags) {
        modalTags.innerHTML = item.dataset.tags
          .split(',')
          .map(t => `<span class="tag-pill">${t.trim()}</span>`)
          .join('');
      }
    });

    // Keyboard accessibility
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
      }
    });
  });
})();

/* ─────────────────────────────────────────────
   7. CONTACT FORM VALIDATION (contact.html)
───────────────────────────────────────────── */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const formWrap   = document.getElementById('formWrap');
  const successWrap = document.getElementById('formSuccess');
  const submitBtn  = form.querySelector('[type="submit"]');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateField(field) {
    const val = field.value.trim();
    let valid = true;
    let msg = 'This field is required.';

    if (field.required && val === '') {
      valid = false;
    } else if (field.type === 'email' && val !== '') {
      if (!emailRegex.test(val)) {
        valid = false;
        msg = 'Please enter a valid email address.';
      }
    } else if (field.tagName === 'SELECT' && field.required && val === '') {
      valid = false;
    }

    field.classList.toggle('is-invalid', !valid);

    const errEl = form.querySelector(`[data-error-for="${field.id}"]`);
    if (errEl) {
      errEl.textContent = msg;
      errEl.style.display = valid ? 'none' : 'block';
    }

    return valid;
  }

  // Live validation
  form.querySelectorAll('.form-control-magnolia').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('is-invalid')) validateField(field);
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    let allValid = true;
    form.querySelectorAll('.form-control-magnolia').forEach(field => {
      if (!validateField(field)) allValid = false;
    });

    if (!allValid) return;

    // Simulate async submission
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
    }

    setTimeout(() => {
      if (formWrap)    formWrap.style.display    = 'none';
      if (successWrap) {
        successWrap.style.display = 'block';
        successWrap.setAttribute('tabindex', '-1');
        successWrap.focus();
      }
    }, 1400);
  });
})();

/* ─────────────────────────────────────────────
   8. MOBILE NAV — COLLAPSE ON LINK CLICK
───────────────────────────────────────────── */
(function initMobileNavCollapse() {
  const collapse = document.querySelector('.navbar-collapse');
  if (!collapse) return;

  document.querySelectorAll('.site-nav .nav-link, .nav-cta').forEach(link => {
    link.addEventListener('click', () => {
      if (collapse.classList.contains('show')) {
        const toggler = document.querySelector('.navbar-toggler');
        if (toggler) toggler.click();
      }
    });
  });
})();
