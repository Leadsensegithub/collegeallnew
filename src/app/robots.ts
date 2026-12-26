import type { MetadataRoute } from "next";

import { shouldIndexSite } from "@/lib/seo/indexability";
import { buildCanonicalUrl } from "@/lib/seo/site";

const PRIVATE_DISALLOW_PATHS = [
  "/api/",
  "/admin/",
  "/auth/",
  "/dashboard/",
  "/internal/",
  "/preview/",
];

/**
 * robots.txt. Blocks all crawlers unless `isProduction()` and `SITE_INDEXING=allow`.
 * In production, allows crawling public routes (including `/_next/` assets) while
 * disallowing private paths and advertising `/sitemap-index.xml`.
 */
export default function robots(): MetadataRoute.Robots {
  const allowIndexing = shouldIndexSite();

  if (!allowIndexing) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: PRIVATE_DISALLOW_PATHS,
    },
    sitemap: buildCanonicalUrl("/sitemap-index.xml"),
  };
}
