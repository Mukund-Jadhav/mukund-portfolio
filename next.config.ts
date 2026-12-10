
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves static files only.
  output: "export",

  // GitHub repository subpath
  basePath: process.env.GITHUB_ACTIONS
    ? "/mukund-portfolio"
    : "",

  // GitHub Pages does not support Next.js image optimisation.
  images: {
    unoptimized: true,
  },

  // Directory URLs resolve on GitHub Pages.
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
