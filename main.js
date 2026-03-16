/* ============================================================
   VORSELF — style.css
   Brand: Zen Dots (headings/brand) + Montserrat (body)
   Palette: Black & White only
   ============================================================ */

/* ─── RESET & BASE ─────────────────────────────────────────────────────── */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --black:    #000000;
  --white:    #ffffff;
  --gray-100: #f5f5f5;
  --gray-200: #e0e0e0;
  --gray-500: #888888;
  --gray-700: #333333;
  --gray-900: #111111;
  --font-brand: 'Zen Dots', sans-serif;
  --font-body:  'Montserrat', sans-serif;
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out:   cubic-bezier(0.65, 0, 0.35, 1);
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
}

body {
  background: var(--black);
  color: var(--white);
  font-family: var(--font-body);
  overflow-x: hidden;
  cursor: none;
}

::selection {
  background: var(--white);
  color: var(--black);
}

/* ─── SCROLLBAR ─────────────────────────────────────────────────────────── */
::-webkit-scrollbar        { width: 2px; }
::-webkit-scrollbar-track  { background: var(--black); }
::-webkit-scrollbar-thumb  { background: var(--gray-700); }

/* ─── CUSTOM CURSOR ─────────────────────────────────────────────────────── */
#cursor-dot {
  position: fixed;
  top: 0; left: 0;
  width: 8px; height: 8px;
  background: var(--white);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  transition:
    transform 0.08s,
    width 0.2s var(--ease-out-expo),
    height 0.2s var(--ease-out-expo),
    background 0.2s;
}

#cursor-ring {
  position: fixed;
  top: 0; left: 0;
  width: 40px; height: 40px;
  border: 1px solid rgba(255,255,255,0.5);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9998;
  transform: translate(-50%, -50%);
  transition:
    transform 0.18s var(--ease-out-expo),
    width 0.3s var(--ease-out-expo),
    height 0.3s var(--ease-out-expo),
    border-color 0.3s,
    opacity 0.3s;
}

body.cursor-hover #cursor-dot  { width: 12px; height: 12px; }
body.cursor-hover #cursor-ring { width: 56px; height: 56px; border-color: rgba(255,255,255,0.8); }

/* ─── NAV ────────────────────────────────────────────────────────────────── */
nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28px 60px;
  transition: padding 0.4s var(--ease-out-expo), background 0.4s;
}

nav.scrolled {
  padding: 18px 60px;
  background: rgba(0,0,0,0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

.nav-logo {
  font-family: var(--font-brand);
  font-size: 1.2rem;
  letter-spacing: 0.05em;
  color: var(--white);
  text-decoration: none;
}
.nav-logo span { color: var(--white); opacity: 0.4; }

.nav-links { display: flex; gap: 40px; list-style: none; }
.nav-links a {
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.55);
  text-decoration: none;
  transition: color 0.2s;
}
.nav-links a:hover { color: var(--white); }

.nav-cta {
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--black);
  background: var(--white);
  padding: 10px 24px;
  text-decoration: none;
  border: 1px solid var(--white);
  transition: background 0.25s, color 0.25s;
}
.nav-cta:hover { background: transparent; color: var(--white); }

.nav-hamburger {
  display: none;
  position: relative;
  width: 26px;
  height: 18px;
  flex-direction: column;
  justify-content: center;
  cursor: pointer;
}
.nav-hamburger span {
  position: absolute;
  left: 0;
  display: block;
  width: 100%;
  height: 1px;
  background: var(--white);
  transition:
    transform 0.3s var(--ease-out-expo),
    opacity 0.3s var(--ease-out-expo);
}
.nav-hamburger span:nth-child(1) {
  top: 0;
}
.nav-hamburger span:nth-child(2) {
  bottom: 0;
}
.nav-hamburger.is-open span:nth-child(1) {
  transform: translateY(9px) rotate(45deg);
}
.nav-hamburger.is-open span:nth-child(2) {
  transform: translateY(-9px) rotate(-45deg);
}

