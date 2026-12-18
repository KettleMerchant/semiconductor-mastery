import { PHASES, LESSONS } from '../lessons/manifest.js';
import { mountSiteChrome, getCompletedSet, getQuizScores } from './layout.js';

// Backwards compatibility for legacy `#day-XX` chat links
if (window.location.hash && window.location.hash.startsWith('#day-')) {
  const slug = window.location.hash.replace('#', '');
  window.location.replace(`./lesson.html?day=${encodeURIComponent(slug)}`);
}

mountSiteChrome('home');

const completed = getCompletedSet();
const quizScores = getQuizScores();
const publishedLessons = LESSONS.filter(l => l.published);
const nextActive = publishedLessons.find(l => !completed.has(l.slug)) || publishedLessons[publishedLessons.length - 1] || LESSONS[0];

// Populate Hero CTA & Badge
const primaryCta = document.getElementById('heroPrimaryCta');
primaryCta.href = `./lesson.html?day=${nextActive.slug}`;
primaryCta.textContent = completed.has(nextActive.slug)
  ? `Review Day ${nextActive.day}: ${nextActive.title.split(':')[0]} →`
  : `${completed.size > 0 ? 'Continue' : 'Start'} Day ${nextActive.day} Classroom →`;

document.getElementById('heroUnlockBadge').textContent = `${publishedLessons.length} / ${LESSONS.length} Unlocked`;

// Populate Dashboard Stats
const pct = Math.round((completed.size / LESSONS.length) * 100);
document.getElementById('statCompleted').textContent = `${completed.size} / ${LESSONS.length}`;
document.getElementById('statProgressFill').style.width = `${pct}%`;
document.getElementById('statCurrentDay').textContent = `Day ${nextActive.day} · ${nextActive.date}`;

const upcoming = LESSONS.find(l => !l.published);
document.getElementById('statNextUnlock').textContent = upcoming
  ? `Next: Day ${upcoming.day} (${upcoming.date}, 9:00 AM)`
  : 'All 24 modules unlocked';

// Quiz accuracy calculation
let totalAnswered = 0;
let totalCorrect = 0;
Object.values(quizScores).forEach(entry => {
  if (entry && entry.answers) {
    Object.values(entry.answers).forEach(ok => {
      totalAnswered++;
      if (ok) totalCorrect++;
    });
  }
});

if (totalAnswered > 0) {
  const qPct = Math.round((totalCorrect / totalAnswered) * 100);
  document.getElementById('statQuizScore').textContent = `${qPct}%`;
  document.getElementById('statQuizSub').textContent = `${totalCorrect} of ${totalAnswered} questions correct`;
}

// Spotlight Card
const spotlightMount = document.getElementById('spotlightMount');
const phaseInfo = PHASES.find(p => p.id === nextActive.phase);
spotlightMount.innerHTML = `
  <div class="section-card" style="margin-bottom: 0; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px;">
    <div style="max-width: 680px;">
      <div class="lesson-badge-row" style="margin-bottom: 10px;">
        <span class="badge badge-accent">Day ${nextActive.day} · ${nextActive.date}</span>
        <span class="badge badge-muted">${phaseInfo ? phaseInfo.short + ' · ' + phaseInfo.title : ''}</span>
        ${completed.has(nextActive.slug) ? '<span class="badge badge-done">✓ Mastered</span>' : ''}
      </div>
      <h3 style="margin: 0 0 10px; font-size: 1.35rem; color: var(--fg-high);">${nextActive.title}</h3>
      <p style="margin: 0 0 14px; color: var(--muted); font-size: 0.94rem;">${nextActive.summary}</p>
      <div class="topic-chips" style="margin-bottom: 0;">
        ${(nextActive.topics || []).map(t => `<span class="topic-chip">${t}</span>`).join('')}
      </div>
    </div>
    <div>
      <a href="./lesson.html?day=${nextActive.slug}" class="primary-btn">Enter Classroom →</a>
    </div>
  </div>
`;

