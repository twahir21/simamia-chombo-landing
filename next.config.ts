import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  // Pages live in app/[lang]. Swahili is served without a prefix (/bei), English with /en (/en/bei).
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/", destination: "/sw" },
        { source: "/:path((?!(?:sw|en)(?:/|$)|_next/).*)", destination: "/sw/:path" },
      ],
      // Nothing matched: show the 404 page in the right language.
      fallback: [
        { source: "/en/:path*", destination: "/en/haipo" },
        { source: "/:path*", destination: "/sw/haipo" },
      ],
    };
  },
  async redirects() {
    return [
      { source: "/sw", destination: "/", permanent: true },
      { source: "/sw/:path*", destination: "/:path*", permanent: true },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
