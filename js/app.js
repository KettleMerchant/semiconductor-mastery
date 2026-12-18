import { PHASES, LESSONS } from '../lessons/manifest.js';

const STORAGE_COMPLETED = 'semi_mastery_completed_v1';
const STORAGE_THEME_MODE = 'semi_mastery_theme_mode_v2'; // 'dark' | 'auto' | 'light'

let completedSlugs = new Set(JSON.parse(localStorage.getItem(STORAGE_COMPLETED) || '[]'));
let themeMode = localStorage.getItem(STORAGE_THEME_MODE) || 'dark';
let currentCleanup = null;
let currentSlug = null;

const navEl = document.getElementById('curriculumNav');
const containerEl = document.getElementById('lessonContainer');
const progressTextEl = document.getElementById('progressText');
const progressFillEl = document.getElementById('progressFill');
const sidebarEl = document.getElementById('sidebar');
const backdropEl = document.getElementById('sidebarBackdrop');
const themeChips = document.querySelectorAll('.theme-chip');
const themeCycleMobile = document.getElementById('themeCycleMobile');
const systemMedia = window.matchMedia('(prefers-color-scheme: light)');

function saveCompleted() {
  localStorage.setItem(STORAGE_COMPLETED, JSON.stringify([...completedSlugs]));
  updateProgressUI();
  renderSidebar();
}

function updateProgressUI() {
  const count = completedSlugs.size;
  const pct = Math.round((count / LESSONS.length) * 100);
  progressTextEl.textContent = `${count} / ${LESSONS.length}`;
  progressFillEl.style.width = `${pct}%`;
}

function resolveTheme(mode) {
  if (mode === 'auto') {
    return systemMedia.matches ? 'light' : 'dark';
  }
  return mode;
}

function applyThemeMode(mode) {
  themeMode = mode;
  localStorage.setItem(STORAGE_THEME_MODE, mode);
  const resolved = resolveTheme(mode);
  document.documentElement.setAttribute('data-theme', resolved);

  themeChips.forEach(chip => {
    const active = chip.dataset.mode === mode;
    chip.classList.toggle('active', active);
    chip.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  if (themeCycleMobile) {
    themeCycleMobile.textContent = mode === 'dark' ? '☾' : mode === 'light' ? '☀' : '◐';
    themeCycleMobile.title = `Theme: ${mode.toUpperCase()}`;
  }

  window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: resolved, mode } }));
}

systemMedia.addEventListener('change', () => {
  if (themeMode === 'auto') applyThemeMode('auto');
});

function closeMobileSidebar() {
  sidebarEl.classList.remove('open');
  backdropEl.classList.remove('open');
}

function renderSidebar() {
  navEl.innerHTML = '';
  PHASES.forEach(phase => {
    const group = document.createElement('div');
    group.className = 'phase-group';

    const label = document.createElement('div');
    label.className = 'phase-label';
    label.textContent = phase.title;
    group.appendChild(label);

    LESSONS.filter(l => l.phase === phase.id).forEach(lesson => {
      const isDone = completedSlugs.has(lesson.slug);
      const isActive = lesson.slug === currentSlug;
      const btn = document.createElement('button');
      btn.className = `lesson-item${isActive ? ' active' : ''}${isDone ? ' completed' : ''}${!lesson.published ? ' locked' : ''}`;
      if (isActive) btn.setAttribute('aria-current', 'page');

      const pill = document.createElement('span');
      pill.className = 'status-pill';
      pill.textContent = isDone ? '✓' : lesson.published ? lesson.day : '·';

      const body = document.createElement('span');
      body.className = 'lesson-item-body';
      body.innerHTML = `
        <span class="lesson-item-title">${lesson.title}</span>
        <span class="lesson-item-date">Day ${lesson.day} · ${lesson.date}${!lesson.published ? ' · 9:00 AM' : ''}</span>
      `;

      btn.appendChild(pill);
      btn.appendChild(body);

      btn.addEventListener('click', () => {
        if (!lesson.published) {
          renderUpcomingPreview(lesson);
          closeMobileSidebar();
          return;
        }
        window.location.hash = lesson.slug;
        closeMobileSidebar();
      });

      group.appendChild(btn);
    });

    navEl.appendChild(group);
  });
}

