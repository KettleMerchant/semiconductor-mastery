export default {
  readTime: "15 min interactive",
  subtitle: "Why every microchip on Earth is built from a material that is neither a good wire nor a good insulator—and how empty parking spots act like positive particles.",
  html: `
    <div class="section-card">
      <h2>1. Why Computers Need a "Middle" Material</h2>
      <p>Every processor, memory chip, and camera sensor boils down to billions of microscopic <strong>electrical switches</strong>—tiny gates that must flip between <strong>ON</strong> (letting electric current flow) and <strong>OFF</strong> (blocking current completely) billions of times per second with zero moving parts.</p>
      <div class="grid-3">
        <div class="mini-card">
          <h3>⚡ Conductors (Copper)</h3>
          <p><strong>Always ON.</strong> Overflowing with free-roaming electrons. Great for wires, useless as a switch you want to turn off.</p>
        </div>
        <div class="mini-card">
          <h3>✨ Semiconductors (Silicon)</h3>
          <p><strong>Controllable.</strong> Normally blocks almost all current—until nudged by heat, light, impurities, or an electric field.</p>
        </div>
        <div class="mini-card">
          <h3>🧱 Insulators (Glass / SiO₂)</h3>
          <p><strong>Always OFF.</strong> Electrons are locked so tightly in atomic bonds that normal voltages cannot budge them.</p>
        </div>
      </div>
    </div>

    <div class="section-card">
      <h2>2. The Parking Lot, The Highway &amp; The Band Gap</h2>
      <p>Because atoms inside a solid crystal sit packed right next to each other, quantum mechanics merges their allowed electron energies into continuous "floors" called <strong>Energy Bands</strong>, separated by a forbidden zone where no electron is allowed to exist:</p>
      <ul>
        <li><strong>Valence Band ("The Full Parking Lot"):</strong> Electrons here form the glue (chemical bonds) holding neighboring atoms together. When every single spot in a parking lot is bumper-to-bumper full, <em>nobody can drive anywhere</em>—zero net current flows.</li>
        <li><strong>Conduction Band ("The Open Highway"):</strong> An empty upper deck above the parking lot. Any electron promoted up here is free to zip across the crystal and carry electrical current.</li>
        <li><strong>Band Gap ($E_g$):</strong> The minimum energy jump (measured in <strong>electron-volts</strong>, $\\text{eV}$) needed to kick an electron from the Valence Band up to the Conduction Band.</li>
      </ul>

      <div class="sim-box">
        <div class="sim-controls">
          <div class="seg-group" id="matGroup">
            <button class="seg-btn" data-mat="metal">Copper (Metal)</button>
            <button class="seg-btn active" data-mat="semi">Silicon (Semi)</button>
            <button class="seg-btn" data-mat="insulator">Glass (Insulator)</button>
          </div>
          <div class="slider-wrap">
            <label for="tempInput">Temp:</label>
            <input id="tempInput" type="range" min="0" max="600" step="10" value="300" />
            <span id="tempLabel" class="mono" style="min-width: 105px;">300 K (Room)</span>
          </div>
          <button id="batteryBtn" class="seg-btn active" title="Toggle 1V battery electric field">🔋 Battery: ON</button>
        </div>

        <canvas id="bandCanvas" class="sim-canvas" style="height: 270px;"></canvas>

        <div class="sim-readout-bar">
          <span id="simNarrative">Small 1.12 eV gap: room heat kicks a few electrons free, leaving positive holes behind.</span>
          <span id="simCurrent" class="mono" style="color: var(--fg-high); font-weight: 600;">Current: Trickle</span>
        </div>
      </div>

      <div class="callout callout-amber">
        <strong>Try two experiments in the lab above:</strong><br/>
        1. Select <strong>Silicon</strong> and drag Temperature down to <strong>0 K</strong>. Every electron drops back into the parking lot—pure silicon becomes a <em>perfect insulator</em> at absolute zero!<br/>
        2. Raise Temperature to <strong>450 K</strong> and toggle <strong>🔋 Battery: OFF vs. ON</strong>. Without a battery, freed electrons wander randomly in both directions (zero net current). Switching the battery ON creates a directed drift!
      </div>
    </div>

    <div class="section-card">
      <h2>3. Meet the "Hole" ($h^+$): How Empty Space Acts Like a Particle</h2>
      <p>Notice the <strong>amber rings</strong> moving <em>left</em> in Silicon's Valence Band whenever the battery pushes blue electrons <em>right</em>. That empty spot is called a <strong>hole</strong>—and it is one of the most important concepts in semiconductor physics.</p>
      <p>When one electron jumps up to the highway, it leaves behind a vacant bond (a net <strong>positive $+q$ charge</strong> at that atom). When a battery pushes electrons rightward, a neighboring parked electron easily hops right to fill that vacancy—which moves the vacancy one step to the <strong>left</strong>!</p>
      <div class="callout">
        <strong>Mental Shortcut:</strong> Instead of tracking trillions of parked electrons playing musical chairs, physicists track the single empty chair moving in the opposite direction as a positively charged mobile carrier called a <strong>hole ($h^+$)</strong>. Both conduction electrons ($e^-$) and valence holes ($h^+$) add together to carry electric current!
      </div>
    </div>

    <div class="section-card">
      <h2>4. The One Engineering Equation &amp; Numbers to Know</h2>
      <p>How much energy is $1\\text{ eV}$? It is simply the kinetic energy a single electron gains when accelerated across a $1\\text{ V}$ battery. Meanwhile, atoms at temperature $T$ constantly jiggle with an average <strong>thermal energy</strong> of:</p>
      $$E_{\\text{thermal}} = k_B T \\approx 0.026\\text{ eV} \\quad (\\text{at room temperature } T = 300\\text{ K})$$
      <p>Compare that tiny $0.026\\text{ eV}$ thermal jiggle against our three materials:</p>
      <ul>
        <li><strong>Copper ($E_g = 0\\text{ eV}$):</strong> Bands overlap. Every atom donates a free electron effortlessly ($\\sim 8.5 \\times 10^{22}$ free electrons per $\\text{cm}^3$), even at $0\\text{ K}$.</li>
        <li><strong>Silicon ($E_g = 1.12\\text{ eV}$):</strong> $1.12\\text{ eV}$ is about $43\\times$ larger than the average $0.026\\text{ eV}$ kick. Only the rare, statistical "tail" of extra-energetic atomic collisions breaks a bond—freeing roughly <strong>1 electron per trillion silicon atoms</strong> at room temperature!</li>
        <li><strong>Glass / $\\text{SiO}_2$ ($E_g \\approx 9.0\\text{ eV}$):</strong> Nearly $350\\times$ larger than thermal energy. Practically zero electrons ever cross the gap. (Fun preview: engineers grow ultra-thin layers of $\\text{SiO}_2$ glass <em>directly on top of silicon</em> to insulate transistor gates!)</li>
      </ul>
    </div>
  `,
  resources: [
    {
      type: "video",
      title: "How Does a Transistor Work?",
      source: "Veritasium · YouTube",
      meta: "Watch 0:00–3:15",
      url: "https://www.youtube.com/watch?v=IcrBqCFLHIY",
      why: "Best visual animation of pure silicon crystals, thermal electron excitation, and how moving vacancies ('holes') carry positive current."
    },
    {
      type: "video",
      title: "How Semiconductors Work",
      source: "Ben Eater · YouTube",
      meta: "Beginner Friendly",
      url: "https://www.youtube.com/watch?v=33vbFFFn04k",
      why: "Crystal-clear electronics walkthrough building from atomic shells and silicon conductivity up toward real devices."
    },
    {
      type: "video",
      title: "Energy Bands in Solids (Conductors, Insulators & Semiconductors)",
      source: "All About Electronics · YouTube",
      meta: "12 min lecture",
      url: "https://www.youtube.com/results?search_query=All+About+Electronics+Energy+Bands+in+Solids",
      why: "Focused engineering breakdown of Valence Band, Conduction Band, overlapping metal bands, and electron-volt band gaps."
    },
    {
      type: "course",
      title: "Semiconductor Fundamentals (Unit 1: Energy Bands)",
      source: "Purdue University (Prof. Mark Lundstrom) · nanoHUB-U",
      meta: "Free Self-Paced Course",
      url: "https://nanohub.org/courses/sfun",
      why: "Gold-standard device-physics primer taught with physical intuition rather than heavy quantum math."
    },
    {
      type: "course",
      title: "6.012 Microelectronic Devices and Circuits",
      source: "MIT OpenCourseWare",
      meta: "Full MIT Lecture Notes",
      url: "https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/",
      why: "MIT's foundational microelectronics course with complete PDF lecture notes and problem sets from silicon physics to CMOS."
    },
    {
      type: "course",
      title: "Semiconductor Physics",
      source: "University of Colorado Boulder · Coursera",
      meta: "Free to Audit",
      url: "https://www.coursera.org/learn/semiconductor-physics",
      why: "Structured university video modules covering Week 1 energy band structures, carrier excitation, and solids."
    }
  ],
  quiz: [
    {
      question: "What happens to pure (undoped) Silicon if you cool it all the way down to Absolute Zero ($0\\text{ K}$)?",
      options: [
        "It becomes a superconductor with zero resistance.",
        "It behaves like an insulator because no electrons have enough thermal energy to cross the $1.12\\text{ eV}$ band gap.",
        "Its band gap shrinks to $0\\text{ eV}$ like Copper.",
        "Only holes flow, while electrons freeze."
      ],
      correctIndex: 1,
      hint: "Drag the Temperature slider to 0 K on Silicon in the simulator above—where are all the electrons sitting?",
      explanation: "At $0\\text{ K}$, thermal jiggling stops ($k_B T = 0$). Every valence spot is 100% full and the conduction highway is 100% empty, so zero current can flow."
    },
    {
      question: "When heat breaks a bond in pure Silicon and kicks 1 electron into the Conduction Band, how many mobile charge carriers are created?",
      options: [
        "1 carrier (just the free electron).",
        "2 carriers: 1 negative free electron in the Conduction Band AND 1 positive hole in the Valence Band.",
        "0 carriers unless the temperature exceeds $1000\\text{ K}$.",
        "4 carriers because Silicon has 4 bonds."
      ],
      correctIndex: 1,
      hint: "Look at what gets left behind in the Valence Band when an electron jumps up.",
      explanation: "Thermal generation always creates electron-hole pairs! The freed electron moves in the Conduction Band while neighboring valence electrons hop into the empty spot (the hole), allowing both to carry current."
    },
    {
      question: "Heat clearly turns Silicon from an insulator into a conductor. Why don't computer chips switch their billions of transistors ON and OFF using tiny heaters?",
      options: [
        "Silicon melts at $350\\text{ K}$.",
        "Heating and cooling takes milliseconds (way too slow for gigahertz speeds), wastes huge energy, and spreads uncontrollably to neighboring transistors nanometers away.",
        "Heated electrons only move backward.",
        "Heat destroys the band gap permanently."
      ],
      correctIndex: 1,
      hint: "Think about speed (billions of switches per second) and keeping heat confined to a 10-nanometer spot!",
      explanation: "Thermal switching is millions of times too slow and leaks heat everywhere. Instead, engineers pre-load silicon with trace impurities ('doping', Day 5) and switch channels in picoseconds using clean electric fields ('MOSFETs', Day 11)!"
    }
  ],
  mount(root) {
    const MATERIALS = {
      metal: {
        gapEv: 0,
        gapPx: 0,
        overlap: true,
        narrative: (_, bat) => bat
          ? "Zero band gap (bands overlap): massive sea of free electrons drifts steadily under battery voltage."
          : "Battery OFF: Copper still teems with free electrons, but they zip randomly with zero net current."
      },
      semi: {
        gapEv: 1.12,
        gapPx: 54,
        overlap: false,
        narrative: (T, bat) => {
          if (T === 0) return "0 K (Absolute Zero): every electron is locked in valence bonds. Pure Silicon acts as an insulator!";
          if (!bat) return `${T} K, Battery OFF: heat frees electron-hole pairs, but random thermal motion cancels out to zero net current.`;
          return T <= 330
            ? "1.12 eV gap + Battery ON: electrons drift right on the highway while holes hop left in the valence band!"
            : "High heat shakes loose many more electron-hole pairs—Silicon's conductivity rises sharply with temperature!";
        }
      },
      insulator: {
        gapEv: 9.0,
        gapPx: 130,
        overlap: false,
        narrative: () => "Huge ~9.0 eV band gap: even at 600 K, thermal kicks (0.05 eV) cannot bridge the gap. Zero current."
      }
    };

    let matKey = "semi";
    let tempK = 300;
    let batteryOn = true;
    let rafId = null;

    const canvas = root.querySelector("#bandCanvas");
    const ctx = canvas.getContext("2d");
    const tempInput = root.querySelector("#tempInput");
    const tempLabel = root.querySelector("#tempLabel");
    const batteryBtn = root.querySelector("#batteryBtn");
    const narrativeEl = root.querySelector("#simNarrative");
    const currentEl = root.querySelector("#simCurrent");
    const matBtns = root.querySelectorAll("#matGroup .seg-btn");

    let electrons = [];
    let holes = [];
    let parked = [];

    function carrierCount() {
      if (matKey === "metal") return 22;
      if (matKey === "insulator" || tempK === 0) return 0;
      return Math.max(1, Math.round((tempK / 600) * 12));
    }

    function rebuild() {
      const n = carrierCount();
      electrons = [];
      holes = [];
      parked = [];

      for (let i = 0; i < n; i++) {
        electrons.push({
          x: Math.random(),
          y: Math.random(),
          vx: (Math.random() - 0.5) * 0.008,
          phase: Math.random() * Math.PI * 2
        });
        if (matKey === "semi") {
          holes.push({
            x: Math.random(),
            y: 0.2 + Math.random() * 0.6,
            vx: (Math.random() - 0.5) * 0.006
          });
        }
      }

      const pCount = matKey === "metal" ? 12 : Math.max(5, 16 - n);
      for (let i = 0; i < pCount; i++) {
        parked.push({
          x: (i + 0.5) / pCount,
          y: 0.25 + (i % 2) * 0.45,
          phase: i * 1.4
        });
      }
    }

    function syncUI() {
      if (tempK === 0) tempLabel.textContent = "0 K (Abs Zero)";
      else if (tempK >= 290 && tempK <= 310) tempLabel.textContent = `${tempK} K (Room)`;
      else if (tempK >= 500) tempLabel.textContent = `${tempK} K (Hot)`;
      else tempLabel.textContent = `${tempK} K`;

      batteryBtn.textContent = batteryOn ? "🔋 Battery: ON" : "🔋 Battery: OFF";
      batteryBtn.classList.toggle("active", batteryOn);

      narrativeEl.textContent = MATERIALS[matKey].narrative(tempK, batteryOn);

      if (!batteryOn) {
        currentEl.textContent = "Net Current: 0 A (No Voltage)";
      } else if (matKey === "metal") {
        currentEl.textContent = "Net Current: Very High";
      } else if (matKey === "insulator" || tempK === 0) {
        currentEl.textContent = "Net Current: 0 A (Blocked)";
      } else {
        currentEl.textContent = `Net Current: ${tempK <= 330 ? "Small" : "Moderate"} (${electrons.length} e⁻/h⁺ pairs)`;
      }

      matBtns.forEach(b => b.classList.toggle("active", b.dataset.mat === matKey));
    }

    matBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        matKey = btn.dataset.mat;
        rebuild();
        syncUI();
      });
    });

    tempInput.addEventListener("input", e => {
      tempK = parseInt(e.target.value, 10);
      rebuild();
      syncUI();
    });

    batteryBtn.addEventListener("click", () => {
      batteryOn = !batteryOn;
      syncUI();
    });

    function palette() {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      return {
        fg: isLight ? "#0f172a" : "rgba(241, 245, 249, 0.88)",
        muted: isLight ? "#5b6b82" : "rgba(218, 226, 236, 0.54)",
        border: isLight ? "rgba(15, 23, 42, 0.14)" : "rgba(255, 255, 255, 0.09)",
        card: isLight ? "#ffffff" : "#1f232b",
        cbFill: isLight ? "rgba(3, 105, 161, 0.08)" : "rgba(124, 196, 232, 0.10)",
        vbFill: isLight ? "rgba(100, 116, 139, 0.10)" : "rgba(148, 163, 184, 0.09)",
        electron: isLight ? "#0369a1" : "#7cc4e8",
        hole: isLight ? "#b45309" : "#e5b567",
        gapLine: isLight ? "rgba(185, 28, 28, 0.45)" : "rgba(229, 140, 138, 0.52)"
      };
    }

    let t = 0;
    function frame() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0) {
        const targetW = Math.round(rect.width * dpr);
        const targetH = Math.round(rect.height * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }
        ctx.save();
        ctx.scale(dpr, dpr);

        const W = rect.width;
        const H = rect.height;
        const c = palette();
        ctx.clearRect(0, 0, W, H);

        const mat = MATERIALS[matKey];
        const pad = 12;
        const bw = W - pad * 2;
        const cbTop = 16;
        const vbBottom = H - 16;
        let cbH, vbH;

        if (mat.overlap) {
          cbH = 116;
          vbH = 116;
        } else {
          const each = Math.max(42, (vbBottom - cbTop - mat.gapPx) / 2);
          cbH = each;
          vbH = each;
        }
        const cbBottom = cbTop + cbH;
        const vbTop = vbBottom - vbH;

        // Conduction Band
        ctx.fillStyle = c.cbFill;
        ctx.strokeStyle = c.border;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(pad, cbTop, bw, cbH, 8);
        ctx.fill();
        ctx.stroke();

        // Valence Band
        ctx.fillStyle = c.vbFill;
        ctx.beginPath();
        ctx.roundRect(pad, vbTop, bw, vbH, 8);
        ctx.fill();
        ctx.stroke();

        // Titles
        ctx.font = "600 12.5px Inter, system-ui, sans-serif";
        ctx.fillStyle = c.fg;
        ctx.fillText(
          batteryOn
            ? "Conduction Band (Highway — Electric Field pushes e⁻ →)"
            : "Conduction Band (Highway — No Electric Field, random motion)",
          pad + 12,
          cbTop + 19
        );
        ctx.fillText("Valence Band (Atomic Bonds — Holes h⁺ hop ← when Battery ON)", pad + 12, vbBottom - 11);

        // Band gap annotation
        if (mat.overlap) {
          ctx.font = "500 12px Inter, system-ui, sans-serif";
          ctx.fillStyle = c.muted;
          ctx.fillText("Overlapping Bands (0 eV gap)", pad + 12, (cbBottom + vbTop) / 2 + 4);
        } else {
          const midY = (cbBottom + vbTop) / 2;
          ctx.strokeStyle = c.gapLine;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(W / 2, cbBottom + 4);
          ctx.lineTo(W / 2, vbTop - 4);
          ctx.stroke();
          ctx.setLineDash([]);

          const txt = `Forbidden Band Gap: ${mat.gapEv} eV`;
          ctx.font = "600 12px 'JetBrains Mono', monospace";
          const tw = ctx.measureText(txt).width;
          ctx.fillStyle = c.card;
          ctx.fillRect(W / 2 - tw / 2 - 10, midY - 11, tw + 20, 22);
          ctx.strokeStyle = c.border;
          ctx.strokeRect(W / 2 - tw / 2 - 10, midY - 11, tw + 20, 22);
          ctx.fillStyle = c.fg;
          ctx.fillText(txt, W / 2 - tw / 2, midY + 4);
        }

        t += 0.06;
        const jiggle = (tempK / 600) * 3.4;

        // Parked valence electrons
        parked.forEach(p => {
          const px = pad + 24 + p.x * (bw - 48) + Math.sin(t * 3 + p.phase) * jiggle;
          const py = vbTop + 14 + p.y * Math.max(12, vbH - 34) + Math.cos(t * 2.6 + p.phase) * jiggle;
          ctx.beginPath();
          ctx.arc(px, py, 5, 0, Math.PI * 2);
          ctx.fillStyle = c.muted;
          ctx.fill();
        });

        // Holes
        const driftH = batteryOn ? -0.0042 : 0;
        holes.forEach(h => {
          h.x += batteryOn ? driftH : h.vx * (0.4 + tempK / 400);
          if (h.x < 0) h.x += 1;
          if (h.x > 1) h.x -= 1;
          const hx = pad + 18 + h.x * (bw - 36);
          const hy = vbTop + 14 + h.y * Math.max(12, vbH - 34);
          ctx.beginPath();
          ctx.arc(hx, hy, 6, 0, Math.PI * 2);
          ctx.strokeStyle = c.hole;
          ctx.lineWidth = 2.2;
          ctx.stroke();
        });

        // Free conduction electrons
        const driftE = batteryOn ? 0.0062 : 0;
        electrons.forEach(e => {
          e.x += batteryOn ? driftE : e.vx * (0.5 + tempK / 350);
          if (e.x > 1) e.x -= 1;
          if (e.x < 0) e.x += 1;
          const ex = pad + 18 + e.x * (bw - 36);
          const ey = cbTop + 28 + e.y * Math.max(12, cbH - 40) + Math.sin(t * 2.2 + e.phase) * 1.6;
          ctx.beginPath();
          ctx.arc(ex, ey, 6, 0, Math.PI * 2);
          ctx.fillStyle = c.electron;
          ctx.fill();
        });

        ctx.restore();
      }
      rafId = requestAnimationFrame(frame);
    }

    rebuild();
    syncUI();
    rafId = requestAnimationFrame(frame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }
};
