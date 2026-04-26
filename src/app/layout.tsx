import type { Metadata, Viewport } from "next";
import "./globals.css";

// ─── SEO Metadata — edit here ────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Merve Güneyhan — Mechatronics & Microelectronics Engineer",
  description:
    "Personal portfolio of Merve Güneyhan — Mechatronics Engineering graduate and MSc Microelectronics & Microsystems student. FPGA, embedded systems, PCB design, and creative engineering.",
  keywords: [
    "mechatronics",
    "microelectronics",
    "FPGA",
    "VHDL",
    "embedded systems",
    "PCB design",
    "robotics",
    "portfolio",
    "engineer",
    "Merve Güneyhan",
  ],
  authors: [{ name: "Merve Güneyhan" }],
  creator: "Merve Güneyhan",
  openGraph: {
    type: "website",
    locale: "en_GB",
    title: "Merve Güneyhan — Engineer & Maker",
    description:
      "Mechatronics engineer exploring microelectronics, FPGA, embedded systems, and creative technology.",
    siteName: "Merve Güneyhan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Merve Güneyhan — Engineer & Maker",
    description:
      "Mechatronics engineer exploring microelectronics, FPGA, embedded systems, and creative technology.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#faf7f2",
  width: "device-width",
  initialScale: 1,
};
// ─────────────────────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="grain antialiased">
        {children}
      </body>
    </html>
  );
}
