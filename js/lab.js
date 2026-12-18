import { mountSiteChrome } from './layout.js';

mountSiteChrome('lab');

// Workbench Tab Switching
const benchTabs = document.querySelectorAll('#benchTabs .filter-pill');
const benchBands = document.getElementById('benchBands');
const benchLattice = document.getElementById('benchLattice');

benchTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    benchTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const isBands = tab.dataset.bench === 'bands';
    benchBands.style.display = isBands ? 'block' : 'none';
    benchLattice.style.display = isBands ? 'none' : 'block';
  });
});

function getPalette() {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  return {
    fg: isLight ? '#0f172a' : 'rgba(241, 245, 249, 0.88)',
    muted: isLight ? '#5b6b82' : 'rgba(218, 226, 236, 0.54)',
    border: isLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.09)',
    card: isLight ? '#ffffff' : '#1f232b',
    cbFill: isLight ? 'rgba(3, 105, 161, 0.08)' : 'rgba(124, 196, 232, 0.10)',
    vbFill: isLight ? 'rgba(100, 116, 139, 0.10)' : 'rgba(148, 163, 184, 0.09)',
    electron: isLight ? '#0369a1' : '#7cc4e8',
    hole: isLight ? '#b45309' : '#e5b567',
    atom: isLight ? '#334155' : '#363d4a',
    bond: isLight ? 'rgba(100, 116, 139, 0.35)' : 'rgba(255, 255, 255, 0.13)',
    gap: isLight ? 'rgba(185, 28, 28, 0.45)' : 'rgba(229, 140, 138, 0.52)'
  };
}

/* ==========================================================================
   Workbench 1: 6-Material Band Gap Explorer
   ========================================================================== */
const MATS = {
  cu:   { name: 'Copper (Cu)', gap: 0,    px: 0,   overlap: true,  note: 'Metal interconnect wire: overlapping bands conduct effortlessly even at 0 K.' },
  ge:   { name: 'Germanium (Ge)', gap: 0.66, px: 34,  overlap: false, note: 'Narrow 0.66 eV gap: high mobility (used in 1947 first transistor), but leaks heavily when hot!' },
  si:   { name: 'Silicon (Si)', gap: 1.12, px: 54,  overlap: false, note: 'Balanced 1.12 eV gap + native SiO₂ oxide: the undisputed king of CPUs, GPUs, and memory.' },
  gaas: { name: 'Gallium Arsenide (GaAs)', gap: 1.42, px: 68,  overlap: false, note: 'Direct 1.42 eV gap: emits infrared photons efficiently and powers ultra-fast 5G RF amplifiers.' },
  sic:  { name: 'Silicon Carbide (SiC)', gap: 3.26, px: 108, overlap: false, note: 'Wide 3.26 eV gap: stays off even at 600 K—powers 800 V electric-vehicle inverters!' },
  sio2: { name: 'Silicon Dioxide (SiO₂)', gap: 9.0,  px: 150, overlap: false, note: 'Ultra-wide 9.0 eV insulator: blocks current completely across nanometer gate oxides.' }
};

let labMat = 'si';
let labT = 300;
let labV = 1.5;

const labCanvas = document.getElementById('labBandCanvas');
const lctx = labCanvas.getContext('2d');
const labTempEl = document.getElementById('labTemp');
const labVoltEl = document.getElementById('labVoltage');
const labTempRead = document.getElementById('labTempRead');
const labVoltRead = document.getElementById('labVoltRead');
const labSummary = document.getElementById('labBandSummary');
const labThermal = document.getElementById('labThermalRead');

let labElectrons = [];
let labHoles = [];

function computeExcitedPairs() {
  if (labMat === 'cu') return 26;
  if (labMat === 'sio2' || labT === 0) return 0;
  const g = MATS[labMat].gap;
  if (labMat === 'sic') return labT >= 520 ? Math.round((labT - 480) / 100) : 0;
  const raw = (labT / 300) * (1.25 / g) * 4.5;
  return Math.min(22, Math.max(labT > 80 ? 1 : 0, Math.round(raw)));
}

function rebuildLabCarriers() {
  const count = computeExcitedPairs();
  labElectrons = Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.008
  }));
  labHoles = labMat === 'cu' ? [] : Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.006
  }));

  labTempRead.textContent = `${labT} K`;
  labVoltRead.textContent = `${labV.toFixed(1)} V`;
  const kTmeV = (0.08617 * labT).toFixed(1);
  labThermal.textContent = `kT = ${kTmeV} meV · Active Carriers: ${count}`;
  labSummary.textContent = `${MATS[labMat].name}: ${MATS[labMat].note}`;
}

document.querySelectorAll('#labMatBtns .seg-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#labMatBtns .seg-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    labMat = btn.dataset.mat;
    rebuildLabCarriers();
  });
});

labTempEl.addEventListener('input', e => {
  labT = parseInt(e.target.value, 10);
  rebuildLabCarriers();
});

