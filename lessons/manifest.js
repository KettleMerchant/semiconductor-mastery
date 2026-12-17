export const PHASES = [
  { id: 1, title: "Phase 1 · Atomic & Crystal Foundations (Dec 18–21)" },
  { id: 2, title: "Phase 2 · Doping & PN Junction Devices (Dec 22–26)" },
  { id: 3, title: "Phase 3 · MOSFETs to 2 nm Nanosheets (Dec 27–31)" },
  { id: 4, title: "Phase 4 · CMOS Logic, Memory & VLSI (Jan 1–5)" },
  { id: 5, title: "Phase 5 · EUV Nanofabrication & Packaging (Jan 6–10)" }
];

export const LESSONS = [
  { day: 1, date: "Dec 18", phase: 1, slug: "day-01", title: "Conductors, Insulators & The Energy Band Gap", published: true, moduleFile: "day-01.js" },
  { day: 2, date: "Dec 19", phase: 1, slug: "day-02", title: "Inside the Silicon Crystal: Covalent Bonds, Electrons & Holes", published: false, moduleFile: "day-02.js" },
  { day: 3, date: "Dec 20", phase: 1, slug: "day-03", title: "Counting Carriers: Intrinsic Silicon & Fermi Level Intuition", published: false, moduleFile: "day-03.js" },
  { day: 4, date: "Dec 21", phase: 1, slug: "day-04", title: "How Charge Moves: Drift vs. Diffusion", published: false, moduleFile: "day-04.js" },

  { day: 5, date: "Dec 22", phase: 2, slug: "day-05", title: "Doping Magic: N-Type (Donors) & P-Type (Acceptors)", published: false, moduleFile: "day-05.js" },
  { day: 6, date: "Dec 23", phase: 2, slug: "day-06", title: "The Mass-Action Law (np = nᵢ²) & Shifting Energy Bands", published: false, moduleFile: "day-06.js" },
  { day: 7, date: "Dec 24", phase: 2, slug: "day-07", title: "Birth of the PN Junction: Depletion Zone & Built-In Field", published: false, moduleFile: "day-07.js" },
  { day: 8, date: "Dec 25", phase: 2, slug: "day-08", title: "The Diode Valve: Forward Bias, Reverse Bias & Breakdown", published: false, moduleFile: "day-08.js" },
  { day: 9, date: "Dec 26", phase: 2, slug: "day-09", title: "Light & Silicon: Solar Cells, Photodiodes & LEDs", published: false, moduleFile: "day-09.js" },

  { day: 10, date: "Dec 27", phase: 3, slug: "day-10", title: "The MOS Capacitor: Controlling Charges Across an Oxide", published: false, moduleFile: "day-10.js" },
  { day: 11, date: "Dec 28", phase: 3, slug: "day-11", title: "Inside the MOSFET: Source, Drain, Gate & Threshold Voltage", published: false, moduleFile: "day-11.js" },
  { day: 12, date: "Dec 29", phase: 3, slug: "day-12", title: "MOSFET Operating Modes: Cutoff, Linear & Saturation (I–V)", published: false, moduleFile: "day-12.js" },
  { day: 13, date: "Dec 30", phase: 3, slug: "day-13", title: "Why Shrinking Hurts: Short-Channel Effects & Leakage", published: false, moduleFile: "day-13.js" },
  { day: 14, date: "Dec 31", phase: 3, slug: "day-14", title: "Modern 3D Transistors: FinFETs, GAA Nanosheets & CFETs", published: false, moduleFile: "day-14.js" },

  { day: 15, date: "Jan 1", phase: 4, slug: "day-15", title: "CMOS Magic: Pairing NMOS + PMOS for Zero Idle Power", published: false, moduleFile: "day-15.js" },
  { day: 16, date: "Jan 2", phase: 4, slug: "day-16", title: "Building Logic Gates (NAND, NOR, XOR) & Binary Adders", published: false, moduleFile: "day-16.js" },
  { day: 17, date: "Jan 3", phase: 4, slug: "day-17", title: "Clocks, Flip-Flops, Timing Limits & Chip Power (CV²f)", published: false, moduleFile: "day-17.js" },
  { day: 18, date: "Jan 4", phase: 4, slug: "day-18", title: "How Chips Remember: 6T SRAM, 1T1C DRAM & 3D NAND", published: false, moduleFile: "day-18.js" },
  { day: 19, date: "Jan 5", phase: 4, slug: "day-19", title: "Modern VLSI Flow: Verilog RTL → Synthesis → Tapeout", published: false, moduleFile: "day-19.js" },

  { day: 20, date: "Jan 6", phase: 5, slug: "day-20", title: "Quartz Sand to 300 mm Ultrapure Silicon Wafers", published: false, moduleFile: "day-20.js" },
  { day: 21, date: "Jan 7", phase: 5, slug: "day-21", title: "Photolithography: Immersion DUV & ASML's EUV Mirrors", published: false, moduleFile: "day-21.js" },
  { day: 22, date: "Jan 8", phase: 5, slug: "day-22", title: "Sculpting Atoms: Oxidation, ALD, Plasma Etch & Ion Implant", published: false, moduleFile: "day-22.js" },
  { day: 23, date: "Jan 9", phase: 5, slug: "day-23", title: "Copper Interconnects, Chiplets, CoWoS & HBM Packaging", published: false, moduleFile: "day-23.js" },
  { day: 24, date: "Jan 10", phase: 5, slug: "day-24", title: "Capstone Synthesis: Tracing 1 Bit End-to-End", published: false, moduleFile: "day-24.js" }
];
