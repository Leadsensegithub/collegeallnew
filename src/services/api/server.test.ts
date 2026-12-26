import { beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";

import { type ApiError } from "./api-error";
import { endpoints, type EndpointDefinition } from "./endpoints";
import type { FetchLike } from "./request-core";

/**
 * No test here touches the network: every call goes through a stubbed
 * `fetchImpl`, and API_BASE_URL points at a reserved `.invalid` host.
 */

const verified = (overrides: Partial<EndpointDefinition> = {}): EndpointDefinition => ({
  id: "testEndpoint",
  method: "GET",
  path: "/api/v1/things/:id",
  auth: "none",
  verification: { status: "verified", verifiedOn: "2026-11-30", evidence: "unit test fixture" },
  ...overrides,
});

const schema = z.object({ name: z.string() });

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function stubFetch(response: Response | (() => Promise<Response>)) {
  return vi.fn<FetchLike>(async () => (typeof response === "function" ? response() : response));
}

async function loadServerClient() {
  vi.resetModules();
  return import("./server");
}

async function catchApiError(promise: Promise<unknown>): Promise<ApiError> {
  try {
    await promise;
  } catch (error) {
    if (error instanceof Error && error.name === "ApiError") {
      return error as ApiError;
    }
    throw error;
  }
  throw new Error("expected an ApiError");
}

beforeEach(() => {
  vi.stubEnv("API_BASE_URL", "https://api.example.invalid/");
  vi.stubEnv("API_TIMEOUT_MS", "2000");
});

describe("serverApiRequest guards", () => {
  it("refuses unverified endpoints without calling fetch", async () => {
    const { serverApiRequest } = await loadServerClient();
    const fetchImpl = stubFetch(json({ name: "x" }));
    const error = await catchApiError(
      serverApiRequest(endpoints.allUniversities, { schema, fetchImpl }),
    );
    expect(error.kind).toBe("configuration");
    expect(error.endpoint).toBe("allUniversities");
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("marks every legacy endpoint as unverified", () => {
    for (const endpoint of Object.values(endpoints)) {
      expect(endpoint.verification.status).toBe("unverified");
    }
  });

  it("refuses session endpoints when no session is given", async () => {
    const { serverApiRequest } = await loadServerClient();
    const fetchImpl = stubFetch(json({ name: "x" }));
    const error = await catchApiError(
      serverApiRequest(verified({ auth: "session" }), { schema, pathParams: { id: 1 }, fetchImpl }),
    );
    expect(error.kind).toBe("unauthenticated");
    expect(fetchImpl).not.toHaveBeenCalled();
  });
});

describe("serverApiRequest requests", () => {
  it("builds the URL from API_BASE_URL with encoded path and query params", async () => {
    const { serverApiRequest } = await loadServerClient();
    const fetchImpl = stubFetch(json({ name: "ok" }));
    await serverApiRequest(verified(), {
      schema,
      pathParams: { id: "a b/c" },
      query: { q: "mba & mca", page: 2, empty: undefined },
      fetchImpl,
    });
    const [url, init] = fetchImpl.mock.calls[0]!;
    expect(url).toBe("https://api.example.invalid/api/v1/things/a%20b%2Fc?q=mba+%26+mca&page=2");
    expect(init.method).toBe("GET");
    expect(init.redirect).toBe("error");
    expect(new Headers(init.headers).get("Accept")).toBe("application/json");
  });

  it("forwards the session token in the configured header only", async () => {
    const { serverApiRequest } = await loadServerClient();
    const fetchImpl = stubFetch(json({ name: "ok" }));
    await serverApiRequest(verified({ auth: "session" }), {
      schema,
      pathParams: { id: 1 },
      session: { token: "tok_123" },
      fetchImpl,
    });
    const headers = new Headers(fetchImpl.mock.calls[0]![1].headers);
    expect(headers.get("authtoken")).toBe("tok_123");
    expect(headers.get("cookie")).toBeNull();
  });

  it("sends JSON bodies with a content type", async () => {
    const { serverApiRequest } = await loadServerClient();
    const fetchImpl = stubFetch(json({ name: "ok" }));
    await serverApiRequest(verified({ method: "POST" }), {
      schema,
      pathParams: { id: 1 },
      body: { a: 1 },
      fetchImpl,
    });
    const init = fetchImpl.mock.calls[0]![1];
    expect(init.body).toBe('{"a":1}');
    expect(new Headers(init.headers).get("Content-Type")).toBe("application/json");
  });

  it("returns schema-validated data", async () => {
    const { serverApiRequest } = await loadServerClient();
    const fetchImpl = stubFetch(json({ name: "Anna", extra: true }));
    await expect(
      serverApiRequest(verified(), { schema, pathParams: { id: 1 }, fetchImpl }),
    ).resolves.toEqual({ name: "Anna" });
  });

  it("allows an unverified endpoint only with explicit opt-in", async () => {
    const { serverApiRequest } = await loadServerClient();
    const fetchImpl = stubFetch(json({ name: "ok" }));
    await serverApiRequest(endpoints.allUniversities, { schema, allowUnverified: true, fetchImpl });
    expect(fetchImpl.mock.calls[0]![0]).toBe("https://api.example.invalid/api/v1/all-universities");
  });
});

describe("serverApiRequest error handling", () => {
  it("reports schema mismatches by path and code, without values", async () => {
    const { serverApiRequest } = await loadServerClient();
    const fetchImpl = stubFetch(json({ name: 42, email: "student@example.com" }));
    const error = await catchApiError(
      serverApiRequest(verified(), { schema, pathParams: { id: 1 }, fetchImpl }),
    );
    expect(error.kind).toBe("invalid_response");
    expect(error.issues).toEqual(["name: invalid_type"]);
    expect(JSON.stringify(error)).not.toContain("student@example.com");
  });

  it("treats non-JSON success bodies as invalid responses", async () => {
    const { serverApiRequest } = await loadServerClient();
    const fetchImpl = stubFetch(new Response("<html>oops</html>", { status: 200 }));
    const error = await catchApiError(
      serverApiRequest(verified(), { schema, pathParams: { id: 1 }, fetchImpl }),
    );
    expect(error.kind).toBe("invalid_response");
  });

  it("maps HTTP errors and keeps the backend message out of logs", async () => {
    const { serverApiRequest } = await loadServerClient();
    const fetchImpl = stubFetch(json({ message: "phone 9876543210 already registered" }, 500));
    const error = await catchApiError(
      serverApiRequest(verified(), { schema, pathParams: { id: 1 }, fetchImpl }),
    );
    expect(error.kind).toBe("server_error");
    expect(error.status).toBe(500);
    expect(error.retryable).toBe(true);
    expect(error.backendMessage).toBe("phone 9876543210 already registered");
    expect(error.message).not.toContain("9876543210");
    expect(JSON.stringify(error)).not.toContain("9876543210");
  });

  it("maps 401 to unauthenticated and 404 to not_found", async () => {
    const { serverApiRequest } = await loadServerClient();
    const e401 = await catchApiError(
      serverApiRequest(verified(), {
        schema,
        pathParams: { id: 1 },
        fetchImpl: stubFetch(json({}, 401)),
      }),
    );
    const e404 = await catchApiError(
      serverApiRequest(verified(), {
        schema,
        pathParams: { id: 1 },
        fetchImpl: stubFetch(new Response(null, { status: 404 })),
      }),
    );
    expect(e401.kind).toBe("unauthenticated");
    expect(e404.kind).toBe("not_found");
  });

  it("maps fetch failures to network errors", async () => {
    const { serverApiRequest } = await loadServerClient();
    const fetchImpl = vi.fn<FetchLike>(async () => {
      throw new TypeError("fetch failed");
    });
    const error = await catchApiError(
      serverApiRequest(verified(), { schema, pathParams: { id: 1 }, fetchImpl }),
    );
    expect(error.kind).toBe("network");
  });

  it("maps a timeout to a timeout error", async () => {
    const { serverApiRequest } = await loadServerClient();
    const fetchImpl = vi.fn<FetchLike>(
      (_url, init) =>
        new Promise((_resolve, reject) => {
          init.signal?.addEventListener("abort", () =>
            reject(new DOMException("aborted", "AbortError")),
          );
        }),
    );
    const error = await catchApiError(
      serverApiRequest(verified(), {
        schema,
        pathParams: { id: 1 },
        timeoutMs: 25,
        fetchImpl,
      }),
    );
    expect(error.kind).toBe("timeout");
  });

  it("maps caller cancellation to an aborted error", async () => {
    const { serverApiRequest } = await loadServerClient();
    const controller = new AbortController();
    const fetchImpl = vi.fn<FetchLike>((_url, init) => {
      if (init.signal?.aborted) {
        return Promise.reject(new DOMException("aborted", "AbortError"));
      }
      return new Promise((_resolve, reject) => {
        init.signal?.addEventListener("abort", () =>
          reject(new DOMException("aborted", "AbortError")),
        );
      });
    });
    controller.abort();
    const error = await catchApiError(
      serverApiRequest(verified(), {
        schema,
        pathParams: { id: 1 },
        signal: controller.signal,
        fetchImpl,
      }),
    );
    expect(error.kind).toBe("aborted");
  });

  it("maps missing API_BASE_URL to a configuration ApiError", async () => {
    vi.stubEnv("API_BASE_URL", "");
    const { serverApiRequest } = await loadServerClient();
    const error = await catchApiError(
      serverApiRequest(verified(), {
        schema,
        pathParams: { id: 1 },
        fetchImpl: stubFetch(json({})),
      }),
    );
    expect(error.kind).toBe("configuration");
    expect(error.issues).toEqual(["API_BASE_URL is required"]);
  });
});
