import { describe, expect, it } from "vitest";

import {
  EnvValidationError,
  parseApiEnv,
  parsePublicEnv,
  parseRuntimeEnv,
  parseServerEnv,
} from "./env.schema";

describe("parseRuntimeEnv", () => {
  it("applies safe defaults when zero variables are set", () => {
    expect(parseRuntimeEnv({})).toEqual({
      APP_ENV: "development",
      SITE_INDEXING: "deny",
    });
  });

  it("rejects unknown APP_ENV without leaking values", () => {
    expect(() => parseRuntimeEnv({ APP_ENV: "prod-secret" })).toThrowError(EnvValidationError);
    try {
      parseRuntimeEnv({ APP_ENV: "prod-secret" });
    } catch (error) {
      expect(String((error as Error).message)).not.toContain("prod-secret");
    }
  });
});

describe("parseApiEnv", () => {
  it("requires API_BASE_URL and trims trailing slashes", () => {
    expect(parseApiEnv({ API_BASE_URL: "https://api.example.test/" })).toEqual({
      API_BASE_URL: "https://api.example.test",
      API_TIMEOUT_MS: 10000,
    });
    expect(() => parseApiEnv({})).toThrowError(/API_BASE_URL is required/);
  });

  it("treats empty strings as missing", () => {
    expect(() => parseApiEnv({ API_BASE_URL: "   " })).toThrowError(/API_BASE_URL is required/);
  });
});

describe("parseServerEnv", () => {
  it("allows starting with zero variables configured", () => {
    expect(parseServerEnv({})).toEqual({
      API_TIMEOUT_MS: 10000,
      APP_ENV: "development",
      SITE_INDEXING: "deny",
    });
  });

  it("accepts optional API_BASE_URL and applies defaults", () => {
    const env = parseServerEnv({ API_BASE_URL: "https://api.example.test/" });
    expect(env).toEqual({
      API_BASE_URL: "https://api.example.test",
      API_TIMEOUT_MS: 10000,
      APP_ENV: "development",
      SITE_INDEXING: "deny",
    });
  });

  it("rejects non-http URLs, unknown APP_ENV and out-of-range timeouts", () => {
    try {
      parseServerEnv({
        API_BASE_URL: "ftp://api.example.test",
        APP_ENV: "prod",
        API_TIMEOUT_MS: "5",
      });
      expect.unreachable();
    } catch (error) {
      const issues = (error as EnvValidationError).issues;
      expect(issues.some((i) => i.startsWith("API_BASE_URL"))).toBe(true);
      expect(issues.some((i) => i.startsWith("APP_ENV"))).toBe(true);
      expect(issues.some((i) => i.startsWith("API_TIMEOUT_MS"))).toBe(true);
    }
  });

  it("never includes variable values in the error message", () => {
    const secretLooking = "https://user:s3cr3t-token@api.example.test";
    try {
      parseServerEnv({ API_BASE_URL: secretLooking, APP_ENV: "s3cr3t-token" });
    } catch (error) {
      expect(String((error as Error).message)).not.toContain("s3cr3t-token");
    }
  });
});

describe("parsePublicEnv", () => {
  it("provides sensible defaults when omitted", () => {
    expect(parsePublicEnv({})).toEqual({
      NEXT_PUBLIC_SITE_NAME: "CollegeAll",
    });
  });

  it("accepts valid values and trims the trailing slash", () => {
    expect(
      parsePublicEnv({
        NEXT_PUBLIC_APP_URL: "https://staging.example.test/",
        NEXT_PUBLIC_SITE_NAME: "CollegeAll",
      }),
    ).toEqual({
      NEXT_PUBLIC_APP_URL: "https://staging.example.test",
      NEXT_PUBLIC_SITE_NAME: "CollegeAll",
    });
  });
});
