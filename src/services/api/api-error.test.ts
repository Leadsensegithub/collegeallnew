import { describe, expect, it } from "vitest";

import { ApiError, getUserMessage, isApiError, kindFromStatus } from "./api-error";

describe("kindFromStatus", () => {
  it.each([
    [400, "client_error"],
    [401, "unauthenticated"],
    [403, "forbidden"],
    [404, "not_found"],
    [422, "client_error"],
    [429, "rate_limited"],
    [500, "server_error"],
    [503, "server_error"],
  ] as const)("%i -> %s", (status, kind) => {
    expect(kindFromStatus(status)).toBe(kind);
  });
});

describe("ApiError", () => {
  it("builds a log-safe message from kind, endpoint and status only", () => {
    const error = new ApiError({
      kind: "server_error",
      endpoint: "crmLead",
      status: 502,
      backendMessage: "student@example.com already exists",
    });
    expect(error.message).toBe("API server_error for crmLead (HTTP 502)");
    expect(error.message).not.toContain("@");
    expect(isApiError(error)).toBe(true);
    expect(error).toBeInstanceOf(Error);
  });

  it("omits backendMessage from its JSON form", () => {
    const error = new ApiError({
      kind: "client_error",
      endpoint: "login",
      status: 400,
      backendMessage: "secret",
    });
    const json = JSON.stringify(error);
    expect(json).not.toContain("secret");
    expect(JSON.parse(json)).toEqual({
      name: "ApiError",
      kind: "client_error",
      endpoint: "login",
      status: 400,
      issues: [],
    });
  });

  it("flags only transient failures as retryable", () => {
    expect(new ApiError({ kind: "timeout", endpoint: "x" }).retryable).toBe(true);
    expect(new ApiError({ kind: "network", endpoint: "x" }).retryable).toBe(true);
    expect(new ApiError({ kind: "server_error", endpoint: "x" }).retryable).toBe(true);
    expect(new ApiError({ kind: "rate_limited", endpoint: "x" }).retryable).toBe(true);
    expect(new ApiError({ kind: "client_error", endpoint: "x" }).retryable).toBe(false);
    expect(new ApiError({ kind: "unauthenticated", endpoint: "x" }).retryable).toBe(false);
  });
});

describe("getUserMessage", () => {
  it("maps API errors to generic, friendly text", () => {
    expect(getUserMessage(new ApiError({ kind: "network", endpoint: "x" }))).toMatch(/connection/);
  });

  it("never exposes the message of unknown errors", () => {
    expect(getUserMessage(new Error("DB password is hunter2"))).toBe(
      "Something went wrong. Please try again.",
    );
    expect(getUserMessage("raw string")).toBe("Something went wrong. Please try again.");
  });
});
