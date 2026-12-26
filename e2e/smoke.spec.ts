import { expect, test } from "@playwright/test";

/**
 * Smoke tests against a production build started with APP_ENV=staging
 * (see scripts/run-e2e.mjs). No backend calls are made.
 */

test("home page renders", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole("heading", { level: 1, name: /Top Universities in Tamil Nadu/ }),
  ).toBeVisible();
  await expect(page.locator("#universities-title")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Popular Courses in Tamil Nadu" })).toBeVisible();
  await expect(page).toHaveTitle("CollegeAll");
});

test("pages are not indexable: meta robots and X-Robots-Tag", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.headers()["x-robots-tag"]).toContain("noindex");
  const robotsMeta = await page.locator('meta[name="robots"]').getAttribute("content");
  expect(robotsMeta).toContain("noindex");
});

test("robots.txt disallows everything and lists no sitemap", async ({ request }) => {
  const response = await request.get("/robots.txt");
  expect(response.status()).toBe(200);
  const body = await response.text();
  expect(body).toMatch(/User-Agent: \*/i);
  expect(body).toMatch(/Disallow: \/\s*$/m);
  expect(body).not.toMatch(/Sitemap:/i);
  expect(response.headers()["x-robots-tag"]).toContain("noindex");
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
