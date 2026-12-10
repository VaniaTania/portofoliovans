import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    globalNotFound: true,
  },
  async redirects() {
    return [
      { source: "/id", destination: "/", permanent: false },
      { source: "/id/projects", destination: "/projects", permanent: false },
    ];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/id" },
      { source: "/projects", destination: "/id/projects" },
    ];
  },
};

export default nextConfig;
