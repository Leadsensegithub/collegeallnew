import { describe, expect, it } from "vitest";

import { resolveIndexingPolicy } from "./indexing";

describe("resolveIndexingPolicy", () => {
  it.each([
    [{}, false],
    [{ APP_ENV: "development", SITE_INDEXING: "allow" }, false],
    [{ APP_ENV: "staging", SITE_INDEXING: "allow" }, false],
    [{ APP_ENV: "production" }, false],
    [{ APP_ENV: "production", SITE_INDEXING: "deny" }, false],
    [{ APP_ENV: "production", SITE_INDEXING: "ALLOW" }, false],
    [{ APP_ENV: "Production", SITE_INDEXING: "allow" }, false],
    [{ APP_ENV: "production", SITE_INDEXING: "allow" }, true],
    [{ APP_ENV: " production ", SITE_INDEXING: " allow " }, true],
  ])("%o -> allowIndexing=%s", (env, expected) => {
    expect(resolveIndexingPolicy(env).allowIndexing).toBe(expected);
  });

  it("does not depend on API_BASE_URL", () => {
    expect(
      resolveIndexingPolicy({ APP_ENV: "production", SITE_INDEXING: "allow" }).allowIndexing,
    ).toBe(true);
  });
});
