"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// Individual SVG desk objects — each exported so Hero can place them
// All drawn as minimal line-art in the brand palette

export function CoffeeCup({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const steamTransition = (delay: number) =>
    reduceMotion
      ? {}
      : {
          y: [-2, -10],
          opacity: [0, 0.75, 0],
          pathLength: [0.2, 1],
          transition: {
            duration: 2.6,
            delay,
            repeat: Infinity,
            ease: "easeInOut" as const,
          },
        };

  return (
    <svg
      className={className}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Steam */}
      <motion.path
        d="M30 14 Q27 9 30 4"
        stroke="var(--accent-warm)"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={reduceMotion ? false : { opacity: 0, pathLength: 0.2 }}
        animate={steamTransition(0)}
      />
      <motion.path
        d="M40 12 Q37 7 40 2"
        stroke="var(--accent-warm)"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={reduceMotion ? false : { opacity: 0, pathLength: 0.2 }}
        animate={steamTransition(0.5)}
      />
      <motion.path
        d="M50 14 Q47 9 50 4"
        stroke="var(--accent-warm)"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={reduceMotion ? false : { opacity: 0, pathLength: 0.2 }}
        animate={steamTransition(1)}
      />
      {/* Cup body */}
      <path d="M18 22 L24 62 H56 L62 22 Z" stroke="var(--ink)" strokeWidth="1.8" fill="var(--card)" strokeLinejoin="round" />
      {/* Handle */}
      <path d="M62 30 Q74 30 74 42 Q74 54 62 54" stroke="var(--ink)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* Saucer */}
      <ellipse cx="40" cy="62" rx="28" ry="5" stroke="var(--ink)" strokeWidth="1.5" fill="var(--card)" />
      {/* Coffee surface */}
      <ellipse cx="40" cy="26" rx="16" ry="4" fill="var(--accent-warm)" opacity="0.4" />
    </svg>
  );
}

