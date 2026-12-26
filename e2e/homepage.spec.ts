import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Homepage interactive flows & accessibility", () => {
  test("hero search bar filters universities and courses", async ({ page }) => {
    await page.goto("/");

    const searchInput = page.getByRole("searchbox", { name: "Search universities or courses" });
    await searchInput.fill("LIBA");

    const results = page.getByRole("region", { name: "Search results" });
    await expect(results).toBeVisible();
    await expect(results.getByText("LIBA")).toBeVisible();

    await page.getByRole("button", { name: "Clear search" }).click();
    await expect(results).toBeHidden();

    await searchInput.fill("MBA");
    await expect(results).toBeVisible();
    await expect(results.getByText("MBA")).toBeVisible();
  });

  test("partner university directory modal opens and closes", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: /View All Universities/ }).click();
    const dialog = page.getByRole("dialog", { name: "Partner Universities" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Bharathidasan University")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("course detail modal opens with highlights", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Explore MBA" }).click();
    const dialog = page.getByRole("dialog", { name: "MBA" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Key Focus Areas")).toBeVisible();
    await expect(dialog.getByText("Finance & Analytics")).toBeVisible();
  });

  test("apply enquiry dialog validates and submits form inputs", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("banner").getByRole("button", { name: /Talk/ }).click();
    const dialog = page.getByRole("dialog", { name: "Apply for Admission Guidance" });
    await expect(dialog).toBeVisible();

    await dialog.getByRole("button", { name: /Submit Application/ }).click();
    await expect(dialog.getByText("Enter your full name.")).toBeVisible();

    await dialog.getByRole("textbox", { name: /Full Name/ }).fill("Priya Dharshini");
    await dialog.getByRole("textbox", { name: /Email/ }).fill("priya@example.com");
    await dialog.getByRole("textbox", { name: /Mobile Number/ }).fill("9876543210");

    await dialog.getByRole("combobox", { name: /Preferred Course/ }).click();
    await page.getByRole("option", { name: "MBA" }).click();

    await dialog.getByRole("button", { name: /Submit Application/ }).click();
    await expect(dialog.getByRole("heading", { name: "Enquiry Submitted" })).toBeVisible();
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
