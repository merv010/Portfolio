"use client";

import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import { projects, type Project } from "@/data/projects";
import { softSpring } from "@/lib/motion";

// ─── Project Card ─────────────────────────────────────────────────────────────

function ProjectCard({ project, onClick, index }: { project: Project; onClick: () => void; index: number }) {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 24 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const sheenX = useTransform(smoothX, [-0.5, 0.5], [-26, 26]);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);

  const statusBadge = project.status === "ongoing"
    ? { label: "Ongoing", color: "var(--accent)" }
    : project.status === "archived"
    ? { label: "Archived", color: "var(--ink-faint)" }
    : null;

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={reduceMotion ? undefined : { y: -8 }}
      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick()}
      aria-label={`View details for ${project.title}`}
      className="group cursor-pointer rounded-2xl overflow-hidden flex flex-col transition-shadow duration-300 focus-visible:outline-2"
      style={{
        backgroundColor: "var(--card)",
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow-sm)",
        rotateX: reduceMotion ? 0 : rotateX,
        rotateY: reduceMotion ? 0 : rotateY,
        transformPerspective: 900,
        transformStyle: "preserve-3d",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-md)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-sm)")
      }
    >
      {/* Image placeholder */}
      <div
        className="h-36 w-full flex items-center justify-center relative overflow-hidden"
        style={{ backgroundColor: "var(--bg-alt)" }}
      >
        <motion.div
          className="absolute -inset-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(196,149,106,0.24), transparent 58%)",
            x: reduceMotion ? 0 : sheenX,
            y: reduceMotion ? 0 : sheenY,
          }}
          aria-hidden="true"
        />
        {/* Decorative grid pattern */}
        <svg
          className="absolute inset-0 w-full h-full opacity-20"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id={`grid-${project.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--accent)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-${project.id})`} />
        </svg>

        {/* Year badge */}
        <span
          className="absolute top-3 left-3 text-xs font-sans px-2 py-0.5 rounded-full"
          style={{ backgroundColor: "var(--card)", color: "var(--ink-muted)" }}
        >
          {project.year}
        </span>

        {/* Status badge */}
        {statusBadge && (
          <span
            className="absolute top-3 right-3 text-xs font-sans px-2 py-0.5 rounded-full flex items-center gap-1"
            style={{ backgroundColor: "var(--card)", color: statusBadge.color }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: statusBadge.color }} />
            {statusBadge.label}
          </span>
        )}

        {/* Project icon area */}
        <ProjectGlyph tag={project.tags[0]} />

        {/* Hover reveal */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{ backgroundColor: "rgba(124, 54, 38, 0.06)" }}
        >
          <motion.span
            whileHover={reduceMotion ? undefined : { scale: 1.04 }}
            transition={softSpring}
            className="text-xs font-sans font-semibold px-4 py-1.5 rounded-full"
            style={{ backgroundColor: "var(--accent)", color: "#fff" }}
          >
            View Details
          </motion.span>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <motion.div style={{ transform: "translateZ(24px)" }}>
          <h3
            className="text-base font-sans font-semibold mb-1.5 group-hover:text-[var(--accent)] transition-colors duration-200"
            style={{ color: "var(--ink)" }}
          >
            {project.title}
          </h3>
          <p
            className="text-sm leading-relaxed line-clamp-2"
            style={{ color: "var(--ink-muted)" }}
          >
            {project.shortDescription}
          </p>
        </motion.div>

        {/* Tags */}
        <motion.div className="flex flex-wrap gap-1.5 mt-auto pt-1" style={{ transform: "translateZ(18px)" }}>
          {project.tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </motion.div>
      </div>
    </motion.article>
  );
}

