import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

async function dismissScholarshipModalIfOpen(page: Page) {
  const overlay = page.locator('.cb-sch116-overlay[data-state="open"]');
  try {
    await overlay.waitFor({ state: "visible", timeout: 4000 });
    await page.keyboard.press("Escape");
    await overlay.waitFor({ state: "hidden", timeout: 3000 });
  } catch {
    // Modal did not auto-open during this load.
  }
}

test.describe("Homepage interactive flows & accessibility", () => {
  test("universities page search filters partner universities", async ({ page }) => {
    await page.goto("/universities/");

    const searchInput = page.getByRole("searchbox", { name: "Search by university name" });
    await searchInput.fill("LIBA");

    const grid = page.locator("#university-discovery-grid");
    await expect(grid.getByText("Loyola Institute of Business Administration (LIBA)")).toBeVisible();
    await expect(grid.getByRole("link", { name: /View University Details/ })).toHaveCount(1);

    await grid.getByRole("button", { name: /Clear All Filters/ }).click();
    await expect(grid.getByRole("link", { name: /View University Details/ })).toHaveCount(10);
    await expect(grid.getByText(/Showing\s+10\s+Universities/i)).toBeVisible();
  });

  test("programme finder navigates to valid course and university pages", async ({ page }) => {
    await page.goto("/");
    await dismissScholarshipModalIfOpen(page);

    const finder = page.locator("#programme-finder");
    await expect(
      finder.getByRole("heading", { level: 2, name: "Which Programme Is Right for You?" }),
    ).toBeVisible();
    for (const group of ["Finance", "Technology", "Management"]) {
      await expect(finder.getByRole("heading", { level: 3, name: group })).toBeVisible();
    }

    await finder.locator('a[href="/courses/online-mba/"]').first().click();
    await expect(page).toHaveURL(/\/courses\/online-mba\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("popular courses section switches level tabs and links to valid courses", async ({ page }) => {
    await page.goto("/");
    await dismissScholarshipModalIfOpen(page);

    const courses = page.locator("#top-courses");
    await expect(courses).toBeVisible();
    const ugBtn = courses.getByRole("button", { name: /UG Courses/i });
    await ugBtn.click();
    await expect(ugBtn).toHaveAttribute("aria-pressed", "true");
    await expect(courses.locator('a[href="/courses/online-bba/"]').first()).toBeVisible();
  });

  test("apply enquiry dialog validates and submits form inputs", async ({ page }) => {
    await page.route("**/counsellor-enquiry", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: true, data: { leadId: "TEST-LEAD-001" } }),
      });
    });

    await page.goto("/");

    await page.getByRole("banner").getByRole("button", { name: /Talk to a Counsellor/i }).click();
    const dialog = page.getByRole("dialog", { name: /Talk to a counsellor/i });
    await expect(dialog).toBeVisible();

    await dialog.getByRole("button", { name: /Request a call back/i }).click();
    await expect(dialog.getByText(/full name/i).first()).toBeVisible();
    await expect(dialog.locator('[role="alert"]').first()).toBeVisible();

    await dialog.getByPlaceholder("Enter your full name").fill("Priya Dharshini");
    await dialog.getByPlaceholder("you@example.com").fill("priya@example.com");
    await dialog.getByPlaceholder("10-digit mobile number").fill("9876543210");

    await dialog.getByRole("button", { name: /Request a call back/i }).click();
    await expect(dialog.getByRole("heading", { name: "Enquiry Submitted" })).toBeVisible();
  });

  test("footer mobile accordion toggles independently with mouse and keyboard", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const footer = page.locator("#footer");
    const onlineMbaToggle = footer.getByRole("button", { name: "Online MBA" });
    const universitiesToggle = footer.getByRole("button", { name: "Universities" });

    await expect(onlineMbaToggle).toHaveAttribute("aria-expanded", "true");
    await expect(universitiesToggle).toHaveAttribute("aria-expanded", "false");

    await universitiesToggle.click();
    await expect(universitiesToggle).toHaveAttribute("aria-expanded", "true");
    await expect(onlineMbaToggle).toHaveAttribute("aria-expanded", "true");

    await onlineMbaToggle.focus();
    await page.keyboard.press("Enter");
    await expect(onlineMbaToggle).toHaveAttribute("aria-expanded", "false");
    const panelId = await onlineMbaToggle.getAttribute("aria-controls");
    expect(panelId).toBeTruthy();
    await expect(page.locator(`#${panelId}`)).toHaveAttribute("data-open", "false");
    await expect(page.locator(`#${panelId}`)).toHaveCSS("visibility", "hidden");

    await page.keyboard.press("Space");
    await expect(onlineMbaToggle).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(`#${panelId}`)).toHaveCSS("visibility", "visible");
  });

  for (const viewport of [
    { name: "desktop", width: 1440, height: 900 },
    { name: "tablet", width: 768, height: 1024 },
    { name: "mobile", width: 390, height: 844 },
  ]) {
    test(`no horizontal overflow at ${viewport.name} (${viewport.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto("/");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow).toBe(false);
    });
  }

  test("meets automated WCAG 2.2 AA accessibility checks", async ({ page }) => {
    await page.goto("/");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
