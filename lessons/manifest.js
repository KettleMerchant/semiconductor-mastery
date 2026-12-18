export const PHASES = [
  {
    id: 1,
    short: "Phase 1",
    title: "Atomic & Crystal Foundations",
    dates: "Dec 18 – Dec 21",
    desc: "Energy bands, tetrahedral silicon crystals, covalent bonds, holes, Fermi levels, and carrier drift vs. diffusion."
  },
  {
    id: 2,
    short: "Phase 2",
    title: "Doping & PN Junction Devices",
    dates: "Dec 22 – Dec 26",
    desc: "Parts-per-million N/P doping, the mass-action law, depletion electrostatics, diode rectifiers, solar cells, and LEDs."
  },
  {
    id: 3,
    short: "Phase 3",
    title: "MOSFETs to 2 nm Nanosheets",
    dates: "Dec 27 – Dec 31",
    desc: "MOS capacitors, inversion channels, threshold voltage, I–V curves, short-channel leakage, FinFETs, and GAA nanosheets."
  },
  {
    id: 4,
    short: "Phase 4",
    title: "CMOS Logic, Memory & VLSI",
    dates: "Jan 1 – Jan 5",
    desc: "Zero-idle-power CMOS inverters, logic gates, clocking & CV²f power, SRAM/DRAM/3D NAND memory, and RTL-to-GDSII chip design."
  },
  {
    id: 5,
    short: "Phase 5",
    title: "EUV Nanofabrication & Packaging",
    dates: "Jan 6 – Jan 10",
    desc: "Czochralski wafer growth, ASML EUV lithography, ALD/plasma etching, copper interconnects, CoWoS chiplets, and HBM."
  }
];

