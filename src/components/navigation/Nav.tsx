"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from "framer-motion";

const navLinks = [
  { label: "About",        href: "#about" },
  { label: "Work",         href: "#current-work" },
  { label: "Projects",     href: "#projects" },
  { label: "Coffee",       href: "#coffee" },
  { label: "Photos",       href: "#photos" },
  { label: "Contact",      href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [active, setActive]     = useState("");
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight active section via IntersectionObserver
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const observers = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  const handleLinkClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.2 }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-end md:justify-center px-6 sm:px-10 h-16"
        style={{
          backgroundColor: scrolled ? "rgba(250, 247, 242, 0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          boxShadow: scrolled ? "0 1px 0 var(--border)" : "none",
          transition: "background-color 0.3s, box-shadow 0.3s",
        }}
        aria-label="Main navigation"
      >
        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {navLinks.map(({ label, href }) => {
            const id = href.slice(1);
            return (
              <li key={href}>
                <button
                  onClick={() => handleLinkClick(href)}
                  className="text-sm font-sans relative py-0.5 transition-colors"
                  style={{ color: active === id ? "var(--accent)" : "var(--ink-muted)" }}
                  aria-current={active === id ? "true" : undefined}
                >
                  {label}
                  {active === id && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-0.5 left-0 right-0 h-px"
                      style={{ backgroundColor: "var(--accent)" }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <motion.span
            animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            className="block w-5 h-0.5 rounded-full"
            style={{ backgroundColor: "var(--ink)" }}
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="block w-5 h-0.5 rounded-full"
            style={{ backgroundColor: "var(--ink)" }}
          />
          <motion.span
            animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            className="block w-5 h-0.5 rounded-full"
            style={{ backgroundColor: "var(--ink)" }}
          />
        </button>
      </motion.nav>

      <motion.div
        className="fixed top-16 left-0 right-0 z-50 h-px origin-left"
        style={{
          scaleX: reduceMotion ? 0 : scaleX,
          backgroundColor: "var(--accent-warm)",
          opacity: scrolled ? 0.75 : 0,
        }}
        aria-hidden="true"
      />

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 right-0 z-40 w-72 flex flex-col pt-20 px-8 md:hidden"
            style={{ backgroundColor: "var(--bg)", boxShadow: "-4px 0 24px rgba(42,31,26,0.12)" }}
          >
            <ul className="flex flex-col gap-6" role="list">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <button
                    onClick={() => handleLinkClick(href)}
                    className="text-xl font-sans font-medium"
                    style={{ color: "var(--ink)" }}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-auto pb-12 text-xs" style={{ color: "var(--ink-faint)" }}>
              Built with curiosity & coffee.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 md:hidden"
            style={{ backgroundColor: "rgba(42, 31, 26, 0.2)" }}
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
}