labVoltEl.addEventListener('input', e => {
  labV = parseFloat(e.target.value);
  rebuildLabCarriers();
});

function drawLabBands() {
  const rect = labCanvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  if (rect.width > 0) {
    const tw = Math.round(rect.width * dpr);
    const th = Math.round(rect.height * dpr);
    if (labCanvas.width !== tw || labCanvas.height !== th) {
      labCanvas.width = tw;
      labCanvas.height = th;
    }
    lctx.save();
    lctx.scale(dpr, dpr);
    const W = rect.width;
    const H = rect.height;
    const c = getPalette();
    lctx.clearRect(0, 0, W, H);

    const m = MATS[labMat];
    const pad = 16;
    const bw = W - pad * 2;
    const top = 16;
    const bot = H - 16;
    let cbH, vbH;
    if (m.overlap) {
      cbH = 148;
      vbH = 148;
    } else {
      const each = Math.max(46, (bot - top - m.px) / 2);
      cbH = each;
      vbH = each;
    }

    lctx.fillStyle = c.cbFill;
    lctx.strokeStyle = c.border;
    lctx.beginPath();
    lctx.roundRect(pad, top, bw, cbH, 8);
    lctx.fill();
    lctx.stroke();

    lctx.fillStyle = c.vbFill;
    lctx.beginPath();
    lctx.roundRect(pad, bot - vbH, bw, vbH, 8);
    lctx.fill();
    lctx.stroke();

    lctx.font = '600 12.5px Inter, sans-serif';
    lctx.fillStyle = c.fg;
    lctx.fillText(`Conduction Band — ${m.name}`, pad + 12, top + 20);
    lctx.fillText('Valence Band', pad + 12, bot - 12);

    if (!m.overlap) {
      const mid = (top + cbH + (bot - vbH)) / 2;
      lctx.strokeStyle = c.gap;
      lctx.setLineDash([4, 4]);
      lctx.beginPath();
      lctx.moveTo(W / 2, top + cbH + 3);
      lctx.lineTo(W / 2, bot - vbH - 3);
      lctx.stroke();
      lctx.setLineDash([]);

      const label = `Eg = ${m.gap} eV`;
      lctx.font = "600 12px 'JetBrains Mono', monospace";
      const lw = lctx.measureText(label).width;
      lctx.fillStyle = c.card;
      lctx.fillRect(W / 2 - lw / 2 - 10, mid - 11, lw + 20, 22);
      lctx.fillStyle = c.fg;
      lctx.fillText(label, W / 2 - lw / 2, mid + 4);
    }

    const drift = labV * 0.0026;
    labElectrons.forEach(e => {
      e.x += labV > 0 ? drift : e.vx;
      if (e.x > 1) e.x -= 1;
      if (e.x < 0) e.x += 1;
      lctx.beginPath();
      lctx.arc(pad + 18 + e.x * (bw - 36), top + 30 + e.y * Math.max(12, cbH - 42), 5.5, 0, Math.PI * 2);
      lctx.fillStyle = c.electron;
      lctx.fill();
    });

    labHoles.forEach(h => {
      h.x += labV > 0 ? -drift * 0.72 : h.vx;
      if (h.x < 0) h.x += 1;
      if (h.x > 1) h.x -= 1;
      lctx.beginPath();
      lctx.arc(pad + 18 + h.x * (bw - 36), bot - vbH + 14 + h.y * Math.max(12, vbH - 34), 5.5, 0, Math.PI * 2);
      lctx.strokeStyle = c.hole;
      lctx.lineWidth = 2.2;
      lctx.stroke();
    });

    lctx.restore();
  }
  requestAnimationFrame(drawLabBands);
}

rebuildLabCarriers();
requestAnimationFrame(drawLabBands);

/* ==========================================================================
   Workbench 2: 2D Silicon Covalent Crystal & Hole Hopping
   ========================================================================== */
const latCanvas = document.getElementById('latticeCanvas');
const xctx = latCanvas.getContext('2d');
const latticeCountEl = document.getElementById('latticeCount');
const latticeStatusEl = document.getElementById('latticeStatus');

const COLS = 5;
const ROWS = 3;
let fieldDir = 1; // 1 = E-field points right (holes move right, free electrons move left!)
let freeEs = [];
let crystalHoles = []; // { col, row, hopTimer }

function resetCrystal(withOnePair = false) {
  freeEs = [];
  crystalHoles = [];
  if (withOnePair) spawnBondBreak();
  updateLatticeReadout();
}

function spawnBondBreak() {
  if (crystalHoles.length >= 8) {
    latticeStatusEl.textContent = 'Maximum 8 broken bonds shown for clarity—click Reset Pure Crystal to clear.';
    return;
  }
  const col = Math.floor(Math.random() * COLS);
  const row = Math.floor(Math.random() * ROWS);
  crystalHoles.push({ col, row, timer: 0 });
  freeEs.push({
    xFrac: (col + 0.5) / COLS,
    yFrac: (row + 0.35) / ROWS,
    vy: (Math.random() - 0.5) * 0.004
  });
  latticeStatusEl.textContent = 'Bond broken! Conduction electron e⁻ drifts opposite E-field while valence hole h⁺ hops with E-field.';
  updateLatticeReadout();
}

