import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow SVG images from local public folder
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
