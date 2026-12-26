import { describe, expect, it, vi } from "vitest";
import { z } from "zod";

import { ApiError } from "./api-error";
import { clientApiRequest, isSameOriginApiPath, type SameOriginApiPath } from "./client";
import type { FetchLike } from "./request-core";

describe("isSameOriginApiPath", () => {
  it.each(["/api/session", "/api/leads?step=1", "/api/a/b/c"])("accepts %s", (path) => {
    expect(isSameOriginApiPath(path)).toBe(true);
  });

  it.each([
    "https://api.collegeall.com/api/v1/login",
    "//evil.example/api/x",
    "/api/../admin",
    "/api\\..\\x",
    "javascript:alert(1)",
    "/apix/session",
    "api/session",
    "/other/path",
  ])("rejects %s", (path) => {
    expect(isSameOriginApiPath(path)).toBe(false);
  });
});

describe("clientApiRequest", () => {
  const schema = z.object({ ok: z.boolean() });

  it("calls the relative same-origin path with same-origin credentials", async () => {
    const fetchImpl = vi.fn<FetchLike>(async () => Response.json({ ok: true }));
    await expect(clientApiRequest("/api/health", { schema, fetchImpl })).resolves.toEqual({
      ok: true,
    });
    const [url, init] = fetchImpl.mock.calls[0]!;
    expect(url).toBe("/api/health");
    expect(init.credentials).toBe("same-origin");
  });

  it("refuses cross-origin paths before calling fetch", async () => {
    const fetchImpl = vi.fn<FetchLike>();
    const path = "//evil.example/api/x" as SameOriginApiPath;
    await expect(clientApiRequest(path, { schema, fetchImpl })).rejects.toBeInstanceOf(ApiError);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("normalises HTTP failures into ApiError", async () => {
    const fetchImpl = vi.fn<FetchLike>(async () => new Response(null, { status: 503 }));
    await expect(clientApiRequest("/api/health", { schema, fetchImpl })).rejects.toMatchObject({
      kind: "server_error",
      endpoint: "/api/health",
    });
  });
});
