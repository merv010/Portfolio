"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

// ─── Edit these values to update the About section ──────────────────────────
const bio = [
  "I'm a Mechatronics Engineering graduate from Istanbul who found herself fascinated by the tiny world — semiconductors, microchips, RF signals, and the elegant physics that make modern electronics possible.",
  "Currently studying MSc Microelectronics and Microsystems, I'm building deep expertise in CMOS design, VLSI, MEMS, and digital signal processing while tinkering with FPGA boards and PCB layouts on the side.",
  "Beyond the circuits: I'm drawn to aviation technology, robotics, automation, and the crossroads where embedded intelligence meets the real world. When I'm not in the lab or debugging VHDL code, you'll find me with a camera or a good cup of coffee.",
];

const currently = [
  { label: "Learning",    value: "CMOS & VLSI design fundamentals" },
  { label: "Building",    value: "Class D audio amplifier PCB" },
  { label: "Exploring",   value: "FPGA-accelerated signal processing" },
  { label: "Reading",     value: "Razavi's Design of Analog CMOS ICs" },
  { label: "Listening to", value: "Brian Eno while soldering at midnight" },
];

const interests = [
  "✈️ Aviation & ADS-B",
  "⚡ FPGA / VHDL",
  "📡 RF & Microwave",
  "🤖 Robotics",
  "📷 Photography",
  "☕ Specialty Coffee",
  "🔊 Audio Electronics",
  "🛰️ Embedded AI",
];
// ─────────────────────────────────────────────────────────────────────────────

export default function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        label="01 — About"
        title="Nice to meet you."
        subtitle="A little bit about who I am and what drives me."
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
        {/* ── Bio column ── */}
        <div className="lg:col-span-3 space-y-5">
          {bio.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="text-base leading-relaxed"
              style={{ color: "var(--ink-muted)" }}
            >
              {para}
            </motion.p>
          ))}

          {/* Interests pills */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.35 }}
            className="flex flex-wrap gap-2 pt-4"
          >
            {interests.map((item) => (
              <span
                key={item}
                className="text-sm px-3 py-1 rounded-full font-sans"
                style={{
                  backgroundColor: "var(--card)",
                  color: "var(--ink-muted)",
                  border: "1px solid var(--border)",
                }}
              >
                {item}
              </span>
            ))}
          </motion.div>
        </div>

        {/* ── Currently card ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-2"
        >
          <div
            className="rounded-2xl p-6 h-full"
            style={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            {/* Card header */}
            <div className="flex items-center gap-2 mb-5">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: "var(--accent)" }}
                aria-hidden="true"
              />
              <span
                className="text-xs font-sans font-semibold tracking-wider uppercase"
                style={{ color: "var(--accent)" }}
              >
                Currently
              </span>
            </div>

            <ul className="space-y-4">
              {currently.map(({ label, value }) => (
                <li key={label}>
                  <p
                    className="text-xs font-sans uppercase tracking-wider mb-0.5"
                    style={{ color: "var(--ink-faint)" }}
                  >
                    {label}
                  </p>
                  <p
                    className="text-sm leading-snug"
                    style={{ color: "var(--ink)" }}
                  >
                    {value}
                  </p>
                </li>
              ))}
            </ul>

            {/* CV link */}
            <a
              href="/cv-merve.pdf"
              download
              className="inline-flex items-center gap-2 mt-6 text-sm font-sans font-medium transition-colors"
              style={{ color: "var(--accent)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-light)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--accent)")}
            >
              {/* Down arrow icon */}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M7 2v8M3 7l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Download CV
            </a>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
