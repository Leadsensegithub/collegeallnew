import { afterEach, describe, expect, it, vi } from "vitest";

import robots from "@/app/robots";
import { resolveIndexingPolicy } from "@/lib/indexing";

import { validateProductionSeoEnv } from "./production-safety";

describe("Production SEO Configuration Safety", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("allows a clean production SEO configuration", () => {
    const result = validateProductionSeoEnv({
      APP_ENV: "production",
      SITE_INDEXING: "allow",
      NEXT_PUBLIC_APP_URL: "https://collegeall.com",
      NEXT_PUBLIC_GA_ID: "G-0QSQ16QJ8P",
      GOOGLE_SITE_VERIFICATION: "real-token-value",
    });
    expect(result.ok).toBe(true);
    expect(result.errors).toEqual([]);
    expect(result.warnings).toEqual([]);
  });

  it("rejects localhost or http:// origins when APP_ENV=production", () => {
    const localRes = validateProductionSeoEnv({
      APP_ENV: "production",
      SITE_INDEXING: "allow",
      NEXT_PUBLIC_APP_URL: "http://localhost:5000",
    });
    expect(localRes.ok).toBe(false);
    expect(localRes.errors.join(" ")).toMatch(/https:\/\//);
    expect(localRes.errors.join(" ")).toMatch(/localhost/);

    const missingRes = validateProductionSeoEnv({
      APP_ENV: "production",
      SITE_INDEXING: "allow",
    });
    expect(missingRes.ok).toBe(false);
  });

  it("rejects placeholder verification and analytics tokens", () => {
    const res = validateProductionSeoEnv({
      APP_ENV: "production",
      NEXT_PUBLIC_APP_URL: "https://collegeall.com",
      GOOGLE_SITE_VERIFICATION: "YOUR_VERIFICATION_CODE",
      NEXT_PUBLIC_GA_ID: "G-XXXXXX",
    });
    expect(res.ok).toBe(false);
    expect(res.errors).toHaveLength(2);
  });

  it("keeps indexing fail-closed unless BOTH APP_ENV=production and SITE_INDEXING=allow", () => {
    expect(resolveIndexingPolicy({}).allowIndexing).toBe(false);
    expect(resolveIndexingPolicy({ APP_ENV: "development", SITE_INDEXING: "allow" }).allowIndexing).toBe(false);
    expect(resolveIndexingPolicy({ APP_ENV: "staging", SITE_INDEXING: "allow" }).allowIndexing).toBe(false);
    expect(resolveIndexingPolicy({ APP_ENV: "production", SITE_INDEXING: "deny" }).allowIndexing).toBe(false);
    expect(resolveIndexingPolicy({ APP_ENV: "production", SITE_INDEXING: "allow" }).allowIndexing).toBe(true);
  });

  it("generates production robots.txt allowing public pages and blocking private paths", () => {
    vi.stubEnv("APP_ENV", "production");
    vi.stubEnv("SITE_INDEXING", "allow");
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "https://collegeall.com");

    const prodRobots = robots();
    expect(prodRobots.rules).toEqual({
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/", "/auth/", "/dashboard/", "/internal/", "/preview/"],
    });
    expect(prodRobots.sitemap).toBe("https://collegeall.com/sitemap-index.xml");
  });

  it("generates deny-all robots.txt in development/staging", () => {
    vi.stubEnv("APP_ENV", "development");
    vi.stubEnv("SITE_INDEXING", "deny");

    const devRobots = robots();
    expect(devRobots.rules).toEqual({ userAgent: "*", disallow: "/" });
    expect(devRobots.sitemap).toBeUndefined();
  });
});