/* ─── LOADING SCREEN ─────────────────────────────────────────────────────── */
#loader {
  position: fixed;
  inset: 0;
  background: var(--black);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.loader-brand {
  font-family: var(--font-brand);
  font-size: 2.5rem;
  letter-spacing: 0.1em;
  color: var(--white);
  overflow: hidden;
}

.loader-brand-text {
  transform: translateY(100%);
  display: block;
}

.loader-progress {
  width: 120px; height: 1px;
  background: rgba(255,255,255,0.1);
  margin-top: 24px;
  overflow: hidden;
}

.loader-progress-fill {
  height: 100%;
  background: var(--white);
  width: 0%;
  transition: width 0.05s;
}

.loader-overlay {
  position: absolute;
  inset: 0;
  background: var(--black);
  transform-origin: top;
}

/* ─── MOBILE MENU ────────────────────────────────────────────────────────── */
.mobile-menu {
  position: fixed;
  inset: 0;
  background: var(--black);
  z-index: 999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transform: translateX(100%);
  transition: transform 0.5s var(--ease-out-expo);
}
.mobile-menu.open { transform: translateX(0); }

.mobile-menu-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 32px;
  text-align: center;
}
.mobile-menu-links a {
  font-family: var(--font-brand);
  font-size: 2rem;
  letter-spacing: 0.05em;
  color: rgba(255,255,255,0.7);
  text-decoration: none;
  transition: color 0.2s;
}
.mobile-menu-links a:hover { color: var(--white); }

.mobile-menu-close {
  position: absolute;
  top: 28px; right: 28px;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--white);
  font-size: 1.5rem;
}

/* Gunakan hamburger sebagai ikon close utama di mobile */
@media (max-width: 800px) {
  .mobile-menu-close {
    display: none;
  }
}

/* ─── HERO ───────────────────────────────────────────────────────────────── */
#hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 0 60px;
  overflow: hidden;
}

.hero-bg-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
  background-size: 80px 80px;
  animation: gridShift 20s linear infinite;
}

@keyframes gridShift {
  0%   { transform: translate(0, 0); }
  100% { transform: translate(80px, 80px); }
}

.hero-noise {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  background-repeat: repeat;
  background-size: 256px;
  pointer-events: none;
}

.hero-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  pointer-events: none;
  animation: orbPulse 8s ease-in-out infinite alternate;
}
.hero-orb-1 {
  width: 500px; height: 500px;
  background: rgba(255,255,255,0.035);
  top: -100px; right: 5%;
}
.hero-orb-2 {
  width: 300px; height: 300px;
  background: rgba(255,255,255,0.025);
  bottom: 10%; left: 10%;
  animation-delay: -4s;
}

@keyframes orbPulse {
  0%   { transform: scale(1) translate(0, 0); opacity: 0.6; }
  100% { transform: scale(1.15) translate(30px, -20px); opacity: 1; }
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 900px;
}

.hero-eyebrow {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 36px;
  opacity: 0;
  transform: translateY(20px);
}
.hero-eyebrow-line {
  width: 40px; height: 1px;
  background: rgba(255,255,255,0.4);
}
.hero-eyebrow-text {
  font-family: var(--font-body);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.45);
}

.hero-brand {
  font-family: var(--font-brand);
  font-size: clamp(5rem, 14vw, 13rem);
  line-height: 0.88;
  letter-spacing: -0.02em;
  color: var(--white);
  overflow: hidden;
  margin-bottom: 8px;
}
.hero-brand-line { display: block; overflow: hidden; }
.hero-brand-word { display: block; transform: translateY(110%); }

.hero-tagline {
  font-family: var(--font-body);
  font-size: clamp(0.95rem, 2vw, 1.25rem);
  font-weight: 300;
  line-height: 1.6;
  color: rgba(255,255,255,0.55);
  max-width: 520px;
  margin: 36px 0 48px;
  opacity: 0;
  transform: translateY(20px);
}
.hero-tagline em {
  color: var(--white);
  font-style: normal;
  font-weight: 500;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 32px;
  flex-wrap: wrap;
  opacity: 0;
  transform: translateY(20px);
}

