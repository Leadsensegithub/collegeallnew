import { getPublicEnv } from "./public-env";

export const APP_CONFIG = {
  locale: "en-IN",
  themeColor: "#0755d9",
  defaultApiTimeoutMs: 10_000,
  brand: {
    defaultName: "CollegeAll",
    tagline: "Top Universities in Tamil Nadu",
  },
  scholarship: {
    /** Configured scholarship application deadline; override via NEXT_PUBLIC_SCHOLARSHIP_DEADLINE. */
    defaultDeadlineIso: "2026-12-31T23:59:59+05:30",
  },
} as const;

export interface RuntimeCapabilities {
  readonly siteName: string;
  readonly hasConfiguredAppUrl: boolean;
  readonly hasBackendApi: boolean;
}

/**
 * Reads runtime capability flags safely without requiring optional backend env vars.
 * Safe on both server and Node test environments.
 */
export function getRuntimeCapabilities(): RuntimeCapabilities {
  const publicEnv = getPublicEnv();
  const rawApiBaseUrl = typeof process !== "undefined" ? process.env.API_BASE_URL?.trim() : "";

  return {
    siteName: publicEnv.NEXT_PUBLIC_SITE_NAME,
    hasConfiguredAppUrl: Boolean(publicEnv.NEXT_PUBLIC_APP_URL),
    hasBackendApi: Boolean(rawApiBaseUrl),
  };
}
