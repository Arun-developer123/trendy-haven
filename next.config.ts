// File: next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    unoptimized: true,
    domains: ["images.unsplash.com"], // for Unsplash product images
  },
};

export default nextConfig;
