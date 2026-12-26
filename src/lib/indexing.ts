import { appEnvSchema, siteIndexingSchema } from "@/config/env.schema";

/**
 * Search-engine indexing policy.
 *
 * Indexing is allowed only when BOTH of these hold:
 *   APP_ENV=production  AND  SITE_INDEXING=allow
 * Anything else, including missing or misspelt values, means "deny".
 *
 * Deliberately independent of API_BASE_URL so that robots rules never depend
 * on backend configuration.
 *
 * Enforced in three places (any one is enough to keep a page out of search):
 *   1. src/app/robots.ts      robots.txt (computed at build time)
 *   2. src/app/layout.tsx     <meta name="robots"> (computed at build time)
 *   3. src/proxy.ts           X-Robots-Tag header (computed per request, at runtime)
 */

export interface IndexingPolicy {
  readonly allowIndexing: boolean;
}

type RawEnv = Readonly<Record<string, string | undefined>>;

export function resolveIndexingPolicy(raw: RawEnv): IndexingPolicy {
  const appEnv = appEnvSchema.safeParse(raw.APP_ENV?.trim());
  const indexing = siteIndexingSchema.safeParse(raw.SITE_INDEXING?.trim());
  const allowIndexing =
    appEnv.success && appEnv.data === "production" && indexing.success && indexing.data === "allow";
  return { allowIndexing };
}

export const NOINDEX_HEADER_VALUE = "noindex, nofollow, noarchive";
