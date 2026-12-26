import type { Instrumentation } from "next";

/**
 * Runs once when a Next.js server instance starts. Validates the server
 * environment so a misconfigured deployment fails at start-up. Node-only
 * code lives in a separate module so it is not compiled for the Edge runtime.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { assertServerEnvOnStartup } = await import("@/lib/startup-env-check");
    assertServerEnvOnStartup();
  }
}

export const onRequestError: Instrumentation.onRequestError = async (error, request, context) => {
  const { reportError } = await import("@/services/monitoring");
  reportError(error, {
    method: request.method,
    path: request.path,
    routePath: context.routePath,
    routeType: context.routeType,
  });
};