/* ─── BUTTONS ────────────────────────────────────────────────────────────── */
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font-body);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--black);
  background: var(--white);
  padding: 16px 36px;
  text-decoration: none;
  border: 1px solid var(--white);
  position: relative;
  overflow: hidden;
  transition: color 0.35s;
}
.btn-primary::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--black);
  transform: translateX(-101%);
  transition: transform 0.35s var(--ease-out-expo);
}
.btn-primary:hover::before { transform: translateX(0); }
.btn-primary:hover { color: var(--white); }
.btn-primary span { position: relative; z-index: 1; }
.btn-primary .btn-arrow {
  position: relative;
  z-index: 1;
  transition: transform 0.3s var(--ease-out-expo);
}
.btn-primary:hover .btn-arrow { transform: translateX(6px); }

.btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-body);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.5);
  text-decoration: none;
  transition: color 0.25s;
}
.btn-ghost:hover { color: var(--white); }
.btn-ghost svg { transition: transform 0.25s; }
.btn-ghost:hover svg { transform: translateX(4px); }

.btn-dark {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font-body);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--white);
  background: var(--black);
  padding: 18px 44px;
  text-decoration: none;
  border: 1px solid var(--black);
  position: relative;
  overflow: hidden;
  transition: color 0.35s;
}
.btn-dark::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--white);
  transform: translateX(-101%);
  transition: transform 0.35s var(--ease-out-expo);
}
.btn-dark:hover::before { transform: translateX(0); }
.btn-dark:hover { color: var(--black); }
.btn-dark span { position: relative; z-index: 1; }

.btn-outline-dark {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-body);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(0,0,0,0.55);
  text-decoration: none;
  border: 1px solid rgba(0,0,0,0.2);
  padding: 18px 32px;
  transition: border-color 0.25s, color 0.25s;
}
.btn-outline-dark:hover { border-color: var(--black); color: var(--black); }

/* ─── HERO ASIDE & SCROLL HINT ───────────────────────────────────────────── */
.hero-aside {
  position: absolute;
  right: 60px; bottom: 80px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 24px;
  align-items: flex-end;
  opacity: 0;
}

.hero-stat { text-align: right; }
.hero-stat-num {
  font-family: var(--font-brand);
  font-size: 2rem;
  color: var(--white);
  display: block;
  line-height: 1;
}
.hero-stat-label {
  font-family: var(--font-body);
  font-size: 0.65rem;
  font-weight: 500;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.35);
  margin-top: 4px;
}
.hero-stat-divider {
  width: 1px; height: 40px;
  background: rgba(255,255,255,0.12);
  margin-left: auto;
}

.hero-scroll-hint {
  position: absolute;
  bottom: 40px; left: 60px;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font-body);
  font-size: 0.65rem;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.3);
  opacity: 0;
}

.scroll-line {
  width: 40px; height: 1px;
  background: rgba(255,255,255,0.2);
  position: relative;
  overflow: hidden;
}
.scroll-line::after {
  content: '';
  position: absolute;
  top: 0; left: -100%;
  width: 100%; height: 100%;
  background: rgba(255,255,255,0.7);
  animation: scrollLineAnim 2s ease-in-out infinite;
}

@keyframes scrollLineAnim {
  0%   { left: -100%; }
  100% { left: 100%; }
}

/* ─── MARQUEE ────────────────────────────────────────────────────────────── */
.marquee-strip {
  border-top: 1px solid rgba(255,255,255,0.07);
  border-bottom: 1px solid rgba(255,255,255,0.07);
  padding: 18px 0;
  overflow: hidden;
  background: var(--gray-900);
}

.marquee-track {
  display: flex;
  gap: 60px;
  animation: marqueeScroll 20s linear infinite;
  width: max-content;
}

.marquee-item {
  font-family: var(--font-brand);
  font-size: 0.75rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.2);
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 60px;
}
.marquee-item::after {
  content: '✦';
  font-size: 0.5rem;
  color: rgba(255,255,255,0.15);
}

@keyframes marqueeScroll {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

/* ─── SHARED SECTION UTILITIES ───────────────────────────────────────────── */
section { position: relative; overflow: hidden; }

.section-label {
  font-family: var(--font-body);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.3);
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 60px;
}
.section-label::before {
  content: '';
  display: block;
  width: 30px; height: 1px;
  background: rgba(255,255,255,0.3);
}

