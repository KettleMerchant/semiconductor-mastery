import { PHASES, LESSONS } from '../lessons/manifest.js';
import { mountSiteChrome, getCompletedSet } from './layout.js';

mountSiteChrome('curriculum');

const completed = getCompletedSet();
const gridEl = document.getElementById('catalogGrid');
const searchEl = document.getElementById('catalogSearch');
const pills = document.querySelectorAll('#filterPills .filter-pill');

const params = new URLSearchParams(window.location.search);
let activeFilter = params.get('phase') ? `phase-${params.get('phase')}` : 'all';
let query = '';

function syncPills() {
  pills.forEach(p => p.classList.toggle('active', p.dataset.filter === activeFilter));
}

function renderCatalog() {
  gridEl.innerHTML = '';
  const q = query.trim().toLowerCase();

  const matches = LESSONS.filter(lesson => {
    if (activeFilter === 'unlocked' && !lesson.published) return false;
    if (activeFilter === 'completed' && !completed.has(lesson.slug)) return false;
    if (activeFilter.startsWith('phase-')) {
      const pid = parseInt(activeFilter.replace('phase-', ''), 10);
      if (lesson.phase !== pid) return false;
    }
    if (q) {
      const hay = `${lesson.title} ${lesson.summary} ${(lesson.topics || []).join(' ')} day ${lesson.day} ${lesson.date}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (matches.length === 0) {
    gridEl.innerHTML = `
      <div class="section-card" style="grid-column: 1 / -1; margin-bottom: 0;">
        <h2>No matching modules</h2>
        <p style="color: var(--muted);">Try clearing your search filter or switching back to <strong>All 24 Days</strong>.</p>
      </div>
    `;
    return;
  }

  matches.forEach(lesson => {
    const isDone = completed.has(lesson.slug);
    const phase = PHASES.find(p => p.id === lesson.phase);
    const card = document.createElement(lesson.published ? 'a' : 'div');
    if (lesson.published) {
      card.href = `./lesson.html?day=${lesson.slug}`;
    }
    card.className = `module-card ${lesson.published ? 'unlocked' : 'locked-card'}`;

    card.innerHTML = `
      <div>
        <div class="lesson-badge-row" style="margin-bottom: 4px;">
          <span class="badge ${lesson.published ? 'badge-accent' : 'badge-muted'}">Day ${lesson.day} · ${lesson.date}</span>
          <span class="badge badge-muted">${phase ? phase.short : ''}</span>
          ${isDone ? '<span class="badge badge-done">✓ Mastered</span>' : ''}
        </div>
        <h3>${lesson.title}</h3>
        <p>${lesson.summary}</p>
        <div class="topic-chips">
          ${(lesson.topics || []).map(t => `<span class="topic-chip">${t}</span>`).join('')}
        </div>
      </div>
      <div class="module-card-footer">
        ${lesson.published
          ? `<span style="color: var(--accent);">Open Interactive Module →</span><span class="mono" style="font-size: 0.75rem; color: var(--muted);">15 min</span>`
          : `<span style="color: var(--muted);">Scheduled · ${lesson.date} at 9:00 AM</span><span class="mono" style="font-size: 0.75rem; color: var(--subtle);">Upcoming</span>`
        }
      </div>
    `;
    gridEl.appendChild(card);
  });
}

pills.forEach(btn => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    syncPills();
    renderCatalog();
  });
});

searchEl.addEventListener('input', e => {
  query = e.target.value;
  renderCatalog();
});

syncPills();
renderCatalog();
