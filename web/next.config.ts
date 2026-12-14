import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.100.94"],
  experimental: {
    agentFeedback: true,
  },
  basePath,
  ...(basePath ? { output: "export" as const, trailingSlash: true, images: { unoptimized: true } } : {}),
  cacheComponents: !basePath,
  partialPrefetching: !basePath,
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
