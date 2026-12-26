import type { ZodType } from "zod";

import type { HttpMethod } from "@/types/api";

import { ApiError, kindFromStatus } from "./api-error";

/**
 * Transport shared by the server and browser clients: timeout, abort,
 * JSON parsing, schema validation and error normalisation.
 *
 * It does not log anything, add auth, or know which backend it talks to.
 */

export interface CoreRequest<T> {
  /** Fully built URL (absolute on the server, same-origin path in the browser). */
  url: string;
  /** Log-safe label, e.g. an endpoint id. Never a URL with a query string. */
  label: string;
  method: HttpMethod;
  headers: Headers;
  body?: unknown;
  schema: ZodType<T>;
  timeoutMs: number;
  signal?: AbortSignal | undefined;
  credentials?: RequestCredentials;
  cache?: RequestCache | undefined;
}

export type FetchLike = (input: string, init: RequestInit) => Promise<Response>;

export async function executeRequest<T>(
  request: CoreRequest<T>,
  fetchImpl: FetchLike = fetch,
): Promise<T> {
  const { label, schema } = request;
  const timeoutSignal = AbortSignal.timeout(request.timeoutMs);
  const signal = request.signal ? AbortSignal.any([timeoutSignal, request.signal]) : timeoutSignal;

  const headers = new Headers(request.headers);
  headers.set("Accept", "application/json");
  let body: string | undefined;
  if (request.body !== undefined) {
    headers.set("Content-Type", "application/json");
    body = JSON.stringify(request.body);
  }

  const init: RequestInit = { method: request.method, headers, signal, redirect: "error" };
  if (body !== undefined) init.body = body;
  if (request.credentials) init.credentials = request.credentials;
  if (request.cache) init.cache = request.cache;

  let response: Response;
  try {
    response = await fetchImpl(request.url, init);
  } catch (cause) {
    if (request.signal?.aborted) throw new ApiError({ kind: "aborted", endpoint: label, cause });
    if (timeoutSignal.aborted) throw new ApiError({ kind: "timeout", endpoint: label, cause });
    throw new ApiError({ kind: "network", endpoint: label, cause });
  }

  const payload = await readJson(response);

  if (!response.ok) {
    throw new ApiError({
      kind: kindFromStatus(response.status),
      endpoint: label,
      status: response.status,
      backendMessage: extractMessage(payload.value),
    });
  }

  if (!payload.ok) {
    throw new ApiError({ kind: "invalid_response", endpoint: label, status: response.status });
  }

  const parsed = schema.safeParse(payload.value);
  if (!parsed.success) {
    // Paths and issue codes only. Values could contain personal data.
    const issues = parsed.error.issues.map(
      (issue) => `${issue.path.join(".") || "(root)"}: ${issue.code}`,
    );
    throw new ApiError({
      kind: "invalid_response",
      endpoint: label,
      status: response.status,
      issues,
    });
  }
  return parsed.data;
}

type JsonResult = { ok: true; value: unknown } | { ok: false; value: undefined };

async function readJson(response: Response): Promise<JsonResult> {
  if (response.status === 204) return { ok: true, value: undefined };
  let text: string;
  try {
    text = await response.text();
  } catch {
    return { ok: false, value: undefined };
  }
  if (text.trim() === "") return { ok: true, value: undefined };
  try {
    return { ok: true, value: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, value: undefined };
  }
}

function extractMessage(value: unknown): string | undefined {
  if (typeof value === "object" && value !== null && "message" in value) {
    const message = (value as { message: unknown }).message;
    if (typeof message === "string") return message;
  }
  return undefined;
}