/* Scroll-reveal base state */
.reveal {
  opacity: 0;
  transform: translateY(40px);
}

/* ─── ABOUT ──────────────────────────────────────────────────────────────── */
#about {
  padding: 140px 60px;
  background: var(--black);
}

.about-inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
  max-width: 1300px;
  margin: 0 auto;
}

.about-headline {
  font-family: var(--font-brand);
  font-size: clamp(2.5rem, 5vw, 5rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  color: var(--white);
}
.about-headline .highlight {
  position: relative;
  display: inline-block;
}
.about-headline .highlight::after {
  content: '';
  position: absolute;
  left: 0; bottom: 4px; right: 0;
  height: 2px;
  background: var(--white);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.6s var(--ease-out-expo);
}
.about-headline .highlight.active::after { transform: scaleX(1); }

.about-philosophy {
  font-size: 1.1rem;
  font-weight: 300;
  line-height: 1.85;
  color: rgba(255,255,255,0.6);
  margin-bottom: 40px;
}
.about-philosophy strong { color: var(--white); font-weight: 600; }

.about-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.pill {
  font-family: var(--font-body);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.55);
  border: 1px solid rgba(255,255,255,0.12);
  padding: 8px 18px;
  transition: border-color 0.25s, color 0.25s;
}
.pill:hover { border-color: rgba(255,255,255,0.5); color: var(--white); }

.about-counter-row {
  display: flex;
  gap: 50px;
  margin-top: 60px;
  padding-top: 40px;
  border-top: 1px solid rgba(255,255,255,0.07);
}

.counter-value {
  font-family: var(--font-brand);
  font-size: 2.8rem;
  color: var(--white);
  line-height: 1;
}
.counter-label {
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.3);
  margin-top: 6px;
}

/* ─── PORTFOLIO SHOWCASE ─────────────────────────────────────────────────── */
#showcase {
  padding: 140px 0;
  background: var(--gray-900);
}

.showcase-header {
  padding: 0 60px;
  margin-bottom: 80px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 30px;
}

.showcase-title {
  font-family: var(--font-brand);
  font-size: clamp(2rem, 4.5vw, 4.5rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
}

.showcase-sub {
  font-size: 0.85rem;
  font-weight: 400;
  color: rgba(255,255,255,0.4);
  max-width: 280px;
  text-align: right;
  line-height: 1.7;
}

.showcase-grid {
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr;
  gap: 2px;
}

.showcase-card {
  position: relative;
  aspect-ratio: 4/3;
  overflow: hidden;
  cursor: pointer;
  background: var(--black);
}
.showcase-card:first-child { aspect-ratio: 4/4; }
.showcase-card--wide { grid-column: span 3; }

.card-bg {
  position: absolute;
  inset: 0;
  transition: transform 0.7s var(--ease-out-expo);
  display: flex;
  align-items: center;
  justify-content: center;
}
.showcase-card:hover .card-bg { transform: scale(1.05); }

/* Mock UI skins */
.mock-1 { background: #0a0a0a; }
.mock-2 { background: #0d0d0d; }
.mock-3 { background: #080808; }
.mock-4 { background: #111; }

.mock-inner {
  width: 85%; height: 85%;
  border: 1px solid rgba(255,255,255,0.08);
  position: relative;
  overflow: hidden;
}
.mock-nav-bar {
  height: 30px;
  background: rgba(255,255,255,0.04);
  border-bottom: 1px solid rgba(255,255,255,0.05);
  display: flex;
  align-items: center;
  padding: 0 12px;
  gap: 6px;
}
.mock-dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  background: rgba(255,255,255,0.15);
}
.mock-body { padding: 16px; }
.mock-hero-text {
  font-family: var(--font-brand);
  font-size: 1.6rem;
  color: rgba(255,255,255,0.9);
  line-height: 1;
  margin-bottom: 8px;
}
.mock-hero-text.sm { font-size: 1.1rem; }
.mock-sub {
  height: 4px;
  background: rgba(255,255,255,0.12);
  border-radius: 2px;
  margin-bottom: 6px;
}
.mock-sub.w60 { width: 60%; }
.mock-sub.w80 { width: 80%; }
.mock-sub.w40 { width: 40%; }
.mock-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  margin-top: 12px;
}
.mock-card-block {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.06);
  height: 40px;
}
.mock-img-block {
  background: rgba(255,255,255,0.06);
  height: 80px;
  margin-top: 10px;
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.7);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 30px;
  opacity: 0;
  transition: opacity 0.4s;
}
.card-overlay--row {
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
}
.showcase-card:hover .card-overlay { opacity: 1; }

.card-overlay-tag {
  font-family: var(--font-body);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.45);
  margin-bottom: 8px;
}
.card-overlay-title {
  font-family: var(--font-brand);
  font-size: 1.2rem;
  color: var(--white);
  margin-bottom: 16px;
}
.card-overlay-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-body);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--white);
  text-decoration: none;
  border-bottom: 1px solid rgba(255,255,255,0.3);
  padding-bottom: 2px;
}

