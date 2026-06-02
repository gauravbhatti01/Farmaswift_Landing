import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',   // 👈 replaces `next export`
  images: {
    unoptimized: true, // 👈 needed if you use next/image with static export
  },
};

export default nextConfig;