function ProjectGlyph({ tag }: { tag: string }) {
  const reduceMotion = useReducedMotion();
  const isSignal = tag === "RF Design" || tag === "5G";
  const isBoard = tag === "FPGA" || tag === "PCB Design";

  return (
    <motion.svg
      className="relative z-10 w-16 h-16 opacity-45 group-hover:opacity-75 transition-opacity duration-300"
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
    >
      {isBoard ? (
        <>
          <rect x="14" y="18" width="52" height="44" rx="5" stroke="var(--accent)" strokeWidth="2" fill="var(--card)" />
          <rect x="30" y="30" width="20" height="18" rx="2" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M22 28h8M50 38h10M24 52h16" stroke="var(--accent-warm)" strokeWidth="1.5" strokeLinecap="round" />
          <motion.circle
            cx="58"
            cy="26"
            r="3"
            fill="var(--accent)"
            animate={reduceMotion ? undefined : { opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </>
      ) : isSignal ? (
        <>
          <path d="M24 56c12-22 20-22 32 0" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 48c16-30 32-30 48 0" stroke="var(--accent-warm)" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
          <circle cx="40" cy="58" r="4" fill="var(--accent)" />
        </>
      ) : (
        <>
          <circle cx="40" cy="38" r="17" stroke="var(--accent)" strokeWidth="2" fill="var(--card)" />
          <path d="M40 21v-8M40 63v-8M23 38h-8M65 38h-8M28 26l-6-6M58 56l-6-6" stroke="var(--accent-warm)" strokeWidth="1.6" strokeLinecap="round" />
          <motion.path
            d="M31 39h18M40 30v18"
            stroke="var(--ink)"
            strokeWidth="1.5"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { opacity: [0.35, 0.9, 0.35] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </>
      )}
    </motion.svg>
  );
}

// ─── Project Modal ────────────────────────────────────────────────────────────

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50"
        style={{ backgroundColor: "rgba(42, 31, 26, 0.5)", backdropFilter: "blur(4px)" }}
        aria-hidden="true"
      />

      {/* Panel */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 280, damping: 26 }}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="fixed inset-x-4 top-[10vh] bottom-[5vh] sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-2xl z-50 overflow-y-auto rounded-2xl"
        style={{
          backgroundColor: "var(--bg)",
          boxShadow: "var(--shadow-lg)",
          border: "1px solid var(--border)",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full transition-colors"
          style={{ color: "var(--ink-muted)" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--ink-muted)")}
          aria-label="Close project details"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        {/* Header image area */}
        <div
          className="h-40 flex items-center justify-center relative"
          style={{ backgroundColor: "var(--bg-alt)" }}
        >
          <svg className="absolute inset-0 w-full h-full opacity-15" aria-hidden="true">
            <defs>
              <pattern id="modal-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--accent)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#modal-grid)" />
          </svg>
          <ProjectGlyph tag={project.tags[0]} />
          <span
            className="absolute bottom-3 left-4 text-xs font-sans px-2 py-0.5 rounded-full"
            style={{ backgroundColor: "var(--card)", color: "var(--ink-muted)" }}
          >
            {project.year}
          </span>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2" style={{ color: "var(--ink)" }}>
              {project.title}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <Tag key={tag} label={tag} variant="accent" />
              ))}
            </div>
          </div>

          <p className="text-base leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            {project.fullDescription}
          </p>

          {/* Tools */}
          <div>
            <p className="text-xs font-sans uppercase tracking-wider mb-2" style={{ color: "var(--ink-faint)" }}>
              Tools &amp; Tech
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="text-sm font-sans px-3 py-1 rounded-full"
                  style={{
                    backgroundColor: "var(--card)",
                    color: "var(--ink-muted)",
                    border: "1px solid var(--border)",
                  }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-4 pt-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-sans font-medium transition-colors"
                style={{ color: "var(--accent)" }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                </svg>
                GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-sans font-medium transition-colors"
                style={{ color: "var(--accent)" }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M6 2H2a1 1 0 00-1 1v11a1 1 0 001 1h11a1 1 0 001-1V9" strokeLinecap="round" />
                  <path d="M9 1h6m0 0v6m0-6L7 9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Projects Section ─────────────────────────────────────────────────────────

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <SectionWrapper id="projects">
        <SectionHeading
          label="03 — Projects"
          title="Things I've built."
          subtitle="A selection of engineering projects across embedded systems, FPGA, RF, and PCB design."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onClick={() => setSelected(project)}
            />
          ))}
        </div>
      </SectionWrapper>

      {/* Modal */}
      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
