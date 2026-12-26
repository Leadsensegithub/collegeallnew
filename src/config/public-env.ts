import { httpUrl, parsePublicEnv, type PublicEnv } from "./env.schema";

export function getPublicEnv(): PublicEnv {
  return parsePublicEnv({
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_SITE_NAME: process.env.NEXT_PUBLIC_SITE_NAME,
    NEXT_PUBLIC_GA_ID: process.env.NEXT_PUBLIC_GA_ID,
    NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
    NEXT_PUBLIC_SCHOLARSHIP_DEADLINE: process.env.NEXT_PUBLIC_SCHOLARSHIP_DEADLINE,
  });
}

/**
 * Resolves and validates the canonical site origin without trailing slashes.
 * Uses `NEXT_PUBLIC_SITE_URL` (or legacy `NEXT_PUBLIC_APP_URL`), falling back
 * to `http://localhost:3000` in development only. Never inspects request headers.
 */
export function getSiteUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (raw) {
    return httpUrl.parse(raw);
  }
  if (process.env.NODE_ENV === "development") {
    return "http://localhost:3000";
  }
  return undefined;
}

export function resolveMetadataBaseUrl(): URL | undefined {
  const siteUrl = getSiteUrl();
  return siteUrl ? new URL(siteUrl) : undefined;
}
