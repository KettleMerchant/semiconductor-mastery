import { mountSiteChrome, typesetMath } from './layout.js';

mountSiteChrome('glossary');

const TERMS = [
  { phase: 1, term: 'Band Gap ($E_g$)', tag: 'Phase 1 · Day 1', def: 'The forbidden energy difference (in $\\text{eV}$) between the top of the Valence Band and the bottom of the Conduction Band. In Silicon, $E_g = 1.12\\text{ eV}$ at $300\\text{ K}$.' },
  { phase: 1, term: 'Valence & Conduction Bands', tag: 'Phase 1 · Day 1', def: 'Valence electrons are locked in covalent bonds between neighboring atoms; Conduction electrons have jumped across $E_g$ and move freely through the crystal to carry current.' },
  { phase: 1, term: 'Hole ($h^+$)', tag: 'Phase 1 · Day 1–2', def: 'A vacant covalent bond left behind when an electron jumps out of the Valence Band. As neighboring valence electrons hop into the vacancy, the hole moves in the opposite direction like a $+q$ particle.' },
  { phase: 1, term: 'Fermi Level ($E_F$)', tag: 'Phase 1 · Day 3', def: 'The energy benchmark where the probability of finding an electron is exactly $50\\%$. N-type doping shifts $E_F$ near the Conduction Band; P-type shifts $E_F$ near the Valence Band.' },
  { phase: 1, term: 'Drift vs. Diffusion', tag: 'Phase 1 · Day 4', def: 'Drift is carrier motion driven by an electric field ($J_{\\text{drift}} = q n \\mu_n E$); Diffusion is carrier motion from high concentration toward low concentration ($J_{\\text{diff}} = q D_n \\frac{dn}{dx}$).' },
  { phase: 2, term: 'Doping (N-Type & P-Type)', tag: 'Phase 2 · Day 5', def: 'Intentionally adding trace Group-V donors (like Phosphorus, adding free $e^-$) or Group-III acceptors (like Boron, adding mobile $h^+$) at 1 part in $10^4$–$10^8$ to precisely engineer silicon conductivity.' },
  { phase: 2, term: 'Mass-Action Law ($np = n_i^2$)', tag: 'Phase 2 · Day 6', def: 'In thermal equilibrium, multiplying electron concentration $n$ by hole concentration $p$ always equals $n_i^2 \\approx 10^{20}\\text{ cm}^{-6}$ in Silicon—boosting majority carriers suppresses minority carriers.' },
  { phase: 2, term: 'Depletion Region', tag: 'Phase 2 · Day 7', def: 'The carrier-swept border of a PN junction where electrons and holes have diffused across and recombined, leaving behind fixed $+q$ donor and $-q$ acceptor ions that create a built-in electric field.' },
  { phase: 3, term: 'Threshold Voltage ($V_{th}$)', tag: 'Phase 3 · Day 11', def: 'The minimum gate-to-source voltage $V_{GS}$ required to bend silicon energy bands strongly enough to form a conducting inversion layer channel between Source and Drain.' },
  { phase: 3, term: 'Subthreshold Swing ($SS$)', tag: 'Phase 3 · Day 13', def: 'How many millivolts of gate change are needed to reduce leakage current by $10\\times$. Room-temperature thermodynamics limits standard MOSFETs to $\\ge 60\\text{ mV/decade}$.' },
  { phase: 3, term: 'FinFET & GAA Nanosheets', tag: 'Phase 3 · Day 14', def: '3D transistor architectures where the gate wraps around 3 sides of a vertical silicon fin (FinFET, 22 nm–3 nm) or all 4 sides of horizontal stacked silicon ribbons (Gate-All-Around, 2 nm and beyond).' },
  { phase: 4, term: 'CMOS (Complementary MOS)', tag: 'Phase 4 · Day 15', def: 'Pairing a pull-up PMOS network with a complementary pull-down NMOS network so one side is always OFF in steady state—eliminating static DC power draw.' },
  { phase: 4, term: 'Dynamic Switching Power ($\\alpha C V^2 f$)', tag: 'Phase 4 · Day 17', def: 'Energy burned charging and discharging parasitic wire/gate capacitances $C$ across supply voltage $V_{DD}$ at clock frequency $f$. Notice voltage is squared!' },
  { phase: 4, term: '6T SRAM vs. 1T1C DRAM vs. 3D NAND', tag: 'Phase 4 · Day 18', def: 'SRAM uses 6 transistors per bit for sub-nanosecond CPU cache; DRAM stores charge on 1 capacitor (needing millisecond refreshes); 3D NAND traps electrons in quantum wells to hold data without power.' },
  { phase: 5, term: 'EUV Photolithography ($13.5\\text{ nm}$)', tag: 'Phase 5 · Day 21', def: 'ASML machines vaporize falling tin droplets twice with high-power lasers to emit $13.5\\text{ nm}$ Extreme Ultraviolet light, reflected off ultra-flat Zeiss Bragg mirrors in vacuum onto silicon wafers.' },
  { phase: 5, term: 'CoWoS & HBM Chiplets', tag: 'Phase 5 · Day 23', def: 'Chip-on-Wafer-on-Substrate advanced packaging that places GPU/AI compute dies side-by-side with vertical stacks of High-Bandwidth Memory (HBM) atop a fine-pitch silicon interposer.' }
];

const gridEl = document.getElementById('glossaryGrid');
const searchEl = document.getElementById('glossSearch');
const pills = document.querySelectorAll('#glossFilterPills .filter-pill');

let activePhase = 'all';
let query = '';

function renderGlossary() {
  gridEl.innerHTML = '';
  const q = query.trim().toLowerCase();

  const list = TERMS.filter(t => {
    if (activePhase !== 'all' && String(t.phase) !== activePhase) return false;
    if (q && !`${t.term} ${t.def} ${t.tag}`.toLowerCase().includes(q)) return false;
    return true;
  });

  if (list.length === 0) {
    gridEl.innerHTML = `<div class="section-card" style="grid-column: 1 / -1;"><h2>No matching terms</h2><p style="color: var(--muted);">Try searching for a broader keyword.</p></div>`;
    return;
  }

  list.forEach(item => {
    const card = document.createElement('div');
    card.className = 'glossary-card';
    card.innerHTML = `
      <span class="badge badge-accent">${item.tag}</span>
      <h3>${item.term}</h3>
      <p>${item.def}</p>
    `;
    gridEl.appendChild(card);
  });

  typesetMath(gridEl);
}

pills.forEach(btn => {
  btn.addEventListener('click', () => {
    pills.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activePhase = btn.dataset.phase;
    renderGlossary();
  });
});

searchEl.addEventListener('input', e => {
  query = e.target.value;
  renderGlossary();
});

renderGlossary();
typesetMath(document.body);
