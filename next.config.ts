import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A build that runs on its own, without node_modules: see tools/deploy.sh
  output: "standalone",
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