function renderUpcomingPreview(lesson) {
  if (typeof currentCleanup === 'function') {
    currentCleanup();
    currentCleanup = null;
  }
  currentSlug = lesson.slug;
  renderSidebar();
  containerEl.innerHTML = `
    <div class="lesson-badge-row">
      <span class="badge badge-muted">Day ${lesson.day} · ${lesson.date}</span>
      <span class="badge badge-muted">Unlocks 9:00 AM</span>
    </div>
    <h1 class="lesson-title">${lesson.title}</h1>
    <p class="lesson-subtitle">This interactive module unlocks automatically on <strong>${lesson.date} at 9:00 AM</strong>—or message in chat anytime to unlock it early.</p>
    <div class="section-card">
      <h2>Scheduled Daily Delivery</h2>
      <p>Each morning through January 10, your tutor publishes a fresh interactive simulator, engineering breakdown, curated videos/courses, and self-check quiz directly to this page.</p>
    </div>
  `;
}

function renderResources(resources, container) {
  const grid = document.createElement('div');
  grid.className = 'resource-grid';

  resources.forEach(r => {
    const a = document.createElement('a');
    a.className = 'resource-card';
    a.href = r.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';

    const isVideo = r.type === 'video';
    a.innerHTML = `
      <div>
        <div class="res-top">
          <span class="res-tag ${isVideo ? 'video' : 'course'}">${isVideo ? '▶ YouTube' : '🎓 Course'}</span>
          <span class="res-meta">${r.meta || ''}</span>
        </div>
        <h3 class="res-title">${r.title} ↗</h3>
        <p class="res-source">${r.source}</p>
        <p class="res-why">${r.why}</p>
      </div>
    `;
    grid.appendChild(a);
  });

  container.appendChild(grid);
}

function renderQuiz(quizItems, container) {
  quizItems.forEach((q, idx) => {
    const box = document.createElement('div');
    box.className = 'quiz-question';

    const title = document.createElement('p');
    title.className = 'quiz-q-text';
    title.innerHTML = `${idx + 1}. ${q.question}`;
    box.appendChild(title);

    const optsWrap = document.createElement('div');
    optsWrap.className = 'quiz-options';

    const fb = document.createElement('div');
    fb.className = 'quiz-feedback';

    q.options.forEach((optText, optIdx) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.innerHTML = optText;
      btn.addEventListener('click', () => {
        optsWrap.querySelectorAll('.quiz-opt').forEach(b => {
          b.classList.remove('correct', 'wrong');
        });
        const isCorrect = optIdx === q.correctIndex;
        btn.classList.add(isCorrect ? 'correct' : 'wrong');
        fb.className = `quiz-feedback show ${isCorrect ? 'ok' : 'nope'}`;
        fb.innerHTML = isCorrect
          ? `<strong>Spot on!</strong> ${q.explanation}`
          : `<strong>Not quite:</strong> ${q.hint || q.explanation}`;
        typesetMath(fb);
      });
      optsWrap.appendChild(btn);
    });

    box.appendChild(optsWrap);
    box.appendChild(fb);
    container.appendChild(box);
  });
}

function typesetMath(el) {
  if (window.renderMathInElement) {
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  }
}

