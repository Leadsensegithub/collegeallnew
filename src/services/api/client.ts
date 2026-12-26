import type { ZodType } from "zod";

import type { HttpMethod } from "@/types/api";

import { ApiError } from "./api-error";
import { executeRequest, type FetchLike } from "./request-core";

/**
 * Browser-side client.
 *
 * It talks ONLY to same-origin Next.js endpoints under `/api/` (Route
 * Handlers that this app will own). It never calls the CollegeAll backend
 * directly and never sees API_BASE_URL or tokens. Session cookies, once the
 * session layer exists, are sent automatically by the browser because the
 * request is same-origin.
 *
 * No such Route Handlers exist yet (Phase 1). See docs/ARCHITECTURE.md.
 */

export type SameOriginApiPath = `/api/${string}`;

export interface ClientRequestOptions<T> {
  method?: HttpMethod;
  body?: unknown;
  schema: ZodType<T>;
  signal?: AbortSignal;
  timeoutMs?: number;
  /** Test seam. Defaults to the global fetch. */
  fetchImpl?: FetchLike;
}

const DEFAULT_TIMEOUT_MS = 15000;

/** Accepts `/api/...` paths only: no scheme, host, protocol-relative or backslash tricks. */
export function isSameOriginApiPath(path: string): path is SameOriginApiPath {
  return (
    path.startsWith("/api/") &&
    !path.startsWith("//") &&
    !path.includes("\\") &&
    !/^[a-z][a-z0-9+.-]*:/i.test(path) &&
    !path.split(/[?#]/)[0]!.split("/").includes("..")
  );
}

export async function clientApiRequest<T>(
  path: SameOriginApiPath,
  options: ClientRequestOptions<T>,
): Promise<T> {
  const label = path.split(/[?#]/)[0] ?? path;
  if (!isSameOriginApiPath(path)) {
    throw new ApiError({
      kind: "configuration",
      endpoint: "invalid-path",
      issues: ["path must be a same-origin /api/ path"],
    });
  }

  return executeRequest(
    {
      url: path,
      label,
      method: options.method ?? "GET",
      headers: new Headers(),
      body: options.body,
      schema: options.schema,
      timeoutMs: options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
      signal: options.signal,
      credentials: "same-origin",
    },
    options.fetchImpl,
  );
}
