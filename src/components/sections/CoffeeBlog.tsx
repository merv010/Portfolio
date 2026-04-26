"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { blogPosts, type BlogPost } from "@/data/blog";

const categoryColors: Record<BlogPost["category"], string> = {
  "café":           "var(--accent-warm)",
  "brew notes":     "var(--accent)",
  "thoughts":       "var(--ink-muted)",
  "recommendation": "var(--accent-light)",
};

const categoryEmoji: Record<BlogPost["category"], string> = {
  "café":           "☕",
  "brew notes":     "🫗",
  "thoughts":       "✏️",
  "recommendation": "📍",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="rounded-2xl p-6 flex flex-col gap-4 cursor-pointer transition-shadow duration-300 group"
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
      {/* Category badge */}
      <div className="flex items-center justify-between">
        <span
          className="inline-flex items-center gap-1.5 text-xs font-sans font-medium px-2.5 py-1 rounded-full"
          style={{
            backgroundColor: `color-mix(in srgb, ${categoryColors[post.category]} 12%, transparent)`,
            color: categoryColors[post.category],
          }}
        >
          <span>{categoryEmoji[post.category]}</span>
          {post.category}
        </span>
        <span className="text-xs font-sans" style={{ color: "var(--ink-faint)" }}>
          {post.readTime}
        </span>
      </div>

      {/* Title */}
      <h3
        className="text-base font-sans font-semibold leading-snug group-hover:text-[var(--accent)] transition-colors duration-200"
        style={{ color: "var(--ink)" }}
      >
        {post.title}
      </h3>

      {/* Excerpt */}
      <p
        className="text-sm leading-relaxed line-clamp-3 flex-1"
        style={{ color: "var(--ink-muted)" }}
      >
        {post.excerpt}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: "var(--border)" }}>
        <span className="text-xs font-sans" style={{ color: "var(--ink-faint)" }}>
          {formatDate(post.date)}
        </span>
        <span
          className="text-xs font-sans font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1"
          style={{ color: "var(--accent)" }}
        >
          Read more
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </motion.article>
  );
}

export default function CoffeeBlog() {
  return (
    <SectionWrapper id="coffee">
      {/* Decorative coffee ring */}
      <div className="relative">
        <div
          className="absolute -top-8 -right-8 w-40 h-40 rounded-full pointer-events-none opacity-5"
          style={{ border: "20px solid var(--accent-warm)" }}
          aria-hidden="true"
        />
      </div>

      <SectionHeading
        label="04 — Coffee"
        title="Brewed thoughts."
        subtitle="Notes from cafés, coffee experiments, and engineering ideas that start with a good cup."
      />

      {/* Featured quote */}
      <motion.blockquote
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="mb-10 pl-5 border-l-2 italic text-base sm:text-lg"
        style={{
          borderColor: "var(--accent-warm)",
          color: "var(--ink-muted)",
        }}
      >
        &ldquo;The best circuit ideas happen over a slow pour-over and a blank notebook.&rdquo;
      </motion.blockquote>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {blogPosts.map((post, i) => (
          <BlogCard key={post.id} post={post} index={i} />
        ))}
      </div>

      {/* Coming soon note */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-center text-sm mt-8 font-sans"
        style={{ color: "var(--ink-faint)" }}
      >
        More posts brewing — check back soon. ☕
      </motion.p>
    </SectionWrapper>
  );
}
