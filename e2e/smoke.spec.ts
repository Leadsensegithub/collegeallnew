import { expect, test } from "@playwright/test";

const IS_PRODUCTION_INDEXABLE =
  process.env.SITE_INDEXING === "allow" ||
  (process.env.APP_ENV === "production" && process.env.SITE_INDEXING !== "deny");

/**
 * Smoke tests supporting both staging (APP_ENV=staging, SITE_INDEXING=deny via
 * scripts/run-e2e.mjs) and production standalone verification
 * (APP_ENV=production, SITE_INDEXING=allow).
 */

test("home page renders", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole("heading", { level: 1, name: /Find the right university\./i }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Which Programme Is Right for You?" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: /Real Stories\.\s*Real Success\./i }),
  ).toBeVisible();
  await expect(page).toHaveTitle(
    "CollegeAll | Compare Top Online & UG/PG Degree Colleges in India",
  );
});

test("indexing directives match target environment", async ({ page }) => {
  const response = await page.goto("/");
  const xRobots = response?.headers()["x-robots-tag"] ?? "";
  const robotsMeta = (await page.locator('meta[name="robots"]').getAttribute("content")) ?? "";

  if (IS_PRODUCTION_INDEXABLE) {
    expect(xRobots.toLowerCase()).not.toContain("noindex");
    expect(robotsMeta.toLowerCase()).not.toContain("noindex");

    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toBe("https://collegeall.com/");
    const html = await page.content();
    expect(html).not.toMatch(/localhost:(?:3000|5000)/i);
  } else {
    expect(xRobots).toContain("noindex");
    expect(robotsMeta).toContain("noindex");
  }
});

test("robots.txt matches target environment and protects private routes", async ({ request }) => {
  const response = await request.get("/robots.txt");
  expect(response.status()).toBe(200);
  const body = await response.text();
  expect(body).toMatch(/User-Agent: \*/i);

  if (IS_PRODUCTION_INDEXABLE) {
    expect(body).toMatch(/Allow: \/\s*$/m);
    expect(body).not.toMatch(/^Disallow: \/\s*$/m);
    expect(body).toMatch(/Disallow: \/api\//m);
    expect(body).toMatch(/Disallow: \/admin\//m);
    expect(body).toMatch(/Sitemap:\s*https:\/\/collegeall\.com\/sitemap-index\.xml/i);
    expect(response.headers()["x-robots-tag"] ?? "").not.toContain("noindex");
  } else {
    expect(body).toMatch(/Disallow: \/\s*$/m);
    expect(body).not.toMatch(/Sitemap:/i);
    expect(response.headers()["x-robots-tag"]).toContain("noindex");
  }
});

test("unknown URLs return 404 with the not-found page", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Go to the homepage" })).toHaveAttribute("href", "/");
});

test("security headers are present and the framework is not advertised", async ({ request }) => {
  const response = await request.get("/");
  const headers = response.headers();
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("URLs without a trailing slash redirect to the slash form", async ({ request }) => {
  const response = await request.get("/some-path", { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  expect(response.headers()["location"]).toBe("/some-path/");
});
