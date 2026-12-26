import { isApiError } from "@/services/api/api-error";
import { stripQuery } from "@/utils/url";
export interface RequestErrorContext {
  method: string;
  path: string;
  routePath?: string | undefined;
  routeType?: string | undefined;
}

export function buildRequestErrorLog(error: unknown, context: RequestErrorContext) {
  const digest =
    typeof error === "object" && error !== null && "digest" in error
      ? String((error as { digest: unknown }).digest)
      : undefined;
  return {
    level: "error",
    event: "request_error",
    errorName: error instanceof Error ? error.name : typeof error,
    digest,
    method: context.method,
    path: stripQuery(context.path),
    routePath: context.routePath,
    routeType: context.routeType,
    api: isApiError(error) ? error.toJSON() : undefined,
  };
}

export function logRequestError(error: unknown, context: RequestErrorContext): void {
  console.error(JSON.stringify(buildRequestErrorLog(error, context)));
}
