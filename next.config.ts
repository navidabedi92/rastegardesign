import type { NextConfig } from "next";
import { site } from "./src/content/site";

// Reminder when building without the site's address: link previews would
// point at localhost. (site.url in src/content/site.ts, see DEPLOY.md)
if (process.argv.includes("build") && !process.env.NEXT_PUBLIC_SITE_URL && !site.url) {
  console.warn(
    "\n⚠  The site address is empty (url in src/content/site.ts). Fine for testing, but set it before publishing:" +
      "\n   link previews (LinkedIn, WhatsApp…) and the sitemap need the site's real address.\n",
  );
}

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
