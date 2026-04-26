// ─── Current Work Data ─────────────────────────────────────────────────────────
// Edit this file to update the "What I'm Working On" section.

export type WorkItem = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  status: "active" | "exploring" | "paused";
  emoji: string;
};

export const currentWork: WorkItem[] = [
  {
    id: "msc-coursework",
    title: "MSc Microelectronics & Microsystems",
    description:
      "Deep-diving into CMOS design, VLSI, MEMS, RF microelectronics, and digital signal processing. Building a strong foundation in semiconductor device physics.",
    tags: ["CMOS", "VLSI", "MEMS", "RF", "DSP"],
    status: "active",
    emoji: "🔬",
  },
  {
    id: "class-d-pcb",
    title: "Class D Amplifier PCB",
    description:
      "Finishing the layout and ordering the first prototype. Focused on switching noise suppression, thermal management, and gate driver tuning.",
    tags: ["PCB", "KiCad", "Power Electronics", "Audio"],
    status: "active",
    emoji: "🔊",
  },
  {
    id: "fpga-vhdl",
    title: "FPGA / VHDL Experiments",
    description:
      "Exploring digital system design with Vivado. Currently implementing a simple RISC processor and experimenting with hardware accelerators.",
    tags: ["FPGA", "VHDL", "Vivado", "Digital Logic"],
    status: "active",
    emoji: "⚡",
  },
  {
    id: "5g-oai",
    title: "5G OpenAirInterface Streaming",
    description:
      "Testing end-to-end video quality and latency in a 5G SA testbed. Exploring PHY-layer parameters and their impact on video streaming KPIs.",
    tags: ["5G", "OAI", "Networking", "Linux"],
    status: "exploring",
    emoji: "📡",
  },
  {
    id: "dissertation",
    title: "Dissertation Exploration",
    description:
      "Scoping ideas around FPGA-accelerated signal processing, AI at the edge, and aviation communication systems (ADS-B, VHF DataLink). Very excited about where this leads.",
    tags: ["FPGA", "AI", "Aviation", "Embedded", "Research"],
    status: "exploring",
    emoji: "✈️",
  },
];