/* ─── FEATURES ───────────────────────────────────────────────────────────── */
#features {
  padding: 160px 60px;
  background: var(--black);
}

.features-header {
  max-width: 1300px;
  margin: 0 auto 100px;
  display: flex;
  align-items: flex-start;
  gap: 80px;
  flex-wrap: wrap;
}

.features-title-block { flex: 1; min-width: 300px; }
.features-title {
  font-family: var(--font-brand);
  font-size: clamp(2.5rem, 5vw, 5rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
}

.features-intro {
  flex: 1;
  min-width: 280px;
  font-size: 1rem;
  font-weight: 300;
  line-height: 1.8;
  color: rgba(255,255,255,0.5);
  padding-top: 16px;
}

.features-grid {
  max-width: 1300px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2px;
}

.feature-card {
  background: var(--gray-900);
  padding: 48px 40px;
  position: relative;
  overflow: hidden;
  transition: background 0.3s;
}
.feature-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 1px;
  background: rgba(255,255,255,0);
  transition: background 0.3s;
}
.feature-card:hover { background: #161616; }
.feature-card:hover::before { background: rgba(255,255,255,0.15); }

.feature-num {
  font-family: var(--font-brand);
  font-size: 0.65rem;
  letter-spacing: 0.2em;
  color: rgba(255,255,255,0.15);
  margin-bottom: 24px;
}

.feature-icon {
  width: 44px; height: 44px;
  border: 1px solid rgba(255,255,255,0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 28px;
  transition: border-color 0.3s;
}
.feature-card:hover .feature-icon { border-color: rgba(255,255,255,0.4); }
.feature-icon svg {
  width: 20px; height: 20px;
  color: rgba(255,255,255,0.6);
}

.feature-name {
  font-family: var(--font-brand);
  font-size: 1rem;
  letter-spacing: 0.02em;
  color: var(--white);
  margin-bottom: 14px;
}

.feature-desc {
  font-size: 0.85rem;
  font-weight: 300;
  line-height: 1.75;
  color: rgba(255,255,255,0.4);
}

/* ─── PROCESS ────────────────────────────────────────────────────────────── */
#process {
  padding: 160px 60px;
  background: var(--white);
  color: var(--black);
}

.process-inner {
  max-width: 1300px;
  margin: 0 auto;
}

.process-title {
  font-family: var(--font-brand);
  font-size: clamp(2.5rem, 5vw, 5rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  color: var(--black);
  margin-bottom: 100px;
}
.process-title span { color: rgba(0,0,0,0.18); }

.process-section-label { color: rgba(0,0,0,0.3); }
.process-section-label::before { background: rgba(0,0,0,0.3); }

.process-steps {
  display: flex;
  gap: 0;
  position: relative;
}
.process-steps::before {
  content: '';
  position: absolute;
  top: 24px; left: 20px; right: 20px;
  height: 1px;
  background: rgba(0,0,0,0.1);
}

.process-step {
  flex: 1;
  padding: 0 20px;
  padding-top: 60px;
  position: relative;
}

.step-num-dot {
  position: absolute;
  top: 0; left: 20px;
  width: 48px; height: 48px;
  background: var(--black);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-brand);
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  color: var(--white);
}

.step-title {
  font-family: var(--font-brand);
  font-size: 1.1rem;
  letter-spacing: 0.02em;
  color: var(--black);
  margin-bottom: 14px;
}

.step-desc {
  font-size: 0.82rem;
  font-weight: 400;
  line-height: 1.75;
  color: rgba(0,0,0,0.5);
}

/* ─── PRICING ────────────────────────────────────────────────────────────── */
#pricing {
  padding: 160px 60px;
  background: var(--black);
}

