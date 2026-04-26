"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import { currentWork } from "@/data/currentWork";

const statusColors: Record<string, string> = {
  active:    "var(--accent)",
  exploring: "var(--accent-warm)",
  paused:    "var(--ink-faint)",
};

const statusLabel: Record<string, string> = {
  active:    "Active",
  exploring: "Exploring",
  paused:    "Paused",
};

export default function CurrentWork() {
  return (
    <SectionWrapper id="current-work" className="relative">
      {/* Subtle background strip */}
      <div
        className="absolute inset-0 -z-10 rounded-3xl"
        style={{ backgroundColor: "var(--bg-alt)" }}
        aria-hidden="true"
      />

      <SectionHeading
        label="02 — Current Work"
        title="What I'm building right now."
        subtitle="A snapshot of the projects and topics keeping me busy."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {currentWork.map((item, i) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            whileHover={{ y: -4 }}
            className="rounded-2xl p-6 flex flex-col gap-4 transition-shadow duration-300"
            style={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
              boxShadow: "var(--shadow-sm)",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-md)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-sm)")
            }
          >
            {/* Emoji + status */}
            <div className="flex items-start justify-between">
              <span className="text-3xl" role="img" aria-label={item.title}>
                {item.emoji}
              </span>
              <span
                className="flex items-center gap-1.5 text-xs font-sans"
                style={{ color: statusColors[item.status] }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor: statusColors[item.status],
                    animation: item.status === "active" ? "pulse 2s infinite" : "none",
                  }}
                  aria-hidden="true"
                />
                {statusLabel[item.status]}
              </span>
            </div>

            {/* Title + description */}
            <div>
              <h3
                className="text-base font-sans font-semibold mb-2"
                style={{ color: "var(--ink)" }}
              >
                {item.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--ink-muted)" }}
              >
                {item.description}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
              {item.tags.map((tag) => (
                <Tag key={tag} label={tag} />
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
