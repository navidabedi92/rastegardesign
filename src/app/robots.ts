import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteUrl";

// Static export: written to out/robots.txt at build time
export const dynamic = "force-static";

/** Let search engines index everything, and point them to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