.pricing-inner {
  max-width: 1300px;
  margin: 0 auto;
}

.pricing-header { margin-bottom: 80px; }
.pricing-title {
  font-family: var(--font-brand);
  font-size: clamp(2.5rem, 5vw, 5rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  margin-bottom: 20px;
}
.pricing-sub {
  font-size: 0.95rem;
  font-weight: 300;
  color: rgba(255,255,255,0.4);
}

.pricing-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2px;
}

.pricing-card {
  background: var(--gray-900);
  padding: 56px 44px;
  position: relative;
  overflow: hidden;
  transition: transform 0.4s var(--ease-out-expo);
}
.pricing-card.featured {
  background: var(--white);
  color: var(--black);
  transform: translateY(-8px);
}
.pricing-card:not(.featured):hover { transform: translateY(-4px); }

.pricing-card-tag {
  font-family: var(--font-body);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.3);
  margin-bottom: 40px;
}
.pricing-card.featured .pricing-card-tag { color: rgba(0,0,0,0.4); }

.popular-badge {
  display: inline-block;
  font-family: var(--font-body);
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  background: var(--black);
  color: var(--white);
  padding: 4px 10px;
  margin-bottom: 30px;
}

.pricing-price {
  font-family: var(--font-brand);
  font-size: 3.5rem;
  line-height: 1;
  color: var(--white);
  margin-bottom: 8px;
  letter-spacing: -0.02em;
}
.pricing-card.featured .pricing-price { color: var(--black); }
.pricing-price sup {
  font-size: 1.5rem;
  vertical-align: super;
  letter-spacing: 0;
}

.pricing-period {
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  color: rgba(255,255,255,0.3);
  margin-bottom: 40px;
}
.pricing-card.featured .pricing-period { color: rgba(0,0,0,0.4); }

.pricing-divider {
  height: 1px;
  background: rgba(255,255,255,0.08);
  margin-bottom: 36px;
}
.pricing-card.featured .pricing-divider { background: rgba(0,0,0,0.1); }

.pricing-features-list {
  list-style: none;
  margin-bottom: 48px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.pricing-features-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 0.85rem;
  font-weight: 400;
  color: rgba(255,255,255,0.55);
  line-height: 1.5;
}
.pricing-card.featured .pricing-features-list li { color: rgba(0,0,0,0.65); }
.pricing-features-list li::before {
  content: '—';
  color: rgba(255,255,255,0.25);
  flex-shrink: 0;
  font-size: 0.75rem;
}
.pricing-card.featured .pricing-features-list li::before { color: rgba(0,0,0,0.3); }

.pricing-btn {
  display: block;
  width: 100%;
  text-align: center;
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 16px;
  text-decoration: none;
  border: 1px solid rgba(255,255,255,0.2);
  color: var(--white);
  transition: background 0.25s, border-color 0.25s, color 0.25s;
}
.pricing-btn:hover {
  background: var(--white);
  border-color: var(--white);
  color: var(--black);
}
.pricing-card.featured .pricing-btn {
  background: var(--black);
  border-color: var(--black);
  color: var(--white);
}
.pricing-card.featured .pricing-btn:hover {
  background: var(--gray-900);
  border-color: var(--gray-900);
}

/* ─── TESTIMONIALS ───────────────────────────────────────────────────────── */
#testimonials {
  padding: 160px 60px;
  background: var(--gray-900);
}

.testimonials-inner {
  max-width: 1300px;
  margin: 0 auto;
}

