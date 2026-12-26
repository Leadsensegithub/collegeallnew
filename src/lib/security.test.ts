import { describe, expect, it } from "vitest";

import { isSafeInternalPath, sanitizeReturnPath } from "./security";

describe("security path helpers", () => {
  it.each(["/", "/courses/", "/#apply", "/universities/?q=chennai"])(
    "accepts safe internal path %s",
    (path) => {
      expect(isSafeInternalPath(path)).toBe(true);
      expect(sanitizeReturnPath(path)).toBe(path);
    },
  );

  it.each([
    "https://evil.example/phish",
    "//evil.example/redirect",
    "/\\evil.example",
    "javascript:alert(1)",
    "/courses\r\nSet-Cookie: a=1",
    "",
  ])("rejects unsafe path %s", (path) => {
    expect(isSafeInternalPath(path)).toBe(false);
    expect(sanitizeReturnPath(path)).toBe("/");
  });
});