// 5-Phase Roadmap Grid
const phasesGrid = document.getElementById('phasesGrid');
PHASES.forEach(phase => {
  const phaseLessons = LESSONS.filter(l => l.phase === phase.id);
  const phaseDone = phaseLessons.filter(l => completed.has(l.slug)).length;
  const phaseUnlocked = phaseLessons.filter(l => l.published).length;
  const phasePct = Math.round((phaseDone / phaseLessons.length) * 100);

  const card = document.createElement('a');
  card.href = `./curriculum.html?phase=${phase.id}`;
  card.className = 'phase-card';
  card.innerHTML = `
    <div>
      <div class="phase-card-top">
        <span class="badge badge-accent">${phase.short} · ${phase.dates}</span>
        <span class="mono" style="font-size: 0.76rem; color: var(--muted);">${phaseDone}/${phaseLessons.length} Mastered</span>
      </div>
      <h3>${phase.title}</h3>
      <p>${phase.desc}</p>
    </div>
    <div>
      <div style="display: flex; justify-content: space-between; font-size: 0.76rem; color: var(--muted); margin-bottom: 7px;">
        <span>${phaseUnlocked} of ${phaseLessons.length} unlocked</span>
        <span style="color: var(--accent);">Inspect modules →</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${phasePct}%"></div>
      </div>
    </div>
  `;
  phasesGrid.appendChild(card);
});

// Interactive 300 mm Silicon Wafer & Carrier Drift Hero Canvas
const canvas = document.getElementById('heroWaferCanvas');
const ctx = canvas.getContext('2d');
let pointerX = 0.5;
let pointerY = 0.5;

canvas.addEventListener('mousemove', e => {
  const r = canvas.getBoundingClientRect();
  pointerX = (e.clientX - r.left) / r.width;
  pointerY = (e.clientY - r.top) / r.height;
});

const carriers = Array.from({ length: 22 }, (_, i) => ({
  angle: (i / 22) * Math.PI * 2,
  radius: 0.18 + (i % 5) * 0.15,
  speed: (i % 2 === 0 ? 1 : -0.7) * (0.004 + (i % 4) * 0.0015),
  isElectron: i % 2 === 0
}));

function drawHero() {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  if (rect.width > 0) {
    const tw = Math.round(rect.width * dpr);
    const th = Math.round(rect.height * dpr);
    if (canvas.width !== tw || canvas.height !== th) {
      canvas.width = tw;
      canvas.height = th;
    }
    ctx.save();
    ctx.scale(dpr, dpr);
    const W = rect.width;
    const H = rect.height;
    ctx.clearRect(0, 0, W, H);

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const gridCol = isLight ? 'rgba(3, 105, 161, 0.11)' : 'rgba(124, 196, 232, 0.11)';
    const rimCol = isLight ? 'rgba(3, 105, 161, 0.35)' : 'rgba(124, 196, 232, 0.32)';
    const eCol = isLight ? '#0369a1' : '#7cc4e8';
    const hCol = isLight ? '#b45309' : '#e5b567';
    const dieFill = isLight ? 'rgba(3, 105, 161, 0.04)' : 'rgba(124, 196, 232, 0.04)';

    const cx = W / 2 + (pointerX - 0.5) * 14;
    const cy = H / 2 + (pointerY - 0.5) * 10;
    const R = Math.min(W, H) * 0.41;

    // Wafer circle clip for lithography die grid
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = dieFill;
    ctx.fill();
    ctx.clip();

    const step = 22;
    ctx.strokeStyle = gridCol;
    ctx.lineWidth = 1;
    for (let x = cx - R; x <= cx + R; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, cy - R);
      ctx.lineTo(x, cy + R);
      ctx.stroke();
    }
    for (let y = cy - R; y <= cy + R; y += step) {
      ctx.beginPath();
      ctx.moveTo(cx - R, y);
      ctx.lineTo(cx + R, y);
      ctx.stroke();
    }

    // Drifting electrons & holes inside wafer
    carriers.forEach(c => {
      c.angle += c.speed;
      const px = cx + Math.cos(c.angle) * (R * c.radius);
      const py = cy + Math.sin(c.angle * 1.3) * (R * c.radius * 0.78);
      ctx.beginPath();
      ctx.arc(px, py, c.isElectron ? 4.2 : 4.6, 0, Math.PI * 2);
      if (c.isElectron) {
        ctx.fillStyle = eCol;
        ctx.fill();
      } else {
        ctx.strokeStyle = hCol;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    });
    ctx.restore();

    // Wafer outer bevel + bottom alignment notch
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0.53 * Math.PI, 0.47 * Math.PI);
    ctx.strokeStyle = rimCol;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Legend
    ctx.font = "500 11.5px 'JetBrains Mono', monospace";
    ctx.fillStyle = eCol;
    ctx.fillText('● e⁻ electron', 14, H - 14);
    ctx.fillStyle = hCol;
    ctx.fillText('○ h⁺ hole', 118, H - 14);

    ctx.restore();
  }
  requestAnimationFrame(drawHero);
}

requestAnimationFrame(drawHero);