.testimonials-header { margin-bottom: 80px; }
.testimonials-title {
  font-family: var(--font-brand);
  font-size: clamp(2.5rem, 5vw, 5rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
}

.testi-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: 2px;
}

.testi-card {
  background: var(--black);
  padding: 48px 40px;
  position: relative;
  transition: background 0.3s;
}
.testi-card:hover { background: #0d0d0d; }

.testi-quote {
  font-family: var(--font-brand);
  font-size: 3rem;
  color: rgba(255,255,255,0.07);
  line-height: 1;
  margin-bottom: 24px;
}

.testi-text {
  font-size: 0.95rem;
  font-weight: 300;
  line-height: 1.85;
  color: rgba(255,255,255,0.6);
  margin-bottom: 36px;
}
.testi-text strong { color: var(--white); font-weight: 500; }

.testi-author {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-top: 28px;
  border-top: 1px solid rgba(255,255,255,0.06);
}

.testi-avatar {
  width: 40px; height: 40px;
  background: rgba(255,255,255,0.08);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-brand);
  font-size: 0.7rem;
  color: rgba(255,255,255,0.5);
  flex-shrink: 0;
}

.testi-name {
  font-family: var(--font-body);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--white);
  display: block;
}
.testi-role {
  font-family: var(--font-body);
  font-size: 0.7rem;
  font-weight: 400;
  color: rgba(255,255,255,0.3);
  margin-top: 2px;
}

.testi-stars {
  display: flex;
  gap: 3px;
  margin-bottom: 20px;
}
.star {
  width: 10px; height: 10px;
  background: rgba(255,255,255,0.5);
  clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
}

/* ─── CTA ────────────────────────────────────────────────────────────────── */
#cta {
  padding: 200px 60px;
  background: var(--white);
  text-align: center;
  position: relative;
  overflow: hidden;
}

.cta-bg-text {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  font-family: var(--font-brand);
  font-size: 28vw;
  color: rgba(0,0,0,0.03);
  white-space: nowrap;
  pointer-events: none;
  user-select: none;
  line-height: 1;
}

.cta-inner { position: relative; z-index: 1; }

.cta-pre {
  font-family: var(--font-body);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: rgba(0,0,0,0.3);
  margin-bottom: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
}
.cta-pre::before,
.cta-pre::after {
  content: '';
  display: block;
  width: 40px; height: 1px;
  background: rgba(0,0,0,0.2);
}

.cta-title {
  font-family: var(--font-brand);
  font-size: clamp(3rem, 8vw, 9rem);
  line-height: 0.95;
  letter-spacing: -0.03em;
  color: var(--black);
  margin-bottom: 32px;
}
.cta-title .outline {
  -webkit-text-stroke: 2px var(--black);
  color: transparent;
}

.cta-desc {
  font-size: 1rem;
  font-weight: 300;
  color: rgba(0,0,0,0.5);
  max-width: 500px;
  margin: 0 auto 56px;
  line-height: 1.75;
}

.cta-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  flex-wrap: wrap;
}

/* ─── FOOTER ─────────────────────────────────────────────────────────────── */
footer {
  background: var(--black);
  border-top: 1px solid rgba(255,255,255,0.06);
  padding: 80px 60px 50px;
}

.footer-inner {
  max-width: 1300px;
  margin: 0 auto;
}

.footer-top {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 60px;
  margin-bottom: 80px;
}

.footer-brand-name {
  font-family: var(--font-brand);
  font-size: 1.6rem;
  letter-spacing: 0.05em;
  color: var(--white);
  margin-bottom: 16px;
  display: block;
  text-decoration: none;
}

.footer-brand-tagline {
  font-size: 0.82rem;
  font-weight: 300;
  line-height: 1.75;
  color: rgba(255,255,255,0.35);
  margin-bottom: 32px;
}

.footer-socials { display: flex; gap: 12px; }
.social-btn {
  width: 38px; height: 38px;
  border: 1px solid rgba(255,255,255,0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255,255,255,0.35);
  text-decoration: none;
  font-size: 0.7rem;
  transition: border-color 0.25s, color 0.25s;
}
.social-btn:hover { border-color: rgba(255,255,255,0.4); color: var(--white); }

