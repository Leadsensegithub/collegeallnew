/**
 * One error type for every API failure, on the server and in the browser.
 *
 * Privacy rules:
 * - `message` contains only the error kind, the endpoint label and the HTTP
 *   status. Never request bodies, response bodies, tokens or query strings.
 * - `backendMessage` keeps the backend's own message (it may contain user
 *   input, e.g. an email). Features may show it after mapping, but it must
 *   never be logged. `toJSON()` leaves it out.
 */

export type ApiErrorKind =
  | "configuration" // endpoint not verified, bad definition, missing env
  | "unauthenticated" // no session for an endpoint that needs one, or HTTP 401
  | "forbidden" // HTTP 403
  | "not_found" // HTTP 404
  | "rate_limited" // HTTP 429
  | "client_error" // other HTTP 4xx
  | "server_error" // HTTP 5xx
  | "timeout"
  | "network"
  | "aborted" // cancelled by the caller
  | "invalid_response" // not JSON, or did not match the expected schema
  | "backend_rejected"; // HTTP 2xx but the body reports a failure

export interface ApiErrorInit {
  kind: ApiErrorKind;
  endpoint: string;
  status?: number | undefined;
  issues?: readonly string[] | undefined;
  backendMessage?: string | undefined;
  cause?: unknown;
}

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly endpoint: string;
  readonly status: number | undefined;
  readonly issues: readonly string[];
  readonly backendMessage: string | undefined;

  constructor(init: ApiErrorInit) {
    const status = init.status === undefined ? "" : ` (HTTP ${init.status})`;
    super(`API ${init.kind} for ${init.endpoint}${status}`, { cause: init.cause });
    this.name = "ApiError";
    this.kind = init.kind;
    this.endpoint = init.endpoint;
    this.status = init.status;
    this.issues = init.issues ?? [];
    this.backendMessage = init.backendMessage;
  }

  /** True for failures that may succeed if tried again. */
  get retryable(): boolean {
    return (
      this.kind === "timeout" ||
      this.kind === "network" ||
      this.kind === "server_error" ||
      this.kind === "rate_limited"
    );
  }

  /** Log-safe representation. Omits `backendMessage` and `cause`. */
  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      kind: this.kind,
      endpoint: this.endpoint,
      status: this.status,
      issues: this.issues,
    };
  }
}

export function isApiError(value: unknown): value is ApiError {
  return value instanceof ApiError;
}

export function kindFromStatus(status: number): ApiErrorKind {
  if (status === 401) return "unauthenticated";
  if (status === 403) return "forbidden";
  if (status === 404) return "not_found";
  if (status === 429) return "rate_limited";
  if (status >= 500) return "server_error";
  return "client_error";
}

const USER_MESSAGES: Record<ApiErrorKind, string> = {
  configuration: "This feature is not available yet.",
  unauthenticated: "Please sign in to continue.",
  forbidden: "You do not have access to this.",
  not_found: "We could not find what you were looking for.",
  rate_limited: "Too many attempts. Please wait a moment and try again.",
  client_error: "Something about the request was not right. Please check and try again.",
  server_error: "Our service is having trouble right now. Please try again shortly.",
  timeout: "The request took too long. Please try again.",
  network: "We could not reach our service. Please check your connection.",
  aborted: "The request was cancelled.",
  invalid_response: "We received an unexpected response. Please try again.",
  backend_rejected: "We could not complete your request. Please try again.",
};

const FALLBACK_MESSAGE = "Something went wrong. Please try again.";

/** A safe, generic message for any thrown value. Never exposes internals. */
export function getUserMessage(error: unknown): string {
  return isApiError(error) ? USER_MESSAGES[error.kind] : FALLBACK_MESSAGE;
}
