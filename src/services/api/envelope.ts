import type { LegacyEnvelope } from "@/schemas/legacy-envelope";

import { ApiError } from "./api-error";

/**
 * Return `data` from a legacy envelope, or throw `backend_rejected` when the
 * body reports failure (`error: true` or `status` other than 200), even if
 * the HTTP status was 2xx.
 *
 * The success rule matches what the legacy frontend mostly used
 * (`status === 200 && !error`). Confirm it per endpoint during verification.
 */
export function unwrapLegacyEnvelope<T>(envelope: LegacyEnvelope<T>, endpoint: string): T {
  if (envelope.error === true || envelope.status !== 200 || envelope.data === undefined) {
    throw new ApiError({
      kind: "backend_rejected",
      endpoint,
      status: envelope.status,
      backendMessage: typeof envelope.message === "string" ? envelope.message : undefined,
    });
  }
  return envelope.data;
}
