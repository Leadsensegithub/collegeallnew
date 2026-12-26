/**
 * Shared caching conventions for Next.js Cache Components and HTTP responses.
 *
 * Uses built-in Next.js primitives (`cacheLife`, `cacheTag`, `Cache-Control`)
 * so deployments remain hosting-neutral without Redis or external stores.
 */

export const CACHE_PROFILES = {
  /** Marketing shell and reference data that updates infrequently. */
  marketing: "days",
  /** Public university and course directories once backend data is verified. */
  catalog: "hours",
  /** Dynamic queries or user-specific views that must stay fresh. */
  live: "minutes",
} as const;

export type CacheProfileName = (typeof CACHE_PROFILES)[keyof typeof CACHE_PROFILES];

export const CACHE_CONTROL_HEADERS = {
  noStore: "no-store, max-age=0",
  publicRevalidateShort: "public, max-age=60, stale-while-revalidate=300",
  publicImmutableAsset: "public, max-age=31536000, immutable",
} as const;

function sanitizeSlug(slug: string): string {
  return slug
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "-");
}

export const CACHE_TAGS = {
  homepage: "home:page",
  universities: "catalog:universities",
  university: (slug: string) => `catalog:university:${sanitizeSlug(slug)}`,
  courses: "catalog:courses",
  course: (slug: string) => `catalog:course:${sanitizeSlug(slug)}`,
} as const;
