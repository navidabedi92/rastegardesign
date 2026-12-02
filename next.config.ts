import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static site: `npm run build` writes plain HTML/CSS/JS to out/
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Dev server only: let phones/tablets on the local network open `npm run dev`
  // (e.g. http://192.168.1.20:3000). Without this, Next.js blocks its scripts for
  // those addresses, so nothing interactive works (e.g. the mobile menu).
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*", "*.local"],
};

export default nextConfig;
