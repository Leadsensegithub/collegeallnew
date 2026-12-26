import { describe, expect, it } from "vitest";

import { CACHE_CONTROL_HEADERS, CACHE_PROFILES, CACHE_TAGS } from "./cache";

describe("cache conventions", () => {
  it("sanitizes university and course slugs into deterministic cache tags", () => {
    expect(CACHE_TAGS.university(" Anna University/Chennai ")).toBe(
      "catalog:university:anna-university-chennai",
    );
    expect(CACHE_TAGS.course("B.Tech")).toBe("catalog:course:b-tech");
  });

  it("exposes standard cache profile names and headers", () => {
    expect(CACHE_PROFILES.marketing).toBe("days");
    expect(CACHE_PROFILES.catalog).toBe("hours");
    expect(CACHE_CONTROL_HEADERS.noStore).toContain("no-store");
  });
});
