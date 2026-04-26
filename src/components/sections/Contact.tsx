"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";

// ─── Edit your contact links here ───────────────────────────────────────────
const email    = "mguneyhan27@gmail.com";
const linkedin = "https://linkedin.com/in/merve-guneyhan"; // update with your profile URL
const github   = "https://github.com/merveguneyhan";       // update with your GitHub URL
const cvFile   = "/cv-merve.pdf";                           // place CV in /public/
// ─────────────────────────────────────────────────────────────────────────────

const socialLinks = [
  {
    label: "Email",
    href: `mailto:${email}`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="2" y="4" width="16" height="13" rx="2" />
        <path d="M2 7l8 5 8-5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: linkedin,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M4.5 6a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM3 8h3v9H3V8zm5 0h2.9v1.3h.04C11.4 8.5 12.6 8 14 8c3 0 3.5 1.9 3.5 4.3V17H15v-4.2c0-1 0-2.3-1.4-2.3-1.4 0-1.6 1.1-1.6 2.2V17H9V8z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: github,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" clipRule="evenodd" d="M10 0C4.477 0 0 4.477 0 10c0 4.42 2.865 8.165 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.014-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.268 2.75 1.026A9.578 9.578 0 0110 4.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.026 2.747-1.026.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C17.138 18.163 20 14.418 20 10 20 4.477 15.523 0 10 0z" />
      </svg>
    ),
  },
  {
    label: "CV",
    href: cvFile,
    download: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M13 2H5a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7l-4-5z" strokeLinejoin="round" />
        <path d="M13 2v5h5M7 13h6M7 10h4" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <footer id="contact" className="section-padding px-4 sm:px-6 lg:px-8">
      {/* Wave divider */}
      <div className="max-w-6xl mx-auto">
        <div className="h-px w-full mb-16" style={{ backgroundColor: "var(--border)" }} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left — message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="text-xs font-sans tracking-widest uppercase"
              style={{ color: "var(--accent-warm)" }}
            >
              06 — Contact
            </span>
            <h2
              className="text-3xl sm:text-4xl font-semibold mt-3 mb-5"
              style={{ color: "var(--ink)" }}
            >
              Let&apos;s connect.
            </h2>
            <p
              className="text-base leading-relaxed max-w-md mb-8"
              style={{ color: "var(--ink-muted)" }}
            >
              Whether you want to talk about electronics, robotics, coffee,
              a collaboration, or just say hi — my inbox is always open.
            </p>

            {/* Email button */}
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full text-sm font-sans font-medium transition-all duration-200"
              style={{
                backgroundColor: "var(--accent)",
                color: "#fff",
                boxShadow: "var(--shadow-md)",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--accent-light)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--accent)")
              }
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <rect x="1" y="3" width="14" height="10" rx="2" />
                <path d="M1 6l7 4 7-4" strokeLinejoin="round" />
              </svg>
              Say hello
            </a>
          </motion.div>

          {/* Right — social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-3"
          >
            {socialLinks.map(({ label, href, icon, download }) => (
              <a
                key={label}
                href={href}
                {...(download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
                className="flex items-center gap-4 p-4 rounded-xl transition-all duration-200 group"
                style={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  color: "var(--ink-muted)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "var(--accent)";
                  el.style.color = "var(--accent)";
                  el.style.boxShadow = "var(--shadow-sm)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "var(--border)";
                  el.style.color = "var(--ink-muted)";
                  el.style.boxShadow = "none";
                }}
              >
                <span className="shrink-0">{icon}</span>
                <span className="text-sm font-sans font-medium" style={{ color: "var(--ink)" }}>
                  {label === "Email" ? email : label}
                </span>
                <svg
                  className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Footer bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="text-sm font-sans" style={{ color: "var(--ink-faint)" }}>
            &copy; {new Date().getFullYear()} Merve Güneyhan
          </p>
          <p className="text-sm font-sans italic" style={{ color: "var(--ink-faint)" }}>
            Built with curiosity, coffee, and a little bit of debugging.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-sm font-sans flex items-center gap-1.5 transition-colors"
            style={{ color: "var(--ink-muted)" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--accent)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--ink-muted)")}
            aria-label="Back to top"
          >
            Back to top
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 11V3M3 7l4-4 4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </motion.div>
      </div>
    </footer>
  );
}
