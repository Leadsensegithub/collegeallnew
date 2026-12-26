import { z } from "zod";

/**
 * Pure environment schemas and parsers. No side effects, no `process.env`
 * access, so server, runtime, API, and public configurations stay isolated.
 *
 * Validation errors list variable names and problems only. They never
 * include the values.
 */

const httpUrl = z
  .url({ protocol: /^https?$/, message: "must be an absolute http(s) URL" })
  .transform((value) => value.replace(/\/+$/, ""));

export const appEnvSchema = z.enum(["development", "staging", "production"]);
export type AppEnv = z.infer<typeof appEnvSchema>;

export const siteIndexingSchema = z.enum(["allow", "deny"]);
export type SiteIndexing = z.infer<typeof siteIndexingSchema>;

/** Core server runtime policy. All fields have safe defaults. */
export const runtimeEnvSchema = z.object({
  APP_ENV: appEnvSchema.default("development"),
  SITE_INDEXING: siteIndexingSchema.default("deny"),
});
export type RuntimeEnv = z.infer<typeof runtimeEnvSchema>;

/** Backend API integration configuration. Required only when API calls execute. */
export const apiEnvSchema = z.object({
  API_BASE_URL: httpUrl,
  API_TIMEOUT_MS: z.coerce.number().int().min(1000).max(60000).default(10000),
});
export type ApiEnv = z.infer<typeof apiEnvSchema>;

/** Combined server environment with optional backend integration fields. */
export const serverEnvSchema = runtimeEnvSchema.extend({
  API_BASE_URL: httpUrl.optional(),
  API_TIMEOUT_MS: z.coerce.number().int().min(1000).max(60000).default(10000),
  GOOGLE_SITE_VERIFICATION: z.string().trim().min(1).optional(),
  SCHOLARSHIP_DB_PATH: z.string().trim().min(1).optional(),
  SCHOLARSHIP_ADMIN_API_KEY: z.string().trim().min(16).optional(),
});
export type ServerEnv = z.infer<typeof serverEnvSchema>;

/** Public frontend variables. All fields are optional with safe defaults. */
export const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: httpUrl.optional(),
  NEXT_PUBLIC_APP_URL: httpUrl.optional(),
  NEXT_PUBLIC_SITE_NAME: z.string().trim().min(1, "must not be empty").default("CollegeAll"),
  NEXT_PUBLIC_GA_ID: z.string().trim().min(1).optional(),
  NEXT_PUBLIC_APP_ENV: z.enum(["development", "preview", "staging", "production"]).optional(),
  NEXT_PUBLIC_SCHOLARSHIP_DEADLINE: z
    .string()
    .trim()
    .min(1)
    .refine((value) => Number.isFinite(Date.parse(value)), {
      message: "must be a valid ISO-8601 date/time string",
    })
    .optional(),
});
export type PublicEnv = z.infer<typeof publicEnvSchema>;

export { httpUrl };

export class EnvValidationError extends Error {
  readonly issues: readonly string[];

  constructor(scope: string, issues: readonly string[]) {
    super(`Invalid ${scope} environment configuration:\n  - ${issues.join("\n  - ")}`);
    this.name = "EnvValidationError";
    this.issues = issues;
  }
}

type RawEnv = Readonly<Record<string, string | undefined>>;

/** Treat empty strings as unset so `FOO=` in a .env file means "missing". */
function normalize(raw: RawEnv, keys: readonly string[]): Record<string, string | undefined> {
  const out: Record<string, string | undefined> = {};
  for (const key of keys) {
    const value = raw[key];
    out[key] = value === undefined || value.trim() === "" ? undefined : value;
  }
  return out;
}

function parseWith<T extends z.ZodObject>(scope: string, schema: T, raw: RawEnv): z.infer<T> {
  const result = schema.safeParse(normalize(raw, Object.keys(schema.shape)));
  if (!result.success) {
    const issues = result.error.issues.map((issue) => {
      const key = issue.path.join(".") || "(root)";
      const problem = issue.code === "invalid_type" ? "is required" : issue.message;
      return `${key} ${problem}`;
    });
    throw new EnvValidationError(scope, issues);
  }
  return result.data;
}

export function parseRuntimeEnv(raw: RawEnv): RuntimeEnv {
  return parseWith("runtime", runtimeEnvSchema, raw);
}

export function parseApiEnv(raw: RawEnv): ApiEnv {
  return parseWith("api", apiEnvSchema, raw);
}

export function parseServerEnv(raw: RawEnv): ServerEnv {
  return parseWith("server", serverEnvSchema, raw);
}

export function parsePublicEnv(raw: RawEnv): PublicEnv {
  return parseWith("public", publicEnvSchema, raw);
}
