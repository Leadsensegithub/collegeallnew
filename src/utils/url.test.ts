import { describe, expect, it } from "vitest";

import { buildPath, joinUrl, stripQuery, withQuery } from "./url";

describe("url utils", () => {
  it("buildPath encodes values and fails on missing params", () => {
    expect(buildPath("/u/:slug/c/:id", { slug: "anna university", id: 3 })).toBe(
      "/u/anna%20university/c/3",
    );
    expect(() => buildPath("/u/:slug", {})).toThrowError(/slug/);
  });

  it("withQuery skips empty values and supports arrays", () => {
    expect(withQuery("/s", { q: "mba", level: ["ug", "pg"], x: null, y: undefined })).toBe(
      "/s?q=mba&level=ug&level=pg",
    );
    expect(withQuery("/s?a=1", { b: 2 })).toBe("/s?a=1&b=2");
    expect(withQuery("/s", {})).toBe("/s");
  });

  it("joinUrl handles slashes", () => {
    expect(joinUrl("https://a.test/", "/api/v1/x")).toBe("https://a.test/api/v1/x");
  });

  it("stripQuery removes query strings and fragments", () => {
    expect(stripQuery("/search/?q=student@example.com#top")).toBe("/search/");
    expect(stripQuery("/plain")).toBe("/plain");
  });
});
