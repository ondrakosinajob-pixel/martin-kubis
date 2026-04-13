/* ═══════════════════════════════════════════
   MARTIN KUBIŠ – script.js
═══════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── NAV: scroll opacity ─────────────── */
  const nav = document.getElementById('nav');

  function updateNav() {
    if (window.scrollY > 40) {
      nav.classList.add('nav--opaque');
    } else {
      nav.classList.remove('nav--opaque');
    }
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav(); // run on load


  /* ── NAV: mobile burger ──────────────── */
  const burger = document.getElementById('navBurger');
  const navLinks = document.getElementById('navLinks');

  burger.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('nav--open');
    burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('nav--open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close mobile menu on outside click
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('nav--open') &&
        !nav.contains(e.target)) {
      nav.classList.remove('nav--open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });


  /* ── FAQ: accordion ──────────────────── */
  document.querySelectorAll('.faq__item').forEach(function (item) {
    const btn = item.querySelector('.faq__q');
    const answer = item.querySelector('.faq__a');

    btn.addEventListener('click', function () {
      const isOpen = item.classList.contains('is-open');

      // Close all others in the same group
      const group = item.closest('.faq__group');
      if (group) {
        group.querySelectorAll('.faq__item.is-open').forEach(function (openItem) {
          if (openItem !== item) {
            openItem.classList.remove('is-open');
            openItem.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
            const a = openItem.querySelector('.faq__a');
            slideUp(a);
          }
        });
      }

      if (isOpen) {
        item.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        slideUp(answer);
      } else {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        slideDown(answer);
      }
    });
  });

  function slideDown(el) {
    el.removeAttribute('hidden');
    el.style.overflow = 'hidden';
    el.style.height = '0';
    el.style.opacity = '0';

    requestAnimationFrame(function () {
      const h = el.scrollHeight;
      el.style.transition = 'height 250ms ease, opacity 250ms ease';
      el.style.height = h + 'px';
      el.style.opacity = '1';

      el.addEventListener('transitionend', function onEnd() {
        el.style.height = '';
        el.style.overflow = '';
        el.style.transition = '';
        el.removeEventListener('transitionend', onEnd);
      });
    });
  }

  function slideUp(el) {
    el.style.overflow = 'hidden';
    el.style.height = el.scrollHeight + 'px';
    el.style.opacity = '1';

    requestAnimationFrame(function () {
      el.style.transition = 'height 220ms ease, opacity 220ms ease';
      el.style.height = '0';
      el.style.opacity = '0';

      el.addEventListener('transitionend', function onEnd() {
        el.setAttribute('hidden', '');
        el.style.height = '';
        el.style.overflow = '';
        el.style.transition = '';
        el.removeEventListener('transitionend', onEnd);
      });
    });
  }


  /* ── INTERSECTION OBSERVER: animations ── */
  const animEls = document.querySelectorAll('.anim');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    animEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all immediately
    animEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }


  /* ── SMOOTH SCROLL: nav links ─────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '#hero') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navH = nav ? nav.offsetHeight : 64;
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });


  /* ── SERVICE CARDS: click to contact ──── */
  document.querySelectorAll('.service-card').forEach(function (card) {
    card.addEventListener('click', function () {
      const kontakt = document.getElementById('kontakt');
      if (kontakt) {
        const navH = nav ? nav.offsetHeight : 64;
        const top = kontakt.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });


  /* ── REVIEW CARDS: external links ────── */
  document.querySelectorAll('.review-card').forEach(function (card, index) {
    let url = '';
    // Find which platform this review belongs to
    const reviewText = card.querySelector('.review-card__text').textContent;
    const source = card.querySelector('.review-card__source').textContent.trim();

    if (source === 'Seznam Firmy') {
      url = 'https://www.firmy.cz/detail/13277685-martin-kubis-dolni-benesov.html#hodnoceni';
    } else if (source === 'Google') {
      url = 'https://share.google/q5cLf1raKrNA517lh';
    }

    if (url) {
      card.style.cursor = 'pointer';
      card.addEventListener('click', function () {
        window.open(url, '_blank', 'noopener,noreferrer');
      });
    }
  });

})();
