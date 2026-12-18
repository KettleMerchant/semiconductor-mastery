import { LESSONS } from '../lessons/manifest.js';

export const STORAGE_COMPLETED = 'semi_mastery_completed_v1';
export const STORAGE_QUIZ = 'semi_mastery_quiz_v1';
export const STORAGE_THEME_MODE = 'semi_mastery_theme_mode_v2';

const systemMedia = window.matchMedia('(prefers-color-scheme: light)');

export function getCompletedSet() {
  try {
    return new Set(JSON.parse(localStorage.getItem(STORAGE_COMPLETED) || '[]'));
  } catch {
    return new Set();
  }
}

export function saveCompletedSet(set) {
  localStorage.setItem(STORAGE_COMPLETED, JSON.stringify([...set]));
  updateHeaderProgress();
}

export function getQuizScores() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_QUIZ) || '{}');
  } catch {
    return {};
  }
}

export function recordQuizAnswer(slug, qIndex, isCorrect, totalQuestions) {
  const scores = getQuizScores();
  if (!scores[slug]) scores[slug] = { answers: {}, total: totalQuestions };
  scores[slug].answers[qIndex] = isCorrect;
  scores[slug].total = totalQuestions;
  localStorage.setItem(STORAGE_QUIZ, JSON.stringify(scores));
}

export function getThemeMode() {
  return localStorage.getItem(STORAGE_THEME_MODE) || 'dark';
}

export function resolveTheme(mode) {
  if (mode === 'auto') return systemMedia.matches ? 'light' : 'dark';
  return mode;
}

export function applyThemeMode(mode) {
  localStorage.setItem(STORAGE_THEME_MODE, mode);
  const resolved = resolveTheme(mode);
  document.documentElement.setAttribute('data-theme', resolved);

  document.querySelectorAll('.theme-chip').forEach(chip => {
    const active = chip.dataset.mode === mode;
    chip.classList.toggle('active', active);
    chip.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: resolved, mode } }));
}

export function updateHeaderProgress() {
  const done = getCompletedSet().size;
  const el = document.getElementById('navProgressCount');
  if (el) el.textContent = `${done} / ${LESSONS.length}`;
}

export function typesetMath(el) {
  if (!el) return;
  const run = () => {
    if (window.renderMathInElement) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  };
  if (window.renderMathInElement) run();
  else window.addEventListener('load', run, { once: true });
}

export function mountSiteChrome(activePage) {
  const headerMount = document.getElementById('siteHeader');
  const footerMount = document.getElementById('siteFooter');

  const navItems = [
    { id: 'home', label: 'Home', href: './index.html' },
    { id: 'curriculum', label: 'Curriculum', href: './curriculum.html' },
    { id: 'lab', label: 'Physics Lab', href: './lab.html' },
    { id: 'library', label: 'Library', href: './library.html' },
    { id: 'glossary', label: 'Glossary', href: './glossary.html' }
  ];

  if (headerMount) {
    headerMount.innerHTML = `
      <header class="site-navbar">
        <div class="nav-inner">
          <a href="./index.html" class="nav-brand">
            <span class="element-tile" aria-hidden="true">
              <span class="el-num">14</span>
              <span class="el-sym">Si</span>
            </span>
            <span class="brand-text">
              <span class="brand-title">Silicon From Zero</span>
              <span class="brand-sub">Semiconductor Engineering Academy</span>
            </span>
          </a>

          <nav class="nav-links" aria-label="Main website navigation">
            ${navItems.map(item => `
              <a href="${item.href}" class="nav-link ${activePage === item.id ? 'active' : ''}" ${activePage === item.id ? 'aria-current="page"' : ''}>
                ${item.label}
              </a>
            `).join('')}
          </nav>

          <div class="nav-actions">
            <a href="./curriculum.html" class="nav-progress-pill mono" title="Your 24-Day Mastery Progress">
              <span class="nav-dot"></span>
              <span id="navProgressCount">0 / 24</span>
            </a>

            <div class="theme-bar-compact" role="group" aria-label="Color theme">
              <button class="theme-chip" data-mode="dark" title="Dark theme">☾</button>
              <button class="theme-chip" data-mode="auto" title="Match system theme">Auto</button>
              <button class="theme-chip" data-mode="light" title="Light theme">☀</button>
            </div>

            <button id="mobileMenuBtn" class="icon-btn mobile-only" aria-label="Toggle navigation menu">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
        </div>

        <div id="mobileNavDrawer" class="mobile-drawer">
          <nav class="mobile-drawer-links" aria-label="Mobile navigation">
            ${navItems.map(item => `
              <a href="${item.href}" class="mobile-nav-link ${activePage === item.id ? 'active' : ''}">${item.label}</a>
            `).join('')}
          </nav>
        </div>
      </header>
    `;
  }

  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="footer-inner">
          <div class="footer-brand-col">
            <div class="footer-logo-row">
              <span class="element-tile small" aria-hidden="true">
                <span class="el-num">14</span>
                <span class="el-sym">Si</span>
              </span>
              <strong>Silicon From Zero</strong>
            </div>
            <p class="footer-desc">A 24-day interactive semiconductor engineering platform—from energy bands and PN junctions to 2 nm GAA nanosheets, CMOS VLSI, and EUV lithography.</p>
          </div>

          <div class="footer-links-col">
            <h4>Platform</h4>
            <a href="./index.html">Home &amp; Dashboard</a>
            <a href="./curriculum.html">24-Day Curriculum</a>
            <a href="./lab.html">Interactive Physics Lab</a>
            <a href="./library.html">Videos &amp; Courses</a>
            <a href="./glossary.html">Glossary &amp; Constants</a>
          </div>

          <div class="footer-links-col">
            <h4>Schedule &amp; Source</h4>
            <a href="./lesson.html?day=day-01">Start Day 1 Module</a>
            <a href="https://github.com/KettleMerchant/semiconductor-mastery" target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>
            <span class="footer-note">New interactive module published daily at 9:00 AM (Dec 18 – Jan 10).</span>
          </div>
        </div>
      </footer>
    `;
  }

  applyThemeMode(getThemeMode());
  updateHeaderProgress();

  document.querySelectorAll('.theme-chip').forEach(chip => {
    chip.addEventListener('click', () => applyThemeMode(chip.dataset.mode));
  });

  systemMedia.addEventListener('change', () => {
    if (getThemeMode() === 'auto') applyThemeMode('auto');
  });

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
    });
  }
}
