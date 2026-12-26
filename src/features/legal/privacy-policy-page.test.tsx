// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/privacy-policy/",
}));

vi.mock("@/components/layout/copyright-year", () => ({
  CopyrightYear: () => <span>2026</span>,
}));

import { metadata } from "@/app/privacy-policy/page";
import { Footer } from "@/components/layout/footer";

import { PrivacyPolicyPage } from "./privacy-policy-page";

describe("Privacy Policy page and SEO metadata", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("renders title, last updated date, all 9 numbered sections, contact emails, and footer link", () => {
    render(<PrivacyPolicyPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Privacy Policy" })).toBeDefined();
    expect(screen.getByText("December 24, 2025")).toBeDefined();

    for (const heading of [
      "1. Information We Collect",
      "2. How We Use Your Information",
      "3. Cookies & Tracking",
      "4. How We Share Information",
      "5. Data Security & Storage",
      "6. Your Rights",
      "7. Third-Party Links",
      "8. Changes to This Policy",
      "9. Contact Us",
    ]) {
      expect(screen.getByRole("heading", { level: 2, name: heading })).toBeDefined();
    }

    expect(screen.getByRole("link", { name: "privacy@collegeall.com" }).getAttribute("href")).toBe(
      "mailto:privacy@collegeall.com",
    );
    expect(screen.getByRole("link", { name: "contact@collegeall.com" }).getAttribute("href")).toBe(
      "mailto:contact@collegeall.com",
    );

    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByRole("link", { name: "Privacy Policy" }).getAttribute("href")).toBe(
      "/privacy-policy/",
    );
    expect(
      within(footer).getByRole("link", { name: "Terms & Conditions" }).getAttribute("href"),
    ).toBe("/terms-condition/");
  });

  it("generates indexable Privacy Policy metadata in production with canonical URL", async () => {
    vi.stubEnv("APP_ENV", "production");
    vi.stubEnv("SITE_INDEXING", "allow");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://collegeall.com");

    vi.resetModules();
    const { metadata: prodMeta } = await import("@/app/privacy-policy/page");

    expect(prodMeta.title).toBe("Privacy Policy");
    expect(prodMeta.alternates?.canonical).toBe("https://collegeall.com/privacy-policy/");
    expect(prodMeta.robots).toEqual({ index: true, follow: true });
    expect(metadata.title).toBe("Privacy Policy");
  });

  it("renders Footer legal links with Privacy Policy pointing to /privacy-policy/", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Privacy Policy" }).getAttribute("href")).toBe(
      "/privacy-policy/",
    );
    expect(screen.getByRole("link", { name: "Terms & Conditions" }).getAttribute("href")).toBe(
      "/terms-condition/",
    );
  });
});
