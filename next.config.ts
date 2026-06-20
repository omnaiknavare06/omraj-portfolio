import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.223.167",
    "192.168.1.*",
    "192.168.0.*",
    "10.0.*",
    "10.0.0.*",
  ],
  experimental: {
    optimizePackageImports: ["framer-motion", "lucide-react"],
  },
};

export default nextConfig;
