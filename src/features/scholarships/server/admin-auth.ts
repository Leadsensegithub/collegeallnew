import "server-only";

import { createHash, timingSafeEqual } from "node:crypto";

import { parseServerEnv } from "@/config/env.schema";

export type AdminAuthResult =
  | { readonly ok: true }
  | { readonly ok: false; readonly status: 401 | 503; readonly message: string };

function safeCompareSecret(provided: string, expected: string): boolean {
  const providedDigest = createHash("sha256").update(provided).digest();
  const expectedDigest = createHash("sha256").update(expected).digest();
  return timingSafeEqual(providedDigest, expectedDigest);
}

/**
 * Verifies admin API authorization against `SCHOLARSHIP_ADMIN_API_KEY`.
 * Rejects unauthenticated requests with 401 and unconfigured environments with 503.
 */
export function requireAdminScholarshipAuth(request: Request): AdminAuthResult {
  const configuredKey = parseServerEnv(process.env).SCHOLARSHIP_ADMIN_API_KEY;
  if (!configuredKey) {
    return {
      ok: false,
      status: 503,
      message: "Admin scholarship management key is not configured on the server.",
    };
  }

  const headerKey = request.headers.get("x-admin-key")?.trim();
  const authHeader = request.headers.get("authorization")?.trim();
  const bearerToken =
    authHeader && /^Bearer\s+/i.test(authHeader) ? authHeader.slice(7).trim() : undefined;
  const candidate = headerKey || bearerToken;

  if (!candidate || !safeCompareSecret(candidate, configuredKey)) {
    return {
      ok: false,
      status: 401,
      message: "Unauthorized admin request.",
    };
  }

  return { ok: true };
}
