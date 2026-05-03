import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  compress: true,
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
