import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Frontend-only for now: `npm run build` writes a plain static site to /out.
  // Cache Components and Partial Prefetching don't support static export yet,
  // so they stay off. Remove `output` when you add a backend or API routes.
  output: "export",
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
