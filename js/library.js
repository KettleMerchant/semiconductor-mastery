import { LESSONS } from '../lessons/manifest.js';
import { mountSiteChrome } from './layout.js';

mountSiteChrome('library');

const CORE_SERIES = [
  {
    type: 'course',
    title: 'Fundamentals of Transistors (MOSFETs to Nanoscale Ballistic FETs)',
    source: 'Purdue University (Prof. Mark Lundstrom) · nanoHUB-U',
    meta: 'Phase 3 Core Course',
    url: 'https://nanohub.org/courses/fet',
    why: 'Companion sequel to Semiconductor Fundamentals—the clearest modern treatment of MOS electrostatics and nanoscale transistors.'
  },
  {
    type: 'video',
    title: 'How Are Microchips Made? (CPU Nanofabrication Inside a Fab)',
    source: 'Branch Education · YouTube',
    meta: 'Phase 4–5 · 3D Animation',
    url: 'https://www.youtube.com/results?search_query=Branch+Education+How+are+Microchips+Made',
    why: 'Unmatched 3D cutaway animations walking from FinFET transistors up through 15 copper metal layers and EUV photolithography.'
  },
  {
    type: 'video',
    title: 'ASML EUV Lithography & Semiconductor Fab Deep Dives',
    source: 'Asianometry · YouTube',
    meta: 'Phase 5 · Industry & Process',
    url: 'https://www.youtube.com/@Asianometry',
    why: 'The premier YouTube archive on EUV tin-plasma light sources, TSMC CoWoS packaging, Czochralski silicon wafers, and semiconductor history.'
  }
];

const gridEl = document.getElementById('libraryGrid');
const searchEl = document.getElementById('libSearch');
const pills = document.querySelectorAll('#libFilterPills .filter-pill');

let allItems = [];
let activeType = 'all';
let query = '';

async function collectResources() {
  const seenUrls = new Set();
  const list = [];

  const published = LESSONS.filter(l => l.published);
  for (const lesson of published) {
    try {
      const mod = await import(`../lessons/${lesson.moduleFile}`);
      const res = (mod.default && mod.default.resources) || [];
      res.forEach(r => {
        if (!seenUrls.has(r.url)) {
          seenUrls.add(r.url);
          list.push({
            ...r,
            dayBadge: `Day ${lesson.day} · ${lesson.date}`
          });
        }
      });
    } catch {
      // skip if module missing
    }
  }

  CORE_SERIES.forEach(r => {
    if (!seenUrls.has(r.url)) {
      seenUrls.add(r.url);
      list.push({ ...r, dayBadge: r.meta });
    }
  });

  allItems = list;
  renderLibrary();
}

function renderLibrary() {
  gridEl.innerHTML = '';
  const q = query.trim().toLowerCase();

  const filtered = allItems.filter(item => {
    if (activeType !== 'all' && item.type !== activeType) return false;
    if (q) {
      const hay = `${item.title} ${item.source} ${item.why} ${item.meta || ''} ${item.dayBadge || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    gridEl.innerHTML = `<div class="section-card" style="grid-column: 1 / -1;"><h2>No matching resources</h2><p style="color: var(--muted);">Try clearing your search term.</p></div>`;
    return;
  }

  filtered.forEach(r => {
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
          <span class="res-meta">${r.dayBadge || r.meta || ''}</span>
        </div>
        <h3 class="res-title">${r.title} ↗</h3>
        <p class="res-source">${r.source}</p>
        <p class="res-why">${r.why}</p>
      </div>
    `;
    gridEl.appendChild(a);
  });
}

pills.forEach(btn => {
  btn.addEventListener('click', () => {
    pills.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeType = btn.dataset.type;
    renderLibrary();
  });
});

searchEl.addEventListener('input', e => {
  query = e.target.value;
  renderLibrary();
});

collectResources();
