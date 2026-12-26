import { getRuntimeEnv } from "@/config/env";
import { EnvValidationError } from "@/config/env.schema";

/**
 * Node.js-only start-up check, loaded from src/instrumentation.ts.
 *
 * Validates only core runtime settings (APP_ENV, SITE_INDEXING) with safe
 * defaults. Optional integrations (such as API_BASE_URL) are validated
 * lazily when their own code executes, so the frontend can start and serve
 * pages with zero environment variables configured and without calling
 * `process.exit(1)`.
 */
export function assertServerEnvOnStartup(): void {
  try {
    getRuntimeEnv();
  } catch (error) {
    if (error instanceof EnvValidationError) {
      console.error(error.message);
      return;
    }
    console.error("Invalid runtime environment configuration");
  }
}
