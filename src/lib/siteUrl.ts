import { site } from "@/content/site";

/**
 * The site's public address without a trailing slash: `site.url` in
 * src/content/site.ts (or NEXT_PUBLIC_SITE_URL, if set when building, which
 * wins). Link previews, the sitemap and robots.txt use it. See DEPLOY.md.
 * Until it's set (local work), it falls back to localhost.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || site.url || "http://localhost:3000").replace(/\/+$/, "");
