import { getSiteUrl } from "@/config/public-env";

export { getSiteUrl };

/**
 * True only in actual production deployments (never preview, staging, or development).
 */
export function isProduction(): boolean {
  const vercelEnv = process.env.VERCEL_ENV?.trim().toLowerCase();
  if (vercelEnv && vercelEnv !== "production") {
    return false;
  }

  const appEnv = (process.env.APP_ENV ?? process.env.NEXT_PUBLIC_APP_ENV)?.trim().toLowerCase();
  return appEnv === "production";
}

/**
 * Normalizes a clean route path to match `trailingSlash: true` in `next.config.ts`.
 * Strips query strings and hashes so canonical and sitemap URLs never diverge.
 */
export function normalizeCanonicalPath(path: string): string {
  const withoutHash = path.split("#")[0] ?? "/";
  const withoutQuery = withoutHash.split("?")[0] ?? "/";
  const trimmed = withoutQuery.trim();

  if (!trimmed || trimmed === "/") {
    return "/";
  }

  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;

  // File endpoints (e.g. /sitemap-index.xml, /robots.txt) should not gain a trailing slash.
  if (/\.[a-z0-9]+$/i.test(withLeadingSlash)) {
    return withLeadingSlash;
  }

  return withLeadingSlash.endsWith("/") ? withLeadingSlash : `${withLeadingSlash}/`;
}

/**
 * Single URL builder shared by canonical metadata, Open Graph URLs, and sitemap entries.
 */
export function buildCanonicalUrl(path: string): string {
  const normalizedPath = normalizeCanonicalPath(path);
  const siteUrl = getSiteUrl();
  return siteUrl ? `${siteUrl}${normalizedPath}` : normalizedPath;
}