export const LESSONS = [
  {
    day: 1, date: "Dec 18", phase: 1, slug: "day-01",
    title: "Conductors, Insulators & The Energy Band Gap",
    summary: "Why microchips need a controllable middle material, how valence & conduction bands work, and how empty spots act as positive holes.",
    topics: ["Band Gap (1.12 eV)", "Valence vs. Conduction", "Holes (h⁺)", "Thermal Energy (kT)"],
    published: true, moduleFile: "day-01.js"
  },
  {
    day: 2, date: "Dec 19", phase: 1, slug: "day-02",
    title: "Inside the Silicon Crystal: Covalent Bonds, Electrons & Holes",
    summary: "Explore Silicon's 4-valence diamond lattice, shared covalent electron pairs, bond breaking, and hole hopping mechanics.",
    topics: ["Diamond Lattice", "4 Valence e⁻", "Bond Generation", "Recombination"],
    published: false, moduleFile: "day-02.js"
  },
  {
    day: 3, date: "Dec 20", phase: 1, slug: "day-03",
    title: "Counting Carriers: Intrinsic Silicon & Fermi Level Intuition",
    summary: "How engineers calculate exact electron and hole densities (nᵢ = 10¹⁰ cm⁻³) using Density of States and the Fermi-Dirac distribution.",
    topics: ["Intrinsic Density nᵢ", "Fermi Level E_F", "Density of States"],
    published: false, moduleFile: "day-03.js"
  },
  {
    day: 4, date: "Dec 21", phase: 1, slug: "day-04",
    title: "How Charge Moves: Drift vs. Diffusion",
    summary: "The two engines of all semiconductor currents: electric-field push (drift mobility) and concentration spreading (diffusion & Einstein relation).",
    topics: ["Drift Mobility μ", "Diffusion Constant D", "Einstein Relation"],
    published: false, moduleFile: "day-04.js"
  },

  {
    day: 5, date: "Dec 22", phase: 2, slug: "day-05",
    title: "Doping Magic: N-Type (Donors) & P-Type (Acceptors)",
    summary: "How substituting 1 phosphorus or boron atom per million silicon atoms boosts conductivity by 100,000× without breaking crystal neutrality.",
    topics: ["Phosphorus Donors", "Boron Acceptors", "Majority/Minority Carriers"],
    published: false, moduleFile: "day-05.js"
  },
  {
    day: 6, date: "Dec 23", phase: 2, slug: "day-06",
    title: "The Mass-Action Law (np = nᵢ²) & Shifting Energy Bands",
    summary: "Why multiplying electron and hole concentrations always equals nᵢ² in equilibrium, and how doping moves the Fermi level.",
    topics: ["np = nᵢ²", "Fermi Shift", "Charge Neutrality"],
    published: false, moduleFile: "day-06.js"
  },
  {
    day: 7, date: "Dec 24", phase: 2, slug: "day-07",
    title: "Birth of the PN Junction: Depletion Zone & Built-In Field",
    summary: "What happens at the border where P-type meets N-type silicon: carrier diffusion, uncovered ions, and the built-in potential barrier.",
    topics: ["Depletion Region", "Uncovered Ions", "Built-in Voltage V_bi"],
    published: false, moduleFile: "day-07.js"
  },
  {
    day: 8, date: "Dec 25", phase: 2, slug: "day-08",
    title: "The Diode Valve: Forward Bias, Reverse Bias & Breakdown",
    summary: "Applying external voltage to shrink or widen the depletion barrier—deriving Shockley's exponential diode equation.",
    topics: ["Forward/Reverse Bias", "Shockley Equation", "Zener & Avalanche"],
    published: false, moduleFile: "day-08.js"
  },
  {
    day: 9, date: "Dec 26", phase: 2, slug: "day-09",
    title: "Light & Silicon: Solar Cells, Photodiodes & LEDs",
    summary: "Turning photons into current (photovoltaics & camera sensors) and current into photons (direct vs. indirect band gap LEDs).",
    topics: ["Photovoltaics", "Direct vs. Indirect Gap", "GaN & GaAs LEDs"],
    published: false, moduleFile: "day-09.js"
  },

  {
    day: 10, date: "Dec 27", phase: 3, slug: "day-10",
    title: "The MOS Capacitor: Controlling Charges Across an Oxide",
    summary: "The heart of modern electronics: using a gate voltage across a thin insulator to accumulate, deplete, and invert silicon's surface.",
    topics: ["Accumulation", "Depletion", "Strong Inversion"],
    published: false, moduleFile: "day-10.js"
  },
  {
    day: 11, date: "Dec 28", phase: 3, slug: "day-11",
    title: "Inside the MOSFET: Source, Drain, Gate & Threshold Voltage",
    summary: "Adding N+ source and drain terminals to a MOS capacitor to create an instant voltage-controlled conducting channel.",
    topics: ["Gate / Source / Drain", "Threshold V_th", "NMOS vs. PMOS"],
    published: false, moduleFile: "day-11.js"
  },
  {
    day: 12, date: "Dec 29", phase: 3, slug: "day-12",
    title: "MOSFET Operating Modes: Cutoff, Linear & Saturation (I–V)",
    summary: "Tracing drain current vs. voltage curves, channel pinch-off, and how transistors act as both digital switches and analog amplifiers.",
    topics: ["Cutoff / Triode", "Pinch-Off & Saturation", "Transconductance"],
    published: false, moduleFile: "day-12.js"
  },
  {
    day: 13, date: "Dec 30", phase: 3, slug: "day-13",
    title: "Why Shrinking Hurts: Short-Channel Effects & Leakage",
    summary: "The 60 mV/decade Boltzmann limit, Drain-Induced Barrier Lowering (DIBL), quantum gate-oxide tunneling, and High-κ metal gates.",
    topics: ["Subthreshold Swing", "DIBL", "High-κ / HfO₂"],
    published: false, moduleFile: "day-13.js"
  },
  {
    day: 14, date: "Dec 31", phase: 3, slug: "day-14",
    title: "Modern 3D Transistors: FinFETs, GAA Nanosheets & CFETs",
    summary: "Why planar MOSFETs hit a wall at 22 nm and how wrapping the gate around 3D fins and stacked nanosheets took chips to 2 nm.",
    topics: ["FinFET (3-Sided Gate)", "GAA Nanosheets", "Backside Power & CFET"],
    published: false, moduleFile: "day-14.js"
  },

  {
    day: 15, date: "Jan 1", phase: 4, slug: "day-15",
    title: "CMOS Magic: Pairing NMOS + PMOS for Zero Idle Power",
    summary: "Why complementary pull-up PMOS and pull-down NMOS networks revolutionized computing by drawing current only while switching.",
    topics: ["CMOS Inverter", "Pull-Up / Pull-Down", "Noise Margins"],
    published: false, moduleFile: "day-15.js"
  },
  {
    day: 16, date: "Jan 2", phase: 4, slug: "day-16",
    title: "Building Logic Gates (NAND, NOR, XOR) & Binary Adders",
    summary: "Wiring series and parallel transistor stacks into universal NAND/NOR gates and constructing a working binary full adder.",
    topics: ["CMOS NAND & NOR", "Boolean Synthesis", "Full Adder Circuit"],
    published: false, moduleFile: "day-16.js"
  },
  {
    day: 17, date: "Jan 3", phase: 4, slug: "day-17",
    title: "Clocks, Flip-Flops, Timing Limits & Chip Power (CV²f)",
    summary: "How synchronous CPUs step through billions of cycles per second, setup/hold timing closure, and why clock frequencies plateaued near 5 GHz.",
    topics: ["D Flip-Flops", "Setup & Hold Time", "P = αCV²f + Static"],
    published: false, moduleFile: "day-17.js"
  },
  {
    day: 18, date: "Jan 4", phase: 4, slug: "day-18",
    title: "How Chips Remember: 6T SRAM, 1T1C DRAM & 3D NAND",
    summary: "Comparing ultra-fast CPU cache (cross-coupled 6T SRAM), main memory capacitor cells (DRAM), and 200+ layer charge-trap 3D NAND SSDs.",
    topics: ["6T SRAM Cache", "1T1C DRAM Refresh", "Floating-Gate / 3D NAND"],
    published: false, moduleFile: "day-18.js"
  },
  {
    day: 19, date: "Jan 5", phase: 4, slug: "day-19",
    title: "Modern VLSI Flow: Verilog RTL → Synthesis → Tapeout",
    summary: "How chip architects turn millions of lines of SystemVerilog into standard-cell layouts, clock trees, DRC/LVS signoff, and GDSII masks.",
    topics: ["RTL & Synthesis", "Place & Route", "GDSII Tapeout"],
    published: false, moduleFile: "day-19.js"
  },

  {
    day: 20, date: "Jan 6", phase: 5, slug: "day-20",
    title: "Quartz Sand to 300 mm Ultrapure Silicon Wafers",
    summary: "Refining quartzite to 99.9999999% (9N) purity and pulling single-crystal boules via the Czochralski method.",
    topics: ["9N Polysilicon", "Czochralski Puller", "300 mm Wafers"],
    published: false, moduleFile: "day-20.js"
  },
  {
    day: 21, date: "Jan 7", phase: 5, slug: "day-21",
    title: "Photolithography: Immersion DUV & ASML's EUV Mirrors",
    summary: "Printing 10 nm features with 193 nm water-immersion lasers and 13.5 nm Extreme Ultraviolet light bounced off tin-plasma droplets.",
    topics: ["Rayleigh Criterion", "193i Multi-Patterning", "13.5 nm EUV & High-NA"],
    published: false, moduleFile: "day-21.js"
  },
  {
    day: 22, date: "Jan 8", phase: 5, slug: "day-22",
    title: "Sculpting Atoms: Oxidation, ALD, Plasma Etch & Ion Implant",
    summary: "Inside the 1,000-step fab loop: growing atomic-layer films, anisotropic reactive-ion etching, ion beam doping, and CMP polishing.",
    topics: ["Atomic Layer Dep (ALD)", "RIE Plasma Etch", "Ion Implantation & CMP"],
    published: false, moduleFile: "day-22.js"
  },
  {
    day: 23, date: "Jan 9", phase: 5, slug: "day-23",
    title: "Copper Interconnects, Chiplets, CoWoS & HBM Packaging",
    summary: "Building 15-story skyscraper copper wiring above transistors (BEOL Dual-Damascene) and stitching AI chiplets on silicon interposers.",
    topics: ["Dual-Damascene Cu", "TSMC CoWoS", "HBM3E & Hybrid Bonding"],
    published: false, moduleFile: "day-23.js"
  },
  {
    day: 24, date: "Jan 10", phase: 5, slug: "day-24",
    title: "Capstone Synthesis: Tracing 1 Bit End-to-End",
    summary: "Follow a single 1+1 addition from software instruction down to electron drift across a 2 nm GAA channel—plus your final mastery challenge.",
    topics: ["Full-Stack Synthesis", "Atoms to Architecture", "Mastery Exam"],
    published: false, moduleFile: "day-24.js"
  }
];
