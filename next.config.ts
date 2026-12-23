import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      { source: "/jal-kunj", destination: "/jal_kunj", permanent: true },
      { source: "/jal-vatika", destination: "/jal_vatika", permanent: true },
      { source: "/jal-niwas", destination: "/jal_niwas", permanent: true },
      { source: "/jal-vihar", destination: "/jal_vihar", permanent: true },
    ];
  },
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
