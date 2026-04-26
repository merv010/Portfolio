"use client";

import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { easeOut, softSpring } from "@/lib/motion";
import {
  CoffeeCup,
  CircuitBoard,
  Camera,
  FPGABoard,
  Notebook,
  Oscilloscope,
  ParallaxObject,
} from "@/components/ui/DeskObjects";

// Rotating subtitles
const subtitles = [
  "Mechatronics Engineer",
  "Microelectronics MSc Student",
  "FPGA / VHDL Enthusiast",
  "PCB Designer",
  "Embedded Systems Explorer",
  "Aviation & Comms Curious",
  "Coffee-Fuelled Builder",
];

function RotatingSubtitle() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % subtitles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={subtitles[index]}
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
        transition={{ duration: 0.28, ease: easeOut }}
        className="inline-block font-sans"
        style={{
          color: "var(--accent)",
          fontSize: "inherit",
        }}
      >
        {subtitles[index]}
      </motion.span>
    </AnimatePresence>
  );
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY       = useTransform(scrollY, [0, 400], [0, 60]);
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <div
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4"
      style={{ backgroundColor: "var(--bg)" }}
    >
      {/* ─── Floating desk objects ── */}
      {/* Top-left: circuit board */}
      <ParallaxObject speed={0.08} rotate={-4} floatDelay={0.1} className="top-16 left-4 sm:left-12 opacity-30 sm:opacity-50">
        <CircuitBoard className="w-28 sm:w-40" />
      </ParallaxObject>

      {/* Top-right: oscilloscope */}
      <ParallaxObject speed={0.12} rotate={3} floatDelay={0.4} className="top-20 right-4 sm:right-10 opacity-25 sm:opacity-40">
        <Oscilloscope className="w-28 sm:w-44" />
      </ParallaxObject>

      {/* Middle-left: notebook */}
      <ParallaxObject speed={0.06} rotate={-5} floatDelay={0.7} className="top-1/2 -translate-y-1/2 left-4 sm:left-16 opacity-20 sm:opacity-35">
        <Notebook className="w-16 sm:w-24" />
      </ParallaxObject>

      {/* Middle-right: FPGA board */}
      <ParallaxObject speed={0.14} rotate={5} floatDelay={0.25} className="top-1/3 right-2 sm:right-14 opacity-25 sm:opacity-45">
        <FPGABoard className="w-28 sm:w-40" />
      </ParallaxObject>

      {/* Bottom-left: camera */}
      <ParallaxObject speed={0.10} rotate={4} floatDelay={0.55} className="bottom-20 left-6 sm:left-20 opacity-20 sm:opacity-40">
        <Camera className="w-24 sm:w-36" />
      </ParallaxObject>

      {/* Bottom-right: coffee cup */}
      <ParallaxObject speed={0.07} rotate={-3} floatDelay={0.85} className="bottom-16 right-6 sm:right-20 opacity-30 sm:opacity-50">
        <CoffeeCup className="w-16 sm:w-24" />
      </ParallaxObject>

      {/* ─── Main content ── */}
      <motion.div
        style={{ opacity: reduceMotion ? 1 : heroOpacity, y: reduceMotion ? 0 : heroY }}
        className="relative z-10 text-center max-w-3xl"
      >
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xs font-sans tracking-widest uppercase mb-6"
          style={{ color: "var(--accent-warm)" }}
        >
          Welcome to my digital desk
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-semibold mb-6 leading-tight"
          style={{ color: "var(--ink)" }}
        >
          Hi, I&apos;m{" "}
          <span
            className="relative inline-block"
            style={{ color: "var(--accent)" }}
          >
            Merve
            {/* Handwritten underline */}
            <motion.svg
              className="absolute -bottom-1 left-0 w-full"
              viewBox="0 0 120 8"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <motion.path
                d="M2 6 Q30 2 60 5 Q90 8 118 4"
                stroke="var(--accent-warm)"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.9, ease: easeOut }}
              />
            </motion.svg>
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.45 }}
          className="text-lg sm:text-xl mb-8 min-h-[2rem]"
          style={{ color: "var(--ink-muted)" }}
        >
          <RotatingSubtitle />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.6 }}
          className="text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-10"
          style={{ color: "var(--ink-muted)" }}
        >
          A mechatronics engineer exploring microelectronics, embedded systems,
          FPGA design, robotics, and creative technology — one schematic,
          one cup of coffee at a time.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.75 }}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <motion.button
            onClick={() => scrollToSection("projects")}
            className="px-6 py-2.5 rounded-full text-sm font-sans font-medium transition-all duration-200"
            whileHover={reduceMotion ? undefined : { y: -2, scale: 1.03 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            transition={softSpring}
            style={{
              backgroundColor: "var(--accent)",
              color: "#fff",
              boxShadow: "var(--shadow-md)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--accent-light)")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--accent)")}
          >
            View Projects
          </motion.button>
          <motion.button
            onClick={() => scrollToSection("contact")}
            className="px-6 py-2.5 rounded-full text-sm font-sans font-medium border transition-all duration-200"
            whileHover={reduceMotion ? undefined : { y: -2, scale: 1.03 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            transition={softSpring}
            style={{
              borderColor: "var(--border)",
              color: "var(--ink)",
              backgroundColor: "transparent",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--ink)"; }}
          >
            Get in touch
          </motion.button>
        </motion.div>
      </motion.div>

      {/* ─── Scroll hint ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-xs font-sans tracking-widest uppercase" style={{ color: "var(--ink-faint)" }}>
          Scroll
        </span>
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8"
          style={{ backgroundColor: "var(--border)" }}
        />
      </motion.div>
    </div>
  );
}
