import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the whole site compiles to plain HTML/CSS/JS in /out.
  // No server, free hosting, instant loads on weak networks (docs/01).
  output: "export",
  trailingSlash: true,
  images: {
    // Photos are pre-optimized at export time (docs/09); no runtime optimizer exists in static export.
    unoptimized: true,
  },
};

export default nextConfig;