.footer-col-title {
  font-family: var(--font-body);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.25);
  margin-bottom: 24px;
}

.footer-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.footer-links a {
  font-family: var(--font-body);
  font-size: 0.85rem;
  font-weight: 400;
  color: rgba(255,255,255,0.4);
  text-decoration: none;
  transition: color 0.2s;
}
.footer-links a:hover { color: var(--white); }

.footer-contact-item {
  font-family: var(--font-body);
  font-size: 0.85rem;
  font-weight: 400;
  color: rgba(255,255,255,0.4);
  display: block;
  margin-bottom: 10px;
  transition: color 0.2s;
  text-decoration: none;
}
.footer-contact-item:hover { color: var(--white); }

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  padding-top: 40px;
  border-top: 1px solid rgba(255,255,255,0.06);
}

.footer-copy {
  font-size: 0.75rem;
  font-weight: 400;
  color: rgba(255,255,255,0.2);
  letter-spacing: 0.05em;
}
.footer-copy-brand {
  font-family: var(--font-brand);
  font-size: 0.7rem;
  color: rgba(255,255,255,0.2);
}

.footer-legal { display: flex; gap: 28px; }
.footer-legal a {
  font-size: 0.7rem;
  font-weight: 400;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.2);
  text-decoration: none;
  transition: color 0.2s;
}
.footer-legal a:hover { color: rgba(255,255,255,0.5); }

/* ─── RESPONSIVE ─────────────────────────────────────────────────────────── */
@media (max-width: 1100px) {
  .showcase-grid { grid-template-columns: 1fr 1fr; }
  .showcase-card:first-child { aspect-ratio: 16/6; }
  .showcase-card--wide { grid-column: span 2; }
  .features-grid { grid-template-columns: repeat(2, 1fr); }
  .pricing-cards { grid-template-columns: 1fr; max-width: 480px; margin: 0 auto; }
  .pricing-card.featured { transform: none; }
  .testi-grid { grid-template-columns: 1fr 1fr; }
  .testi-card:first-child { grid-column: span 2; }
  .footer-top { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 800px) {
  nav { padding: 24px 28px; }
  nav.scrolled { padding: 16px 28px; }
  .nav-links { display: none; }
  .nav-cta { display: none; }
  .nav-hamburger { display: flex; }

  #hero { padding: 0 28px; }
  .hero-aside { right: 28px; bottom: 60px; }
  .hero-scroll-hint { left: 28px; }

  #about { padding: 100px 28px; }
  .about-inner { grid-template-columns: 1fr; gap: 50px; }
  .about-counter-row { gap: 30px; flex-wrap: wrap; }

  .showcase-header { padding: 0 28px; }
  .showcase-grid { grid-template-columns: 1fr; }
  .showcase-card:first-child { aspect-ratio: 4/3; }
  .showcase-card--wide { grid-column: span 1; }

  #features { padding: 100px 28px; }
  .features-grid { grid-template-columns: 1fr; }
  .features-header { gap: 30px; }

  #process { padding: 100px 28px; }
  .process-steps { flex-direction: column; gap: 0; }
  .process-steps::before { display: none; }
  .process-step {
    padding: 0 0 48px 70px;
    border-left: 1px solid rgba(0,0,0,0.1);
  }
  .process-step:last-child { padding-bottom: 0; }
  .step-num-dot { left: -24px; top: 0; }

  #pricing { padding: 100px 28px; }
  #testimonials { padding: 100px 28px; }
  .testi-grid { grid-template-columns: 1fr; }
  .testi-card:first-child { grid-column: span 1; }

  #cta { padding: 120px 28px; }
  .cta-title { font-size: clamp(2.5rem, 10vw, 6rem); }

  footer { padding: 60px 28px 40px; }
  .footer-top { grid-template-columns: 1fr; gap: 40px; }

  .hero-stat-num { font-size: 1.5rem; }
}

@media (max-width: 480px) {
  .hero-aside { display: none; }
  .about-counter-row { gap: 20px; }
  .process-step { padding-left: 56px; }
}
