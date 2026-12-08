
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Generate a static website in the /out directory
  output: "export",

  // GitHub repository subpath
  basePath: process.env.GITHUB_ACTIONS
    ? "/mukund-portfolio"
    : "",

  // GitHub Pages does not support Next.js image optimisation
  images: {
    unoptimized: true,
  },

  // Preserve your existing Turbopack configuration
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
