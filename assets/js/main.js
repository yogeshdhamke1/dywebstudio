(function () {
  "use strict";

  const $doc = $(document);

  function setYear() {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function enableSmoothScroll() {
    // Bootstrap already supports smooth scroll via data-bs-smooth-scroll,
    // but we add a lightweight fallback for browsers and handle offset.
    $doc.on("click", 'a[href^="#"]', function (e) {
      const href = $(this).attr("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const nav = document.getElementById("siteNav");
      const offset = nav ? nav.getBoundingClientRect().height + 8 : 0;
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);

      window.scrollTo({ top, behavior: "smooth" });

      // Close mobile nav on click
      const navLinks = document.getElementById("navLinks");
      if (navLinks && navLinks.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navLinks);
        bsCollapse.hide();
      }
    });
  }

  function enableRevealOnScroll() {
    const els = Array.from(document.querySelectorAll(".reveal"));
    if (!els.length) return;

    // If user prefers reduced motion, instantly show.
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { root: null, threshold: 0.12 }
    );

    els.forEach((el) => io.observe(el));
  }

  function enableFormUX() {
    const form = document.getElementById("leadForm");
    const status = document.getElementById("formStatus");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        if (status) status.textContent = "Please fix the highlighted fields.";
        return;
      }

      // Demo behavior: in production, submit to your backend or service.
      // We keep it privacy-friendly and simple.
      form.classList.add("was-validated");
      if (status) status.textContent = "Thanks! We received your inquiry. We’ll reply within 24–48 hours.";
      form.reset();

      // keep validation state consistent after reset
      setTimeout(() => form.classList.remove("was-validated"), 50);
    });
  }

  setYear();
  enableSmoothScroll();
  enableRevealOnScroll();
  enableFormUX();
})();

