"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { sectionReveal } from "@/lib/motion";

type Props = {
  id: string;
  className?: string;
  children: React.ReactNode;
  delay?: number;
};

export default function SectionWrapper({ id, className = "", children, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();

  return (
    <section
      id={id}
      ref={ref}
      className={`section-padding px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto ${className}`}
    >
      <motion.div
        initial={reduceMotion ? false : "hidden"}
        animate={inView ? "visible" : "hidden"}
        variants={
          reduceMotion
            ? { visible: { opacity: 1 }, hidden: { opacity: 1 } }
            : sectionReveal
        }
        transition={{ delay }}
      >
        {children}
      </motion.div>
    </section>
  );
}
