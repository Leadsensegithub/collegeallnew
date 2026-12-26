/**
 * Shared security helpers and privacy constants.
 *
 * Keeps URL sanitization, internal-navigation guards, and header constants
 * centralized so features never re-implement ad-hoc checks.
 */

export const REDACTED_VALUE = "[REDACTED]";

export const SENSITIVE_LOG_KEYS = new Set([
  "authorization",
  "cookie",
  "set-cookie",
  "token",
  "password",
  "secret",
  "api_key",
  "apikey",
]);

/**
 * Returns true only for safe same-origin relative paths (e.g. `/courses/`, `/#apply`).
 * Rejects protocol-relative URLs (`//evil.com`), backslashes, and explicit schemes.
 */
export function isSafeInternalPath(candidate: string): boolean {
  const trimmed = candidate.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
    return false;
  }
  if (/[\r\n]/.test(trimmed)) {
    return false;
  }
  try {
    const parsed = new URL(trimmed, "https://collegeall.invalid");
    return parsed.origin === "https://collegeall.invalid";
  } catch {
    return false;
  }
}

/** Normalizes an untrusted redirect/return target to `/` when invalid. */
export function sanitizeReturnPath(candidate: string | null | undefined, fallback = "/"): string {
  const safeFallback = isSafeInternalPath(fallback) ? fallback : "/";
  if (!candidate) return safeFallback;
  return isSafeInternalPath(candidate) ? candidate.trim() : safeFallback;
}
