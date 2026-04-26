// ─── Projects Data ─────────────────────────────────────────────────────────────
// Edit this file to update the projects section.
// Each project appears as a card in the Projects section.

export type Project = {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  tools: string[];
  image?: string;            // path relative to /public, e.g. "/projects/robot.jpg"
  githubUrl?: string;
  liveUrl?: string;
  status: "completed" | "ongoing" | "archived";
  year: string;
};

export const projects: Project[] = [
  {
    id: "solar-robot",
    title: "Solar Panel Cleaning Robot",
    shortDescription:
      "Autonomous wheeled robot that detects and cleans dust from solar panels using sensors and motor control.",
    fullDescription:
      "Designed and built a mechatronic system for autonomous solar panel maintenance. The robot uses IR sensors for edge detection, a microcontroller (Arduino-based) for motor actuation, and a brush/suction mechanism for dust removal. The project involved mechanical design, embedded firmware, and power electronics.",
    tags: ["Robotics", "Mechatronics", "Embedded"],
    tools: ["Arduino", "C/C++", "SolidWorks", "L298N Motor Driver"],
    image: "/projects/placeholder.svg",
    status: "completed",
    year: "2023",
  },
  {
    id: "fpga-synth",
    title: "FPGA Music Synthesizer",
    shortDescription:
      "Real-time music synthesizer implemented in VHDL on a Nexys A7 FPGA board with PWM audio output.",
    fullDescription:
      "Implemented a polyphonic music synthesizer from scratch in VHDL on the Digilent Nexys A7 board. The design includes a frequency divider, waveform generator (sine, square, sawtooth), MIDI-like note sequencer, and a PWM DAC for audio output. Synthesized and simulated using Vivado.",
    tags: ["FPGA", "VHDL", "Digital Design"],
    tools: ["VHDL", "Vivado", "Nexys A7", "PWM Audio"],
    image: "/projects/placeholder.svg",
    githubUrl: "#",
    status: "completed",
    year: "2024",
  },
  {
    id: "wilkinson-divider",
    title: "Wilkinson Power Divider",
    shortDescription:
      "RF power divider designed and simulated at 2.4 GHz for wireless communication applications.",
    fullDescription:
      "Designed a 2-way Wilkinson power divider operating at 2.4 GHz using microstrip transmission lines on FR4 substrate. The design was simulated in ADS (Advanced Design System) and optimized for equal power splitting, high isolation, and matched port impedances. S-parameter analysis confirmed excellent performance.",
    tags: ["RF Design", "Microelectronics", "Simulation"],
    tools: ["ADS", "Microstrip", "FR4", "S-Parameters"],
    image: "/projects/placeholder.svg",
    status: "completed",
    year: "2024",
  },
  {
    id: "5g-streaming",
    title: "5G SA Video Streaming",
    shortDescription:
      "End-to-end 5G Standalone video streaming experiment using OpenAirInterface software stack.",
    fullDescription:
      "Set up a 5G Standalone (SA) testbed using OpenAirInterface (OAI) gNB and core network on Ubuntu. Streamed live video over the 5G data plane using FFmpeg and VLC. Analyzed throughput, latency, and packet loss. Explored PDCP, RLC, and MAC layer behavior during streaming sessions.",
    tags: ["5G", "Networking", "Linux"],
    tools: ["OpenAirInterface", "FFmpeg", "VLC", "Ubuntu", "Wireshark"],
    image: "/projects/placeholder.svg",
    githubUrl: "#",
    status: "completed",
    year: "2024",
  },
  {
    id: "class-d-amp",
    title: "Class D Audio Amplifier PCB",
    shortDescription:
      "High-efficiency switching audio amplifier designed and fabricated as a two-layer PCB.",
    fullDescription:
      "Designed a Class D audio power amplifier from schematic to PCB layout. The design features a PWM modulator, gate drivers, full H-bridge MOSFET output stage, and LC output filter. Schematic captured in KiCad, PCB routed with careful power plane management and EMI considerations. Tested with music playback at various power levels.",
    tags: ["PCB Design", "Power Electronics", "Audio"],
    tools: ["KiCad", "SPICE", "Oscilloscope", "MOSFETs", "LC Filter"],
    image: "/projects/placeholder.svg",
    status: "ongoing",
    year: "2025",
  },
  {
    id: "matlab-compression",
    title: "MATLAB Image Compression Lab",
    shortDescription:
      "Implemented DCT-based image compression (JPEG-like) and evaluated PSNR vs compression ratio trade-offs.",
    fullDescription:
      "Developed a MATLAB script implementing the discrete cosine transform (DCT) for block-based image compression, mimicking JPEG compression stages: 8×8 DCT, quantization matrix application, and zigzag encoding. Compared PSNR and SSIM metrics across compression levels and visualised block artefacts at high compression ratios.",
    tags: ["DSP", "MATLAB", "Image Processing"],
    tools: ["MATLAB", "DCT", "PSNR", "SSIM"],
    image: "/projects/placeholder.svg",
    status: "completed",
    year: "2024",
  },
];
