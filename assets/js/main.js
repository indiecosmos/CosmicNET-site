// CosmicNET — small progressive-enhancement script
// No frameworks, no build step. Safe to edit directly.

document.addEventListener('DOMContentLoaded', () => {
  /* ---- Mobile nav toggle ---- */
  const nav = document.getElementById('siteNav');
  const navToggle = document.getElementById('navToggle');
  if (nav && navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    // Close mobile menu after tapping a link
    nav.querySelectorAll('.nav-links a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---- Map filter chip toggles (visual only — wire to real data later) ---- */
  document.querySelectorAll('.map-filter').forEach((filter) => {
    filter.addEventListener('click', () => {
      const input = filter.querySelector('input');
      // allow the native checkbox click to register first
      requestAnimationFrame(() => {
        filter.classList.toggle('-active', input.checked);
      });
    });
  });

  /* ---- Platform tabs (Downloads section) ---- */
  document.querySelectorAll('.platform-tabs').forEach((group) => {
    group.querySelectorAll('.ptab').forEach((tab) => {
      tab.addEventListener('click', () => {
        group.querySelectorAll('.ptab').forEach((t) => t.classList.remove('-active'));
        tab.classList.add('-active');
      });
    });
  });

  /* ---- Footer year ---- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