export function CircuitBoard({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      className={className}
      viewBox="0 0 100 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Board */}
      <rect x="4" y="4" width="92" height="72" rx="4" stroke="var(--accent)" strokeWidth="1.5" fill="var(--card)" />
      {/* Traces */}
      <path d="M20 20 H50 V40" stroke="var(--accent)" strokeWidth="1" />
      <path d="M50 40 H80 V60" stroke="var(--accent)" strokeWidth="1" />
      <path d="M20 60 H40 V40 H50" stroke="var(--accent)" strokeWidth="1" />
      <path d="M70 20 V40" stroke="var(--accent)" strokeWidth="1" />
      {/* Vias */}
      <motion.circle
        cx="50"
        cy="40"
        r="3"
        fill="var(--accent)"
        animate={reduceMotion ? undefined : { opacity: [0.45, 1, 0.45] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <circle cx="20" cy="20" r="3" fill="var(--accent)" />
      <circle cx="80" cy="60" r="3" fill="var(--accent)" />
      <circle cx="70" cy="20" r="3" fill="var(--accent)" />
      <circle cx="20" cy="60" r="3" fill="var(--accent)" />
      {/* IC chip */}
      <rect x="42" y="48" width="20" height="16" rx="2" stroke="var(--ink)" strokeWidth="1.2" fill="var(--bg-alt)" />
      {/* Chip pins */}
      {[50, 56, 62].map((x) => (
        <line key={`t${x}`} x1={x} y1="48" x2={x} y2="44" stroke="var(--ink)" strokeWidth="1" />
      ))}
      {[50, 56, 62].map((x) => (
        <line key={`b${x}`} x1={x} y1="64" x2={x} y2="68" stroke="var(--ink)" strokeWidth="1" />
      ))}
    </svg>
  );
}

export function Camera({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Body */}
      <rect x="8" y="20" width="84" height="52" rx="8" stroke="var(--ink)" strokeWidth="1.8" fill="var(--card)" />
      {/* Viewfinder bump */}
      <rect x="28" y="12" width="24" height="12" rx="4" stroke="var(--ink)" strokeWidth="1.5" fill="var(--card)" />
      {/* Lens outer */}
      <circle cx="50" cy="47" r="18" stroke="var(--ink)" strokeWidth="1.8" fill="var(--bg-alt)" />
      {/* Lens inner */}
      <circle cx="50" cy="47" r="11" stroke="var(--accent-warm)" strokeWidth="1.2" fill="var(--card)" />
      <circle cx="50" cy="47" r="5" fill="var(--ink)" opacity="0.15" />
      {/* Flash */}
      <rect x="72" y="28" width="10" height="8" rx="2" stroke="var(--accent-warm)" strokeWidth="1.2" fill="var(--card)" />
      {/* Shutter */}
      <circle cx="18" cy="30" r="4" stroke="var(--ink)" strokeWidth="1.2" fill="var(--card)" />
    </svg>
  );
}

export function FPGABoard({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      className={className}
      viewBox="0 0 120 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* PCB */}
      <rect x="4" y="4" width="112" height="72" rx="6" stroke="var(--accent)" strokeWidth="1.5" fill="#1a3a2a" />
      {/* FPGA chip */}
      <rect x="34" y="18" width="44" height="36" rx="3" stroke="var(--accent-warm)" strokeWidth="1.5" fill="#0d2218" />
      {/* Chip label */}
      <text x="56" y="39" textAnchor="middle" fontSize="6" fill="var(--accent-warm)" fontFamily="monospace">FPGA</text>
      {/* Chip pins left/right */}
      {[24, 30, 36, 42, 48].map((y) => (
        <line key={`lp${y}`} x1="34" y1={y} x2="28" y2={y} stroke="var(--accent-warm)" strokeWidth="0.8" />
      ))}
      {[24, 30, 36, 42, 48].map((y) => (
        <line key={`rp${y}`} x1="78" y1={y} x2="84" y2={y} stroke="var(--accent-warm)" strokeWidth="0.8" />
      ))}
      {/* LEDs */}
      <motion.circle
        cx="16"
        cy="20"
        r="3"
        fill="#00e060"
        opacity="0.8"
        animate={reduceMotion ? undefined : { opacity: [0.35, 0.9, 0.35] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        cx="16"
        cy="30"
        r="3"
        fill="#00e060"
        opacity="0.5"
        animate={reduceMotion ? undefined : { opacity: [0.8, 0.3, 0.8] }}
        transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        cx="16"
        cy="40"
        r="3"
        fill="#e06000"
        opacity="0.7"
        animate={reduceMotion ? undefined : { opacity: [0.25, 0.75, 0.25] }}
        transition={{ duration: 2.9, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* USB port */}
      <rect x="96" y="32" width="14" height="10" rx="2" stroke="var(--accent-warm)" strokeWidth="1" fill="#0d2218" />
      {/* 7-seg */}
      <rect x="90" y="16" width="16" height="12" rx="1" stroke="var(--accent-warm)" strokeWidth="0.8" fill="#0d2218" />
    </svg>
  );
}

export function Notebook({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Cover */}
      <rect x="10" y="6" width="60" height="88" rx="4" stroke="var(--ink)" strokeWidth="1.8" fill="var(--accent)" />
      {/* Pages */}
      <rect x="14" y="10" width="56" height="84" rx="2" fill="var(--bg)" />
      {/* Spine */}
      <rect x="10" y="6" width="10" height="88" rx="2" fill="var(--accent-light)" />
      {/* Lines */}
      {[30, 42, 54, 66, 78].map((y) => (
        <line key={y} x1="26" y1={y} x2="64" y2={y} stroke="var(--border)" strokeWidth="0.8" />
      ))}
      {/* Pencil sketch */}
      <path d="M28 54 L42 46 L48 56 L36 62 Z" stroke="var(--accent-warm)" strokeWidth="0.8" fill="none" />
      {/* Bookmark */}
      <path d="M60 6 L60 18 L56 14 L52 18 L52 6" fill="var(--accent-warm)" />
    </svg>
  );
}

export function Oscilloscope({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      className={className}
      viewBox="0 0 120 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Body */}
      <rect x="4" y="4" width="112" height="82" rx="8" stroke="var(--ink)" strokeWidth="1.8" fill="var(--card)" />
      {/* Screen */}
      <rect x="14" y="12" width="72" height="52" rx="4" stroke="var(--ink)" strokeWidth="1.2" fill="#0a1a0a" />
      {/* Grid lines */}
      {[28, 38, 48, 58].map((y) => (
        <line key={`h${y}`} x1="18" y1={y} x2="82" y2={y} stroke="#1a3a1a" strokeWidth="0.5" />
      ))}
      {[30, 46, 62, 78].map((x) => (
        <line key={`v${x}`} x1={x} y1="16" x2={x} y2="60" stroke="#1a3a1a" strokeWidth="0.5" />
      ))}
      {/* Waveform */}
      <motion.path
        d="M18 38 L30 38 L30 22 L46 22 L46 54 L62 54 L62 22 L78 22 L78 38 L86 38"
        stroke="#00e060"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0.4 }}
        animate={
          reduceMotion
            ? undefined
            : {
                pathLength: [0.15, 1, 0.15],
                opacity: [0.45, 1, 0.45],
              }
        }
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Knobs */}
      <circle cx="96" cy="24" r="6" stroke="var(--ink)" strokeWidth="1.2" fill="var(--bg-alt)" />
      <circle cx="96" cy="44" r="6" stroke="var(--ink)" strokeWidth="1.2" fill="var(--bg-alt)" />
      <circle cx="96" cy="64" r="6" stroke="var(--ink)" strokeWidth="1.2" fill="var(--bg-alt)" />
      {/* Probe ports */}
      <circle cx="24" cy="80" r="4" stroke="var(--accent)" strokeWidth="1.2" fill="var(--bg-alt)" />
      <circle cx="38" cy="80" r="4" stroke="var(--accent)" strokeWidth="1.2" fill="var(--bg-alt)" />
    </svg>
  );
}

// ─── Parallax wrapper ─────────────────────────────────────────────────────────

type ParallaxObjectProps = {
  children: React.ReactNode;
  speed?: number; // multiplier for parallax depth
  className?: string;
  floatDelay?: number;
  rotate?: number;
};

export function ParallaxObject({
  children,
  speed = 0.15,
  className = "",
  floatDelay = 0,
  rotate = 0,
}: ParallaxObjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();
  const y = useTransform(scrollY, [0, 600], [0, 600 * speed]);

  return (
    <motion.div
      ref={ref}
      style={{ y: reduceMotion ? 0 : y }}
      className={`absolute pointer-events-none select-none ${className}`}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.96, rotate }}
      animate={
        reduceMotion
          ? { opacity: 1 }
          : {
              opacity: 1,
              scale: 1,
              rotate: [rotate, rotate + 1.6, rotate - 1.2, rotate],
              x: [0, 5, -3, 0],
            }
      }
      transition={{
        opacity: { duration: 0.6, delay: floatDelay },
        scale: { duration: 0.6, delay: floatDelay },
        rotate: { duration: 7 + floatDelay, repeat: Infinity, ease: "easeInOut" },
        x: { duration: 8 + floatDelay, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      {children}
    </motion.div>
  );
}
