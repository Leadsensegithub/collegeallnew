import { z, type ZodType } from "zod";

/**
 * Response envelope OBSERVED in the legacy frontend (Phase 0 audit):
 *   { status: 200, error: false, message: string | object, data: {...} }
 *
 * UNVERIFIED. Use it only for endpoints whose verified contract confirms this
 * shape. Unknown extra fields are allowed.
 */
export function legacyEnvelopeSchema<T extends ZodType>(data: T) {
  return z.looseObject({
    status: z.number(),
    error: z.boolean().optional(),
    message: z.union([z.string(), z.record(z.string(), z.unknown())]).optional(),
    data: data.optional(),
  });
}

export type LegacyEnvelope<T> = {
  status: number;
  error?: boolean | undefined;
  message?: string | Record<string, unknown> | undefined;
  data?: T | undefined;
};
