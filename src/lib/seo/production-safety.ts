/**
 * Pure production SEO configuration safety checks.
 * Prevents production builds (`APP_ENV=production`) from silently baking
 * localhost origins, non-HTTPS URLs, or placeholder verification/tracking IDs.
 */

type RawEnv = Readonly<Record<string, string | undefined>>;

export interface ProductionSeoCheckResult {
  readonly ok: boolean;
  readonly errors: readonly string[];
  readonly warnings: readonly string[];
}

const LOCAL_OR_INVALID_HOST_RE = /(?:^|\.)(?:localhost|invalid)$|^127\.0\.0\.1$|^0\.0\.0\.0$|^\[::1\]$/i;
const PLACEHOLDER_TOKEN_RE = /^(?:YOUR_VERIFICATION_CODE|G-XXXXXX|AW-YYYYYY|GTM-XXXXXX|REPLACE_ME)$/i;

export function validateProductionSeoEnv(raw: RawEnv): ProductionSeoCheckResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const appEnv = (raw.APP_ENV ?? raw.NEXT_PUBLIC_APP_ENV)?.trim().toLowerCase() ?? "development";

  // Check placeholder verification/tracking tokens in any environment where they are set.
  const verification = raw.GOOGLE_SITE_VERIFICATION?.trim();
  if (verification && PLACEHOLDER_TOKEN_RE.test(verification)) {
    errors.push("GOOGLE_SITE_VERIFICATION contains a placeholder token.");
  }
  const gaId = raw.NEXT_PUBLIC_GA_ID?.trim();
  if (gaId && PLACEHOLDER_TOKEN_RE.test(gaId)) {
    errors.push("NEXT_PUBLIC_GA_ID contains a placeholder token.");
  }

  // Only enforce strict origin rules when building/running as production.
  if (appEnv !== "production") {
    return { ok: errors.length === 0, errors, warnings };
  }

  const rawSiteUrl = raw.NEXT_PUBLIC_SITE_URL?.trim() || raw.NEXT_PUBLIC_APP_URL?.trim() || "";
  if (!rawSiteUrl) {
    errors.push(
      "NEXT_PUBLIC_APP_URL (or NEXT_PUBLIC_SITE_URL) must be set to https://collegeall.com when APP_ENV=production.",
    );
  } else {
    try {
      const parsed = new URL(rawSiteUrl);
      if (parsed.protocol !== "https:") {
        errors.push(`Production site URL must use https:// (got ${parsed.protocol}).`);
      }
      if (LOCAL_OR_INVALID_HOST_RE.test(parsed.hostname)) {
        errors.push(
          `Production site URL must not point to localhost/loopback/invalid host (got ${parsed.hostname}).`,
        );
      }
    } catch {
      errors.push("NEXT_PUBLIC_APP_URL is not a valid absolute URL.");
    }
  }

  const indexing = raw.SITE_INDEXING?.trim().toLowerCase();
  if (indexing !== "allow") {
    warnings.push(
      `SITE_INDEXING is "${indexing || "unset"}" in production — robots.txt and meta robots will block indexing until set to "allow".`,
    );
  }

  if (!verification) {
    warnings.push("GOOGLE_SITE_VERIFICATION is unset (add the real Search Console token if using meta verification).");
  }

  return { ok: errors.length === 0, errors, warnings };
}
