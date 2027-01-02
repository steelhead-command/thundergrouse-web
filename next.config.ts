import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fungi Forage opens these two addresses without ".html".
  async rewrites() {
    return [
      { source: "/fungi-friends/privacy", destination: "/fungi-friends/privacy.html" },
      { source: "/fungi-friends/support", destination: "/fungi-friends/support.html" },
    ];
  },
};

export default nextConfig;
