/**
 * VORSELF — main.js
 * Animations powered by GSAP + ScrollTrigger
 * Requires: gsap.min.js, ScrollTrigger.min.js (loaded in <head>)
 */

(function () {
  'use strict';

  /* ── 1. GSAP SETUP ─────────────────────────────────────────────────────── */
  gsap.registerPlugin(ScrollTrigger);

  /* ═══════════════════════════════════════════════════════════════════════
     2. LOADING SCREEN
     Brand name animates in → progress bar fills → loader slides off page
  ═══════════════════════════════════════════════════════════════════════ */
  const loaderEl       = document.getElementById('loader');
  const loaderFill     = document.getElementById('loader-fill');
  const loaderBrandTxt = document.querySelector('.loader-brand-text');

  // Animate brand text upward into view
  gsap.to(loaderBrandTxt, {
    y: '0%',
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.2,
  });

  // Fake progress bar counter
  let progress = 0;
  const progressInterval = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(progressInterval);
    }
    if (loaderFill) loaderFill.style.width = progress + '%';
  }, 80);

  // Once page fully loads → dismiss loader → boot hero animation
  window.addEventListener('load', () => {
    clearInterval(progressInterval);
    if (loaderFill) loaderFill.style.width = '100%';

    setTimeout(() => {
      gsap.to(loaderEl, {
        yPercent: -100,
        duration: 1.1,
        ease: 'power4.inOut',
        onComplete: () => {
          if (loaderEl) loaderEl.style.display = 'none';
          initHeroAnimation();
        },
      });
    }, 600);
  });

  /* ═══════════════════════════════════════════════════════════════════════
     3. HERO ENTRANCE ANIMATION
     Brand words clip-reveal → eyebrow → tagline → CTA → aside stats
  ═══════════════════════════════════════════════════════════════════════ */
  function initHeroAnimation() {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl
      // Brand words slide up from hidden overflow
      .to('.hero-brand-word', {
        y: '0%',
        duration: 1.1,
        stagger: 0.12,
      })
      // Eyebrow tag fades + rises
      .to('.hero-eyebrow', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
      // Tagline fades + rises
      .to('.hero-tagline',  { opacity: 1, y: 0, duration: 0.7 }, '-=0.5')
      // CTA buttons
      .to('.hero-actions',  { opacity: 1, y: 0, duration: 0.7 }, '-=0.4')
      // Stats sidebar
      .to('.hero-aside',    { opacity: 1,        duration: 0.7 }, '-=0.4')
      // Scroll hint
      .to('.hero-scroll-hint', { opacity: 1,     duration: 0.6 }, '-=0.3');
  }

  /* ═══════════════════════════════════════════════════════════════════════
     4. SCROLL REVEAL
     Any element with class .reveal fades + rises as it enters viewport
  ═══════════════════════════════════════════════════════════════════════ */
  gsap.utils.toArray('.reveal').forEach((el) => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: 'power3.out',
      delay: parseFloat(el.dataset.delay) || 0,
    });
  });

  /* ═══════════════════════════════════════════════════════════════════════
     5. ABOUT — UNDERLINE HIGHLIGHT
     Animates the underline on the word "brilliance." via CSS class toggle
  ═══════════════════════════════════════════════════════════════════════ */
  ScrollTrigger.create({
    trigger: '#about',
    start: 'top 60%',
    onEnter: () => {
      const word = document.getElementById('highlight-word');
      if (word) word.classList.add('active');
    },
  });

  /* ═══════════════════════════════════════════════════════════════════════
     6. COUNTER ANIMATION
     Numbers count up from 0 to their data-target value on scroll entry
  ═══════════════════════════════════════════════════════════════════════ */
  document.querySelectorAll('.counter-value').forEach((el) => {
    const target = parseInt(el.dataset.target, 10);

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: function () {
            const current = Math.round(this.targets()[0].val);
            el.textContent = current + (target === 100 ? '%' : '+');
          },
        });
      },
    });
  });

  /* ═══════════════════════════════════════════════════════════════════════
     7. HERO PARALLAX
     Orbs drift at different speeds as the hero scrolls out
  ═══════════════════════════════════════════════════════════════════════ */
  gsap.to('.hero-orb-1', {
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
    },
    y: -150,
    x: 60,
  });

  gsap.to('.hero-orb-2', {
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 2,
    },
    y: -100,
    x: -40,
  });

  /* ═══════════════════════════════════════════════════════════════════════
     8. STICKY NAV — scroll class toggle
  ═══════════════════════════════════════════════════════════════════════ */
  const mainNav = document.getElementById('main-nav');

  window.addEventListener('scroll', () => {
    if (mainNav) {
      mainNav.classList.toggle('scrolled', window.scrollY > 60);
    }
  }, { passive: true });

  /* ═══════════════════════════════════════════════════════════════════════
     9. CUSTOM CURSOR
     Dot snaps to mouse position instantly.
     Ring follows with lerp lag (friction = 0.12).
     Both scale up on hoverable elements.
  ═══════════════════════════════════════════════════════════════════════ */
  const cursorDot  = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Dot follows instantly
    if (cursorDot) {
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top  = mouseY + 'px';
    }
  });

  // Ring lerp loop (GPU-friendly transform via left/top because ring uses translate(-50%,-50%))
  (function lerpCursor() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;

    if (cursorRing) {
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top  = ringY + 'px';
    }

    requestAnimationFrame(lerpCursor);
  })();

  // Hover state — enlarge ring & dot
  const hoverTargets = document.querySelectorAll(
    'a, button, .showcase-card, .feature-card, .pricing-card, .testi-card, .pill'
  );
  hoverTargets.forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  // Hide/show cursor when mouse leaves/enters viewport
  document.addEventListener('mouseleave', () => {
    if (cursorDot)  cursorDot.style.opacity  = '0';
    if (cursorRing) cursorRing.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    if (cursorDot)  cursorDot.style.opacity  = '1';
    if (cursorRing) cursorRing.style.opacity = '1';
  });

  /* ═══════════════════════════════════════════════════════════════════════
     10. MOBILE MENU
  ═══════════════════════════════════════════════════════════════════════ */
  const hamburgerBtn  = document.getElementById('hamburger');
  const mobileMenuEl  = document.getElementById('mobile-menu');
  const mobileCloseBtn = document.getElementById('mobile-close');

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      mobileMenuEl?.classList.add('open');
    });
  }

  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener('click', () => {
      mobileMenuEl?.classList.remove('open');
    });
  }

  // Global helper called by inline onclick on nav links
  window.closeMobileMenu = function () {
    mobileMenuEl?.classList.remove('open');
  };

  /* ═══════════════════════════════════════════════════════════════════════
     11. PRICING CARDS — subtle scrub float
     Cards translate upward at different rates while the section scrolls in
  ═══════════════════════════════════════════════════════════════════════ */
  document.querySelectorAll('.pricing-card').forEach((card, i) => {
    gsap.to(card, {
      scrollTrigger: {
        trigger: '#pricing',
        start: 'top 70%',
        end: 'bottom bottom',
        scrub: 1,
      },
      y: i === 1 ? -20 : -8,
    });
  });

  /* ═══════════════════════════════════════════════════════════════════════
     12. SHOWCASE CARDS — staggered entrance
  ═══════════════════════════════════════════════════════════════════════ */
  gsap.utils.toArray('.showcase-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 90%',
      },
      opacity: 0,
      y: 60,
      duration: 0.9,
      ease: 'power3.out',
      delay: i * 0.08,
    });
  });

})();