async function loadLessonBySlug(slug) {
  const publishedLessons = LESSONS.filter(l => l.published);
  const fallback = publishedLessons[publishedLessons.length - 1] || LESSONS[0];
  const lesson = LESSONS.find(l => l.slug === slug && l.published) || fallback;

  if (typeof currentCleanup === 'function') {
    currentCleanup();
    currentCleanup = null;
  }

  currentSlug = lesson.slug;
  renderSidebar();
  containerEl.innerHTML = `<div class="loading-state">Loading Day ${lesson.day}…</div>`;

  try {
    const mod = await import(`../lessons/${lesson.moduleFile}`);
    const data = mod.default;
    const isDone = completedSlugs.has(lesson.slug);

    containerEl.innerHTML = `
      <div class="lesson-badge-row">
        <span class="badge badge-accent">Day ${lesson.day} of 24 · ${lesson.date}</span>
        <span class="badge badge-muted">${data.readTime || '15 min interactive'}</span>
        ${isDone ? '<span class="badge badge-done">✓ Mastered</span>' : ''}
      </div>
      <h1 class="lesson-title">${lesson.title}</h1>
      <p class="lesson-subtitle">${data.subtitle}</p>
      <div id="lessonBody"></div>
      ${Array.isArray(data.resources) && data.resources.length ? `
      <div class="section-card" id="resourcesSection">
        <h2>Recommended Videos &amp; Online Courses</h2>
        <p style="color: var(--muted); font-size: 0.92rem; margin-bottom: 6px;">Handpicked videos and university course lectures matched directly to today's topic.</p>
        <div id="resourcesMount"></div>
      </div>` : ''}
      <div class="section-card" id="quizSection">
        <h2>Exit Check — Test Your Intuition</h2>
        <p style="color: var(--muted); font-size: 0.92rem; margin-bottom: 20px;">Select an answer on each question to verify your mental model before marking today's module complete.</p>
        <div id="quizMount"></div>
      </div>
      <div class="lesson-footer">
        <button id="completeBtn" class="primary-btn ${isDone ? 'done' : ''}">
          ${isDone ? '✓ Lesson Mastered (Click to Undo)' : `Mark Day ${lesson.day} Complete`}
        </button>
        <span style="font-size: 0.84rem; color: var(--muted);" class="mono">Next unlock: ${getNextLessonLabel(lesson.day)}</span>
      </div>
    `;

    const bodyEl = document.getElementById('lessonBody');
    bodyEl.innerHTML = data.html;

    if (Array.isArray(data.resources) && data.resources.length) {
      renderResources(data.resources, document.getElementById('resourcesMount'));
    }

    if (Array.isArray(data.quiz)) {
      renderQuiz(data.quiz, document.getElementById('quizMount'));
    }

    if (typeof data.mount === 'function') {
      currentCleanup = data.mount(bodyEl);
    }

    document.getElementById('completeBtn').addEventListener('click', () => {
      if (completedSlugs.has(lesson.slug)) {
        completedSlugs.delete(lesson.slug);
      } else {
        completedSlugs.add(lesson.slug);
      }
      saveCompleted();
      loadLessonBySlug(lesson.slug);
    });

    typesetMath(containerEl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (err) {
    containerEl.innerHTML = `<div class="section-card"><h2>Error loading module</h2><p>${err.message}</p></div>`;
  }
}

function getNextLessonLabel(day) {
  const next = LESSONS.find(l => l.day === day + 1);
  if (!next) return 'Course Complete';
  return `Day ${next.day} (${next.date})`;
}

// Theme switcher listeners
themeChips.forEach(chip => {
  chip.addEventListener('click', () => applyThemeMode(chip.dataset.mode));
});

if (themeCycleMobile) {
  const order = ['dark', 'auto', 'light'];
  themeCycleMobile.addEventListener('click', () => {
    const next = order[(order.indexOf(themeMode) + 1) % order.length];
    applyThemeMode(next);
  });
}

applyThemeMode(themeMode);

document.getElementById('menuToggle').addEventListener('click', () => {
  sidebarEl.classList.toggle('open');
  backdropEl.classList.toggle('open');
});
backdropEl.addEventListener('click', closeMobileSidebar);

window.addEventListener('hashchange', () => {
  const slug = window.location.hash.replace('#', '');
  loadLessonBySlug(slug);
});

window.addEventListener('load', () => {
  typesetMath(containerEl);
});

updateProgressUI();
const initialSlug = window.location.hash.replace('#', '') || 'day-01';
loadLessonBySlug(initialSlug);
