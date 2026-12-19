export default {
  readTime: "16 min interactive",
  subtitle: "Zooming down to individual Silicon atoms (Element 14): how 4 shared covalent bonds lock electrons in place, how generation and recombination balance out, and why free electrons outrun holes 3-to-1.",
  html: `
    <div class="section-card">
      <h2>1. Element 14: Why Every Silicon Atom Has Four Hands</h2>
      <p>Why did engineers choose <strong>Silicon</strong> (atomic number $14$)—the second most abundant element in Earth's crust after oxygen—over almost every other element on the periodic table?</p>
      <p>A neutral Silicon atom has $14$ protons in its nucleus and $14$ orbiting electrons arranged in three shells: $2$ in the inner shell, $8$ in the middle shell, and <strong>$4$ valence electrons</strong> in its outermost shell. Atoms are happiest when their outer shell holds $8$ electrons (the <em>octet rule</em>).</p>
      <div class="grid-3">
        <div class="mini-card">
          <h3>🤝 Covalent Sharing</h3>
          <p>Each Silicon atom reaches out to <strong>4 nearest neighbors</strong>, sharing 1 valence electron with each neighbor so every atom feels a complete, rock-solid octet of 8.</p>
        </div>
        <div class="mini-card">
          <h3>💎 Diamond Lattice</h3>
          <p>In 3D space, those 4 bonds point to the corners of a tetrahedron ($109.5^\\circ$ apart)—the exact same <strong>diamond-cubic crystal structure</strong> as gemstone diamond!</p>
        </div>
        <div class="mini-card">
          <h3>⚖️ Intrinsic Purity</h3>
          <p>Chemically pure, undoped crystal silicon is called <strong>intrinsic silicon</strong>. At $0\\text{ K}$, every single electron is tied up in a shared pair.</p>
        </div>
      </div>
    </div>

    <div class="section-card">
      <h2>2. Interactive Lab: Bond Generation, Recombination &amp; Carrier Speed</h2>
      <p>In Day 1 we viewed energy from the side (Valence &amp; Conduction bands). Now look <strong>straight down into the 2D Silicon crystal lattice</strong>. Notice how two very different events happen continuously at the exact same time:</p>
      <ul>
        <li><strong>Generation ($G$):</strong> Thermal jiggling (or an incoming photon of light with energy $h\\nu \\ge 1.12\\text{ eV}$) snaps a covalent bond, launching a <strong>free electron ($e^-$)</strong> into the open interstitial space and leaving an empty <strong>hole ($h^+$)</strong> on the bond.</li>
        <li><strong>Recombination ($R$):</strong> When a wandering free electron bumps into an open hole, it drops right back into the bond—annihilating both mobile carriers and releasing a tiny puff of heat (or light!).</li>
      </ul>

      <div class="sim-box">
        <div class="sim-controls">
          <div class="slider-wrap">
            <label for="crysTemp">Temp:</label>
            <input id="crysTemp" type="range" min="0" max="600" step="20" value="300" />
            <span id="crysTempLabel" class="mono" style="min-width: 96px;">300 K (Room)</span>
          </div>
          <div class="seg-group">
            <button id="photonBtn" class="seg-btn">☀ Light Beam: OFF</button>
            <button id="efieldBtn" class="seg-btn active">⚡ E-Field: Right →</button>
          </div>
        </div>

        <canvas id="crystalCanvas" class="sim-canvas" style="height: 310px;"></canvas>

        <div class="sim-readout-bar">
          <span id="crysNarrative">Dynamic Equilibrium (G = R): bonds break and heal at equal rates, keeping carrier counts steady.</span>
          <span id="crysStats" class="mono" style="color: var(--fg-high); font-weight: 600;">n = p = 3 pairs</span>
        </div>
      </div>

      <div class="callout callout-amber">
        <strong>Watch closely in the crystal microscope above:</strong><br/>
        1. Look at <em>speed</em>: blue conduction electrons glide smoothly through open crystal alleys, whereas amber holes only move when a neighboring bound electron hops over to fill them. That is why electrons move <strong>~$3\\times$ faster</strong> than holes in Silicon!<br/>
        2. Toggle <strong>☀ Light Beam: ON</strong>—photons break extra bonds, raising both $n$ and $p$ until recombination catches up. You just built a <strong>photodetector</strong>!
      </div>
    </div>

    <div class="section-card">
      <h2>3. Dynamic Equilibrium ($G = R$) &amp; Intrinsic Carrier Density ($n_i$)</h2>
      <p>If room-temperature heat keeps breaking bonds every microsecond, why doesn't a piece of silicon eventually run out of intact bonds and melt into a soup of free electrons?</p>
      <p>Because of <strong>recombination</strong>! The more free electrons ($n$) and holes ($p$) exist in the crystal, the more frequently they collide and recombine. At any steady temperature $T$, the crystal quickly settles into <strong>thermal equilibrium</strong> where the generation rate equals the recombination rate ($G = R$).</p>
      <div class="callout">
        <strong>The Intrinsic Rule:</strong> Because every broken bond creates <em>one</em> electron and <em>one</em> hole simultaneously, pure (intrinsic) silicon always has the exact same concentration of free electrons and holes:
        $$n = p = n_i$$
        At room temperature ($300\\text{ K}$), Silicon has $N_{\\text{Si}} = 5.0 \\times 10^{22}\\text{ atoms/cm}^3$, while its intrinsic carrier concentration is only $n_i \\approx 1.0 \\times 10^{10}\\text{ cm}^{-3}$. That means only <strong>1 out of every 5 trillion atoms</strong> has a broken bond at any instant!
      </div>
    </div>

    <div class="section-card">
      <h2>4. Why NMOS Beats PMOS: Mobility ($\\mu_n$ vs. $\\mu_p$)</h2>
      <p>When an electric field $E$ pushes charges through silicon, both free electrons (moving opposite $E$) and holes (moving with $E$) contribute to the total electric current density $J$:</p>
      $$J = q \\, (n \\mu_n + p \\mu_p) \\, E$$
      <p>Here $q = 1.602 \\times 10^{-19}\\text{ C}$ is the elementary charge, and $\\mu$ (<strong>mobility</strong>) measures how easily a carrier accelerates through the crystal lattice before bumping into vibrating atoms:</p>
      <ul>
        <li><strong>Electron Mobility in Silicon:</strong> $\\mu_n \\approx 1400\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$ — fast, unobstructed conduction-band travel.</li>
        <li><strong>Hole Mobility in Silicon:</strong> $\\mu_p \\approx 450\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$ — ~3× slower, sluggish bond-to-bond valence hopping.</li>
      </ul>
      <p><strong>Real Chip Design Consequence:</strong> In Phase 4 (CMOS VLSI), you will see that engineers must build hole-driven <strong>PMOS</strong> transistors wider or use strained-silicon tricks so they can keep up with electron-driven <strong>NMOS</strong> transistors!</p>
    </div>
  `,
  resources: [
    {
      type: "video",
      title: "Intrinsic Semiconductors (Crystal Lattice, Covalent Bonds & Holes)",
      source: "Neso Academy · YouTube",
      meta: "11 min lecture",
      url: "https://www.youtube.com/results?search_query=Neso+Academy+Intrinsic+Semiconductors",
      why: "Step-by-step diagram walkthrough of Silicon's 4 valence electrons, covalent bond breaking, and why n = p in pure crystals."
    },
    {
      type: "video",
      title: "What is Intrinsic and Extrinsic Semiconductor?",
      source: "All About Electronics · YouTube",
      meta: "13 min visual",
      url: "https://www.youtube.com/results?search_query=All+About+Electronics+Intrinsic+and+Extrinsic+Semiconductor",
      why: "Connects today's covalent bond generation/recombination directly to our upcoming doping modules."
    },
    {
      type: "video",
      title: "How Semiconductors Work",
      source: "Ben Eater · YouTube",
      meta: "Crystal Bonding Deep Dive",
      url: "https://www.youtube.com/watch?v=33vbFFFn04k",
      why: "Watch 2:00–8:30 for a clean 2D silicon lattice explanation of octet sharing and electron-hole movement."
    },
    {
      type: "course",
      title: "Semiconductor Fundamentals — Crystal Structure & Bonding",
      source: "Purdue University (Prof. Mark Lundstrom) · nanoHUB-U",
      meta: "Unit 1 Lectures 2–3",
      url: "https://nanohub.org/courses/sfun",
      why: "Covers diamond-cubic unit cells, tetrahedral covalent bonds, and real 3D crystal directions ([100], [110], [111]) used in wafer fabs."
    },
    {
      type: "course",
      title: "6.012 Microelectronic Devices and Circuits (Lecture 1–2 Notes)",
      source: "MIT OpenCourseWare",
      meta: "MIT PDF Handouts",
      url: "https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/",
      why: "Rigorous engineering treatment of bond/band models, intrinsic carrier density nᵢ, and thermal generation-recombination."
    }
  ],
  quiz: [
    {
      question: "Why does each Silicon atom form exactly 4 covalent bonds with neighboring atoms in a crystal?",
      options: [
        "Because Silicon has 4 total electrons.",
        "Because Silicon has 4 outer valence electrons and shares 1 with each of 4 neighbors to complete a stable 8-electron outer octet.",
        "Because Silicon is magnetic along 4 axes.",
        "Because 10 electrons are free in the conduction band."
      ],
      correctIndex: 1,
      hint: "Silicon is Element 14: count its shells (2 inner + 8 middle + 4 outer valence).",
      explanation: "With 4 valence electrons in its outermost shell, sharing 1 electron apiece with 4 tetrahedral neighbors gives every Silicon atom a full, low-energy 8-electron valence configuration."
    },
    {
      question: "At steady room temperature ($300\\text{ K}$) in the dark, thermal energy continuously breaks covalent bonds in pure Silicon. Why doesn't the number of free electrons keep growing forever?",
      options: [
        "Thermal bond breaking stops after 1 second.",
        "Free electrons escape into the air.",
        "Wandering free electrons collide with holes and recombine back into intact bonds until the recombination rate $R$ balances the generation rate $G$.",
        "The band gap grows wider over time."
      ],
      correctIndex: 2,
      hint: "Watch the soft healing flashes in the crystal simulator when a blue electron meets an amber hole!",
      explanation: "Recombination rate $R$ increases as carrier concentrations rise ($R \\propto n \\cdot p$), quickly establishing dynamic thermal equilibrium ($G = R$) with $n = p = n_i \\approx 10^{10}\\text{ cm}^{-3}$."
    },
    {
      question: "In Silicon, why do conduction electrons have roughly $3\\times$ higher mobility ($\\mu_n \\approx 1400$) than valence holes ($\\mu_p \\approx 450$)?",
      options: [
        "Electrons carry $3\\times$ more electrical charge than holes.",
        "Holes are blocked by the band gap.",
        "Conduction electrons travel freely through delocalized highway states, whereas hole motion requires bound valence electrons to hop sequentially from bond to bond.",
        "Holes only move when light shines on the crystal."
      ],
      correctIndex: 2,
      hint: "Compare driving down an open upper highway deck vs. a row of parked cars moving forward one empty spot at a time.",
      explanation: "Both carry the exact same charge magnitude $q$, but conduction-band electrons have a lighter effective mass and smoother transport than valence bond-hopping holes—making NMOS transistors intrinsically faster than PMOS!"
    }
  ],
  mount(root) {
    const canvas = root.querySelector("#crystalCanvas");
    const ctx = canvas.getContext("2d");
    const tempSlider = root.querySelector("#crysTemp");
    const tempLabel = root.querySelector("#crysTempLabel");
    const photonBtn = root.querySelector("#photonBtn");
    const efieldBtn = root.querySelector("#efieldBtn");
    const narrativeEl = root.querySelector("#crysNarrative");
    const statsEl = root.querySelector("#crysStats");

    const COLS = 5;
    const ROWS = 3;

    let tempK = 300;
    let lightOn = false;
    let efieldOn = true;
    let rafId = null;

    let electrons = [];
    let holes = [];
    let flashes = []; // { x, y, life, type: 'gen' | 'rec' }

    function targetPairs() {
      const thermal = tempK === 0 ? 0 : Math.max(1, Math.round((tempK / 600) * 6));
      const optical = lightOn ? 4 : 0;
      return Math.min(10, thermal + optical);
    }

    function spawnPair(W, H) {
      const col = Math.floor(Math.random() * COLS);
      const row = Math.floor(Math.random() * ROWS);
      holes.push({ col, row, hopTick: Math.floor(Math.random() * 25) });
      electrons.push({
        x: (col + 0.5) / COLS,
        y: (row + 0.35) / ROWS,
        vx: (Math.random() - 0.5) * 0.007,
        vy: (Math.random() - 0.5) * 0.005
      });
      if (W && H) {
        flashes.push({ x: (col + 0.5) * (W / COLS), y: (row + 0.5) * (H / ROWS), life: 1.0, type: "gen" });
      }
    }

    function recombineOne(W, H) {
      if (electrons.length === 0 || holes.length === 0) return;
      const h = holes.pop();
      electrons.pop();
      if (W && H) {
        flashes.push({ x: (h.col + 0.5) * (W / COLS), y: (h.row + 0.5) * (H / ROWS), life: 1.0, type: "rec" });
      }
    }

    function syncUI() {
      if (tempK === 0) tempLabel.textContent = "0 K (Abs Zero)";
      else if (tempK === 300) tempLabel.textContent = "300 K (Room)";
      else if (tempK >= 500) tempLabel.textContent = `${tempK} K (Hot)`;
      else tempLabel.textContent = `${tempK} K`;

      photonBtn.textContent = lightOn ? "☀ Light Beam: ON" : "☀ Light Beam: OFF";
      photonBtn.classList.toggle("active", lightOn);

      efieldBtn.textContent = efieldOn ? "⚡ E-Field: Right →" : "⚡ E-Field: OFF";
      efieldBtn.classList.toggle("active", efieldOn);

      const n = targetPairs();
      statsEl.textContent = `n = p = ${n} pair${n === 1 ? "" : "s"}`;

      if (tempK === 0 && !lightOn) {
        narrativeEl.textContent = "0 K in the dark: zero thermal or photon energy—100% of covalent bonds remain locked.";
      } else if (lightOn) {
        narrativeEl.textContent = "Photogeneration active: incoming photons (hv ≥ 1.12 eV) snap extra covalent bonds!";
      } else if (!efieldOn) {
        narrativeEl.textContent = "E-Field OFF: thermal generation & recombination balance (G = R) with random carrier diffusion.";
      } else {
        narrativeEl.textContent = "E-Field Right →: fast electrons drift left (3× mobility) while valence holes hop right!";
      }
    }

    function palette() {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      return {
        fg: isLight ? "#0f172a" : "rgba(241, 245, 249, 0.88)",
        muted: isLight ? "#5b6b82" : "rgba(218, 226, 236, 0.54)",
        border: isLight ? "rgba(15, 23, 42, 0.15)" : "rgba(255, 255, 255, 0.10)",
        atom: isLight ? "#334155" : "#2d3442",
        bond: isLight ? "rgba(100, 116, 139, 0.30)" : "rgba(255, 255, 255, 0.12)",
        boundE: isLight ? "rgba(71, 85, 105, 0.55)" : "rgba(218, 226, 236, 0.36)",
        electron: isLight ? "#0369a1" : "#7cc4e8",
        hole: isLight ? "#b45309" : "#e5b567",
        recFlash: isLight ? "rgba(21, 128, 61, 0.45)" : "rgba(123, 203, 160, 0.45)",
        genFlash: isLight ? "rgba(180, 83, 9, 0.45)" : "rgba(229, 181, 103, 0.45)",
        beam: isLight ? "rgba(180, 83, 9, 0.06)" : "rgba(229, 181, 103, 0.06)"
      };
    }

    tempSlider.addEventListener("input", e => {
      tempK = parseInt(e.target.value, 10);
      syncUI();
    });

    photonBtn.addEventListener("click", () => {
      lightOn = !lightOn;
      syncUI();
    });

    efieldBtn.addEventListener("click", () => {
      efieldOn = !efieldOn;
      syncUI();
    });

    let tick = 0;
    function frame() {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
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
        const c = palette();
        ctx.clearRect(0, 0, W, H);

        if (lightOn) {
          ctx.fillStyle = c.beam;
          ctx.fillRect(0, 0, W, H);
        }

        // Balance live carriers toward targetPairs + occasional G=R turnover
        tick++;
        const want = targetPairs();
        if (electrons.length < want) spawnPair(W, H);
        else if (electrons.length > want) recombineOne(W, H);
        else if (want > 0 && tick % 95 === 0) {
          recombineOne(W, H);
          spawnPair(W, H);
        }

        const cellW = W / COLS;
        const cellH = H / ROWS;
        const jiggle = (tempK / 600) * 2.4;

        // Draw Covalent Bonds + Paired Bound Electrons
        ctx.strokeStyle = c.bond;
        ctx.lineWidth = 3.5;
        for (let r = 0; r < ROWS; r++) {
          for (let col = 0; col < COLS; col++) {
            const cx = (col + 0.5) * cellW;
            const cy = (r + 0.5) * cellH;

            ctx.beginPath();
            ctx.moveTo(cx, cy - 5);
            ctx.lineTo(cx + cellW, cy - 5);
            ctx.moveTo(cx, cy + 5);
            ctx.lineTo(cx + cellW, cy + 5);
            ctx.moveTo(cx - 5, cy);
            ctx.lineTo(cx - 5, cy + cellH);
            ctx.moveTo(cx + 5, cy);
            ctx.lineTo(cx + 5, cy + cellH);
            ctx.stroke();

            // Bound valence electron dots on horizontal bond
            ctx.fillStyle = c.boundE;
            ctx.beginPath();
            ctx.arc(cx + cellW * 0.45, cy - 5, 3, 0, Math.PI * 2);
            ctx.arc(cx + cellW * 0.55, cy + 5, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Draw Generation / Recombination rings
        flashes = flashes.filter(f => f.life > 0.04);
        flashes.forEach(f => {
          ctx.beginPath();
          ctx.arc(f.x, f.y, 20 + (1 - f.life) * 22, 0, Math.PI * 2);
          ctx.strokeStyle = f.type === "gen" ? c.genFlash : c.recFlash;
          ctx.lineWidth = 2 * f.life;
          ctx.stroke();
          f.life -= 0.035;
        });

        // Draw Si Atom Cores (+4)
        for (let r = 0; r < ROWS; r++) {
          for (let col = 0; col < COLS; col++) {
            const jx = Math.sin(tick * 0.14 + r * 2 + col) * jiggle;
            const jy = Math.cos(tick * 0.12 + col * 2) * jiggle;
            const cx = (col + 0.5) * cellW + jx;
            const cy = (r + 0.5) * cellH + jy;

            ctx.beginPath();
            ctx.arc(cx, cy, 18, 0, Math.PI * 2);
            ctx.fillStyle = c.atom;
            ctx.fill();
            ctx.strokeStyle = c.border;
            ctx.lineWidth = 1.5;
            ctx.stroke();

            ctx.font = "600 11.5px 'JetBrains Mono', monospace";
            ctx.fillStyle = "rgba(241, 245, 249, 0.88)";
            ctx.textAlign = "center";
            ctx.fillText("Si", cx, cy + 4);
          }
        }
        ctx.textAlign = "left";

        // Update & Draw Holes (slower bond-by-bond hopping with E-field -> right)
        holes.forEach(h => {
          h.hopTick++;
          if (h.hopTick >= 38) {
            h.hopTick = 0;
            if (efieldOn) h.col = (h.col + 1) % COLS;
            else h.col = (h.col + (Math.random() < 0.5 ? 1 : -1) + COLS) % COLS;
          }
          const hx = (h.col + 0.5) * cellW + cellW * 0.34;
          const hy = (h.row + 0.5) * cellH - 5;
          ctx.beginPath();
          ctx.arc(hx, hy, 6.2, 0, Math.PI * 2);
          ctx.strokeStyle = c.hole;
          ctx.lineWidth = 2.4;
          ctx.stroke();
        });

        // Update & Draw Free Conduction Electrons (3x faster glide opposite E-field -> left)
        electrons.forEach(e => {
          const speedX = efieldOn ? -0.0068 : e.vx;
          e.x = (e.x + speedX + 1) % 1;
          e.y = Math.min(0.92, Math.max(0.08, e.y + e.vy));
          if (e.y <= 0.09 || e.y >= 0.91) e.vy *= -1;

          ctx.beginPath();
          ctx.arc(e.x * W, e.y * H, 5.8, 0, Math.PI * 2);
          ctx.fillStyle = c.electron;
          ctx.fill();
        });

        ctx.restore();
      }
      rafId = requestAnimationFrame(frame);
    }

    for (let i = 0; i < targetPairs(); i++) spawnPair(0, 0);
    syncUI();
    rafId = requestAnimationFrame(frame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }
};
