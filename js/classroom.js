import { PHASES, LESSONS } from '../lessons/manifest.js';
import {
  mountSiteChrome,
  getCompletedSet,
  saveCompletedSet,
  recordQuizAnswer,
  typesetMath
} from './layout.js';

mountSiteChrome('curriculum');

const railEl = document.getElementById('classroomRailList');
const mainEl = document.getElementById('classroomMain');
let currentCleanup = null;

function getRequestedSlug() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('day')) return params.get('day');
  if (window.location.hash) return window.location.hash.replace('#', '');
  const published = LESSONS.filter(l => l.published);
  return (published[published.length - 1] || LESSONS[0]).slug;
}

function renderRail(activeSlug) {
  const completed = getCompletedSet();
  railEl.innerHTML = '';

  LESSONS.forEach(lesson => {
    const isDone = completed.has(lesson.slug);
    const isActive = lesson.slug === activeSlug;
    const a = document.createElement('a');
    a.href = `./lesson.html?day=${lesson.slug}`;
    a.className = `rail-item${isActive ? ' active' : ''}${isDone ? ' done' : ''}${!lesson.published ? ' locked' : ''}`;
    a.innerHTML = `
      <span class="rail-num">${isDone ? '✓' : lesson.day}</span>
      <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${lesson.title}</span>
    `;
    railEl.appendChild(a);
  });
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

function renderQuiz(slug, quizItems, container) {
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
        optsWrap.querySelectorAll('.quiz-opt').forEach(b => b.classList.remove('correct', 'wrong'));
        const isCorrect = optIdx === q.correctIndex;
        btn.classList.add(isCorrect ? 'correct' : 'wrong');
        recordQuizAnswer(slug, idx, isCorrect, quizItems.length);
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

async function renderClassroom() {
  if (typeof currentCleanup === 'function') {
    currentCleanup();
    currentCleanup = null;
  }

  const slug = getRequestedSlug();
  const lesson = LESSONS.find(l => l.slug === slug) || LESSONS[0];
  const phase = PHASES.find(p => p.id === lesson.phase);
  const completed = getCompletedSet();
  const isDone = completed.has(lesson.slug);

  document.title = `Day ${lesson.day}: ${lesson.title} — Silicon From Zero`;
  renderRail(lesson.slug);

  if (!lesson.published) {
    mainEl.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="./index.html">Home</a> <span>/</span>
        <a href="./curriculum.html">Curriculum</a> <span>/</span>
        <span>Day ${lesson.day}</span>
      </nav>
      <div class="lesson-badge-row">
        <span class="badge badge-muted">Day ${lesson.day} · ${lesson.date}</span>
        <span class="badge badge-muted">${phase ? phase.short + ' · ' + phase.title : ''}</span>
        <span class="badge badge-muted">Unlocks 9:00 AM</span>
      </div>
      <h1 class="lesson-title">${lesson.title}</h1>
      <p class="lesson-subtitle">${lesson.summary}</p>
      <div class="section-card">
        <h2>Scheduled Daily Release</h2>
        <p>This interactive classroom module unlocks automatically on <strong>${lesson.date} at 9:00 AM</strong>. Want to study ahead right now? Ask your tutor in chat to unlock Day ${lesson.day} early!</p>
        <div style="margin-top: 22px;">
          <a href="./curriculum.html" class="secondary-btn">← Back to 24-Day Curriculum</a>
        </div>
      </div>
    `;
    return;
  }

  try {
    const mod = await import(`../lessons/${lesson.moduleFile}`);
    const data = mod.default;

    const prevLesson = LESSONS.find(l => l.day === lesson.day - 1 && l.published);
    const nextLesson = LESSONS.find(l => l.day === lesson.day + 1);

    mainEl.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="./index.html">Home</a> <span>/</span>
        <a href="./curriculum.html">Curriculum</a> <span>/</span>
        <a href="./curriculum.html?phase=${lesson.phase}">${phase ? phase.short : 'Phase'}</a> <span>/</span>
        <span>Day ${lesson.day}</span>
      </nav>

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
        <p style="color: var(--muted); font-size: 0.92rem; margin-bottom: 20px;">Select an answer on each question to verify your mental model and update your Dashboard accuracy score.</p>
        <div id="quizMount"></div>
      </div>

      <div class="lesson-footer">
        <div style="display: flex; flex-wrap: wrap; gap: 12px;">
          <button id="completeBtn" class="primary-btn ${isDone ? 'done' : ''}">
            ${isDone ? '✓ Module Mastered (Click to Undo)' : `Mark Day ${lesson.day} Complete`}
          </button>
          ${prevLesson ? `<a href="./lesson.html?day=${prevLesson.slug}" class="secondary-btn">← Day ${prevLesson.day}</a>` : ''}
          ${nextLesson ? `<a href="./lesson.html?day=${nextLesson.slug}" class="secondary-btn">Day ${nextLesson.day} (${nextLesson.date}) →</a>` : ''}
        </div>
        <a href="./index.html" style="font-size: 0.85rem; text-decoration: none; color: var(--muted);">Return to Dashboard →</a>
      </div>
    `;

    const bodyEl = document.getElementById('lessonBody');
    bodyEl.innerHTML = data.html;

    if (Array.isArray(data.resources) && data.resources.length) {
      renderResources(data.resources, document.getElementById('resourcesMount'));
    }

    if (Array.isArray(data.quiz)) {
      renderQuiz(lesson.slug, data.quiz, document.getElementById('quizMount'));
    }

    if (typeof data.mount === 'function') {
      currentCleanup = data.mount(bodyEl);
    }

    document.getElementById('completeBtn').addEventListener('click', () => {
      const updated = getCompletedSet();
      if (updated.has(lesson.slug)) updated.delete(lesson.slug);
      else updated.add(lesson.slug);
      saveCompletedSet(updated);
      renderClassroom();
    });

    typesetMath(mainEl);
  } catch (err) {
    mainEl.innerHTML = `<div class="section-card"><h2>Error loading module</h2><p>${err.message}</p></div>`;
  }
}

renderClassroom();