function updateLatticeReadout() {
  latticeCountEl.textContent = `Free e⁻: ${freeEs.length} · Holes h⁺: ${crystalHoles.length}`;
}

document.getElementById('kickBondBtn').addEventListener('click', spawnBondBreak);
document.getElementById('resetLatticeBtn').addEventListener('click', () => {
  resetCrystal(false);
  latticeStatusEl.textContent = 'Pure 0 K Silicon crystal: all 4 covalent bonds per Si atom are 100% intact. Zero current.';
});

document.querySelectorAll('#fieldDirGroup .seg-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#fieldDirGroup .seg-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    fieldDir = parseInt(btn.dataset.dir, 10);
  });
});

function drawLattice() {
  const rect = latCanvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  if (rect.width > 0) {
    const tw = Math.round(rect.width * dpr);
    const th = Math.round(rect.height * dpr);
    if (latCanvas.width !== tw || latCanvas.height !== th) {
      latCanvas.width = tw;
      latCanvas.height = th;
    }
    xctx.save();
    xctx.scale(dpr, dpr);
    const W = rect.width;
    const H = rect.height;
    const c = getPalette();
    xctx.clearRect(0, 0, W, H);

    const cellW = W / COLS;
    const cellH = H / ROWS;

    // Draw Covalent Bond Bars
    xctx.strokeStyle = c.bond;
    xctx.lineWidth = 4;
    for (let r = 0; r < ROWS; r++) {
      for (let col = 0; col < COLS; col++) {
        const cx = (col + 0.5) * cellW;
        const cy = (r + 0.5) * cellH;
        // Horizontal double bond lines
        xctx.beginPath();
        xctx.moveTo(cx, cy - 5);
        xctx.lineTo(cx + cellW, cy - 5);
        xctx.moveTo(cx, cy + 5);
        xctx.lineTo(cx + cellW, cy + 5);
        xctx.stroke();
        // Vertical double bond lines
        xctx.beginPath();
        xctx.moveTo(cx - 5, cy);
        xctx.lineTo(cx - 5, cy + cellH);
        xctx.moveTo(cx + 5, cy);
        xctx.lineTo(cx + 5, cy + cellH);
        xctx.stroke();
      }
    }

    // Draw Si Atom Cores
    for (let r = 0; r < ROWS; r++) {
      for (let col = 0; col < COLS; col++) {
        const cx = (col + 0.5) * cellW;
        const cy = (r + 0.5) * cellH;
        xctx.beginPath();
        xctx.arc(cx, cy, 19, 0, Math.PI * 2);
        xctx.fillStyle = c.atom;
        xctx.fill();
        xctx.strokeStyle = c.border;
        xctx.lineWidth = 1.5;
        xctx.stroke();

        xctx.font = "600 12px 'JetBrains Mono', monospace";
        xctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
        xctx.textAlign = 'center';
        xctx.fillText('Si', cx, cy + 4);
      }
    }
    xctx.textAlign = 'left';

    // Update & Draw Holes hopping along covalent bonds (in direction of E-field!)
    crystalHoles.forEach(h => {
      h.timer++;
      if (h.timer > 42) {
        h.timer = 0;
        if (fieldDir !== 0) {
          h.col = (h.col + fieldDir + COLS) % COLS;
        } else {
          h.col = (h.col + (Math.random() < 0.5 ? 1 : -1) + COLS) % COLS;
        }
      }
      const hx = (h.col + 0.5) * cellW + 28;
      const hy = (h.row + 0.5) * cellH - 5;
      xctx.beginPath();
      xctx.arc(hx, hy, 6.5, 0, Math.PI * 2);
      xctx.strokeStyle = c.hole;
      xctx.lineWidth = 2.5;
      xctx.stroke();
    });

    // Update & Draw Free Conduction Electrons (drift OPPOSITE to E-field!)
    freeEs.forEach(e => {
      const vx = fieldDir !== 0 ? -fieldDir * 0.0045 : (Math.random() - 0.5) * 0.008;
      e.xFrac = (e.xFrac + vx + 1) % 1;
      e.yFrac = Math.min(0.92, Math.max(0.08, e.yFrac + e.vy));
      if (e.yFrac <= 0.09 || e.yFrac >= 0.91) e.vy *= -1;

      xctx.beginPath();
      xctx.arc(e.xFrac * W, e.yFrac * H, 6, 0, Math.PI * 2);
      xctx.fillStyle = c.electron;
      xctx.fill();
    });

    xctx.restore();
  }
  requestAnimationFrame(drawLattice);
}

resetCrystal(true);
requestAnimationFrame(drawLattice);
