import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves static files only.
  output: "export",

  // Project Pages are hosted under /mukund-portfolio.
  basePath: process.env.GITHUB_ACTIONS ? "/mukund-portfolio" : "",

  // Export image files directly; no Next.js image server is available.
  images: {
    unoptimized: true,
  },

  // Directory URLs (for example /work/project/) resolve on GitHub Pages.
  trailingSlash: true,

  // Preserve the existing Tailwind CSS Turbopack loader.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
