"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

type Props = {
  id: string;
  className?: string;
  children: React.ReactNode;
  delay?: number;
};

export default function SectionWrapper({ id, className = "", children, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id={id}
      ref={ref}
      className={`section-padding px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
      >
        {children}
      </motion.div>
    </section>
  );
}
