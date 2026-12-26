import { defineConfig, devices } from "@playwright/test";

const baseURL = `http://localhost:${process.env.E2E_PORT ?? 3100}`;

/**
 * scripts/run-e2e.mjs owns the staging build and server lifecycle so Windows
 * can stop the complete Next process tree after the suite.
 */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  // One worker locally: production build + Chromium + axe is memory-heavy on dev laptops.
  workers: process.env.CI ? 2 : 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : [["list"]],
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
