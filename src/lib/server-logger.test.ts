import { describe, expect, it } from "vitest";

import { ApiError } from "@/services/api/api-error";

import { buildRequestErrorLog } from "./server-logger";

describe("buildRequestErrorLog", () => {
  it("strips query strings and never includes unknown error messages", () => {
    const error = Object.assign(new Error("failed for student@example.com"), { digest: "123abc" });
    const log = buildRequestErrorLog(error, {
      method: "GET",
      path: "/search/?q=student@example.com",
    });
    const serialized = JSON.stringify(log);
    expect(log.path).toBe("/search/");
    expect(log.digest).toBe("123abc");
    expect(serialized).not.toContain("student@example.com");
  });

  it("includes only the safe JSON form of ApiError", () => {
    const error = new ApiError({
      kind: "server_error",
      endpoint: "crmLead",
      status: 500,
      backendMessage: "9876543210",
    });
    const log = buildRequestErrorLog(error, { method: "POST", path: "/x" });
    expect(log.api).toMatchObject({ kind: "server_error", endpoint: "crmLead", status: 500 });
    expect(JSON.stringify(log)).not.toContain("9876543210");
  });
});
