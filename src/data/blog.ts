// ─── Coffee Blog Data ──────────────────────────────────────────────────────────
// Edit this file to add or update coffee blog entries.
// Future enhancement: replace with MDX files or a CMS.

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  category: "café" | "brew notes" | "thoughts" | "recommendation";
  date: string;       // ISO date string, e.g. "2025-03-10"
  readTime: string;   // e.g. "3 min read"
  image?: string;     // path relative to /public
  tags: string[];
};

export const blogPosts: BlogPost[] = [
  {
    id: "engineering-thoughts-coffee",
    title: "Engineering Thoughts Over Coffee",
    excerpt:
      "There's something about a quiet café, a flat white, and a blank notebook that unlocks a different kind of thinking. Some of my best circuit ideas started as scribbles over coffee.",
    category: "thoughts",
    date: "2025-03-10",
    readTime: "3 min read",
    tags: ["engineering", "creativity", "morning routine"],
  },
  {
    id: "favourite-study-cafes",
    title: "My Favourite Study Cafés",
    excerpt:
      "A curated list of spots where the WiFi is reliable, the coffee is good, and the ambient noise is just right for deep work on circuit schematics or VHDL code.",
    category: "recommendation",
    date: "2025-02-18",
    readTime: "4 min read",
    tags: ["café", "study spots", "productivity"],
  },
  {
    id: "pour-over-notes",
    title: "Pour Over at 6am Before an Exam",
    excerpt:
      "A slow pour over before a digital circuits exam has become a ritual. Here's what I've learned about both the coffee and the calm it brings to pre-exam mornings.",
    category: "brew notes",
    date: "2025-01-22",
    readTime: "2 min read",
    tags: ["brew", "pour over", "ritual"],
  },
  {
    id: "espresso-and-oscilloscopes",
    title: "Espresso & Oscilloscopes",
    excerpt:
      "Debugging a PWM signal at midnight with an espresso in hand — there's an oddly satisfying rhythm to it. The spikes on the screen match the caffeine spikes in the bloodstream.",
    category: "thoughts",
    date: "2024-12-05",
    readTime: "3 min read",
    tags: ["embedded", "debugging", "espresso", "late nights"],
  },
];
