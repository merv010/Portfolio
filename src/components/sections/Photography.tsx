"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { photos, type Photo } from "@/data/photos";

// ─── Polaroid card ────────────────────────────────────────────────────────────

function Polaroid({ photo, onClick }: { photo: Photo; onClick: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20, rotate: photo.rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.55, type: "spring", stiffness: 80 }}
      whileHover={{
        y: -10,
        rotate: 0,
        scale: 1.04,
        zIndex: 10,
        transition: { duration: 0.25 },
      }}
      onClick={onClick}
      aria-label={`View photo: ${photo.alt}`}
      className="relative flex flex-col items-center cursor-pointer focus-visible:outline-2 rounded-sm"
      style={{
        transformOrigin: "bottom center",
        willChange: "transform",
      }}
    >
      {/* Polaroid frame */}
      <div
        className="rounded-sm overflow-hidden"
        style={{
          backgroundColor: "#fefefe",
          boxShadow: "0 4px 16px rgba(42,31,26,0.15), 0 1px 4px rgba(42,31,26,0.08)",
          padding: "10px 10px 36px 10px",
        }}
      >
        {/* Photo area */}
        <div
          className="relative w-44 h-44 sm:w-48 sm:h-48 overflow-hidden"
          style={{ backgroundColor: "var(--bg-alt)" }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="object-cover"
            sizes="192px"
          />

          {/* Hover overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 flex flex-col justify-end p-3"
            style={{ background: "linear-gradient(to top, rgba(42,31,26,0.7) 0%, transparent 60%)" }}
          >
            <p className="text-white text-xs font-sans leading-tight line-clamp-2">
              {photo.note}
            </p>
          </motion.div>
        </div>

        {/* Polaroid caption strip */}
        <div className="pt-2 text-center">
          <p
            className="text-xs font-sans"
            style={{ color: "var(--ink-muted)", fontSize: "11px" }}
          >
            {photo.location}
          </p>
          <p
            className="text-xs"
            style={{ color: "var(--ink-faint)", fontSize: "10px" }}
          >
            {photo.date}
          </p>
        </div>
      </div>
    </motion.button>
  );
}

// ─── Lightbox ─────────────────────────────────────────────────────────────────

function Lightbox({ photo, onClose }: { photo: Photo; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ backgroundColor: "rgba(42,31,26,0.75)", backdropFilter: "blur(6px)" }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="relative rounded-sm overflow-hidden"
          style={{
            backgroundColor: "#fefefe",
            padding: "12px 12px 52px 12px",
            maxWidth: "480px",
            width: "100%",
            boxShadow: "0 24px 60px rgba(42,31,26,0.3)",
          }}
          role="dialog"
          aria-modal="true"
          aria-label={photo.alt}
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-10 p-1 rounded-full"
            style={{ backgroundColor: "rgba(42,31,26,0.08)", color: "var(--ink-muted)" }}
            aria-label="Close photo"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>

          <div className="relative w-full aspect-square">
            <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="480px" />
          </div>

          <div className="pt-3 text-center space-y-1">
            <p className="text-sm font-sans font-medium" style={{ color: "var(--ink)" }}>
              {photo.location}
            </p>
            <p className="text-xs font-sans" style={{ color: "var(--ink-muted)" }}>
              {photo.date}
            </p>
            <p className="text-sm italic leading-snug" style={{ color: "var(--ink-muted)" }}>
              &ldquo;{photo.note}&rdquo;
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Photography Section ──────────────────────────────────────────────────────

export default function Photography() {
  const [selected, setSelected] = useState<Photo | null>(null);

  return (
    <>
      <SectionWrapper id="photos" className="relative">
        {/* Background decoration */}
        <div
          className="absolute -top-12 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full pointer-events-none opacity-5"
          style={{ backgroundColor: "var(--accent-warm)" }}
          aria-hidden="true"
        />

        <SectionHeading
          label="05 — Through My Lens"
          title="Moments I've kept."
          subtitle="Snapshots from labs, streets, and in-between places — slightly polaroid-ified."
        />

        {/* Polaroid grid */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 lg:gap-10 py-4">
          {photos.map((photo) => (
            <Polaroid key={photo.id} photo={photo} onClick={() => setSelected(photo)} />
          ))}
        </div>

        {/* Placeholder note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-sm mt-10 font-sans"
          style={{ color: "var(--ink-faint)" }}
        >
          Replace placeholder images in{" "}
          <code
            className="px-1.5 py-0.5 rounded text-xs"
            style={{ backgroundColor: "var(--card)", color: "var(--accent)" }}
          >
            /public/photos/
          </code>{" "}
          and update{" "}
          <code
            className="px-1.5 py-0.5 rounded text-xs"
            style={{ backgroundColor: "var(--card)", color: "var(--accent)" }}
          >
            src/data/photos.ts
          </code>
        </motion.p>
      </SectionWrapper>

      {selected && <Lightbox photo={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
