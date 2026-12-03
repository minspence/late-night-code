import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Run PostCSS/loader evaluation in worker threads instead of child processes.
    // Turbopack's child process exited early on the shared build host.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default nextConfig;
