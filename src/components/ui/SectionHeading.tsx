"use client";

import { motion } from "framer-motion";
import { itemReveal, staggerChildren } from "@/lib/motion";

type Props = {
  label: string;   // small label above, e.g. "02 — About"
  title: string;
  subtitle?: string;
};

export default function SectionHeading({ label, title, subtitle }: Props) {
  return (
    <motion.div
      className="mb-12"
      variants={staggerChildren}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
    >
      <motion.span
        variants={itemReveal}
        className="text-xs font-sans tracking-widest uppercase"
        style={{ color: "var(--accent-warm)" }}
      >
        {label}
      </motion.span>
      <motion.h2
        variants={itemReveal}
        className="text-3xl sm:text-4xl font-semibold mt-2 mb-3"
        style={{ color: "var(--ink)" }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={itemReveal}
          className="text-base max-w-xl"
          style={{ color: "var(--ink-muted)" }}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
