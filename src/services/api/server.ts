import "server-only";

import type { ZodType } from "zod";

import { getApiEnv } from "@/config/env";
import { EnvValidationError, type ApiEnv } from "@/config/env.schema";
import type { PathParams, QueryParams } from "@/types/api";
import { buildPath, joinUrl, withQuery } from "@/utils/url";

import { ApiError } from "./api-error";
import { AUTH_FORWARDING, type EndpointDefinition } from "./endpoints";
import { executeRequest, type FetchLike } from "./request-core";

/**
 * Server-side client for the CollegeAll backend.
 *
 * - Uses the server-only API_BASE_URL. Never runs in the browser
 *   (`server-only` breaks the build if a Client Component imports it).
 * - Refuses endpoints that are not verified, unless the caller explicitly
 *   opts in (for an approved integration test against a non-production API).
 * - Forwards a session only when given one, using AUTH_FORWARDING. It never
 *   copies incoming browser cookies or headers to the backend.
 * - Logs nothing. Errors are ApiError instances with log-safe messages.
 */

export interface BackendSession {
  /** Token obtained by the (future) session layer. Never log it. */
  readonly token: string;
}

export interface ServerRequestOptions<T> {
  schema: ZodType<T>;
  pathParams?: PathParams;
  query?: QueryParams;
  body?: unknown;
  session?: BackendSession | undefined;
  headers?: HeadersInit;
  signal?: AbortSignal;
  timeoutMs?: number;
  cache?: RequestCache;
  /** Allow an endpoint whose contract is not verified. Default false. */
  allowUnverified?: boolean;
  /** Test seam. Defaults to the global fetch. */
  fetchImpl?: FetchLike;
}

export async function serverApiRequest<T>(
  endpoint: EndpointDefinition,
  options: ServerRequestOptions<T>,
): Promise<T> {
  if (endpoint.verification.status !== "verified" && options.allowUnverified !== true) {
    throw new ApiError({
      kind: "configuration",
      endpoint: endpoint.id,
      issues: ["endpoint contract is not verified"],
    });
  }

  const headers = new Headers(options.headers);
  if (endpoint.auth === "session") {
    if (!options.session?.token) {
      throw new ApiError({ kind: "unauthenticated", endpoint: endpoint.id });
    }
    headers.set(AUTH_FORWARDING.headerName, options.session.token);
  }

  const env = readApiConfig(endpoint.id);
  const path = withQuery(buildPath(endpoint.path, options.pathParams), options.query);

  return executeRequest(
    {
      url: joinUrl(env.API_BASE_URL, path),
      label: endpoint.id,
      method: endpoint.method,
      headers,
      body: options.body,
      schema: options.schema,
      timeoutMs: options.timeoutMs ?? env.API_TIMEOUT_MS,
      signal: options.signal,
      cache: options.cache,
    },
    options.fetchImpl,
  );
}

function readApiConfig(endpointId: string): ApiEnv {
  try {
    return getApiEnv();
  } catch (error) {
    if (error instanceof EnvValidationError) {
      throw new ApiError({
        kind: "configuration",
        endpoint: endpointId,
        issues: error.issues,
        cause: error,
      });
    }
    throw new ApiError({
      kind: "configuration",
      endpoint: endpointId,
      issues: ["API_BASE_URL is not configured"],
      cause: error,
    });
  }
}
