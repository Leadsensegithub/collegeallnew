// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/terms-condition/",
}));

vi.mock("@/components/layout/copyright-year", () => ({
  CopyrightYear: () => <span>2026</span>,
}));

import { Footer } from "@/components/layout/footer";

import { TermsConditionsPage } from "./terms-conditions-page";

describe("Terms & Conditions page and SEO metadata", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("renders title, introduction, all 12 numbered sections, ownership details, Privacy Policy internal link, and footer links", () => {
    render(<TermsConditionsPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Terms & Conditions" })).toBeDefined();
    expect(
      screen.getByText("Please read these Terms and Conditions carefully before using CollegeAll."),
    ).toBeDefined();

    for (const heading of [
      "1. Introduction",
      "2. Website Ownership and Operation",
      "3. Use of Service",
      "4. User Conduct",
      "5. Content Ownership",
      "6. Privacy Policy",
      "7. Account Responsibility",
      "8. Third-Party Links",
      "9. Termination",
      "10. Disclaimer of Warranties",
      "11. Limitation of Liability",
      "12. Changes",
    ]) {
      expect(screen.getByRole("heading", { level: 2, name: heading })).toBeDefined();
    }

    expect(screen.getByText(/LeadSense Media India Pvt\. Ltd\./)).toBeDefined();

    const privacySection = document.getElementById("privacy-policy") as HTMLElement;
    expect(privacySection).not.toBeNull();
    const inlinePrivacyLink = within(privacySection).getByRole("link", { name: "Privacy Policy" });
    expect(inlinePrivacyLink.getAttribute("href")).toBe("/privacy-policy/");
    expect(document.querySelector('a[href="#privacy"]')).toBeNull();

    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByRole("link", { name: "Privacy Policy" }).getAttribute("href")).toBe(
      "/privacy-policy/",
    );
    expect(
      within(footer).getByRole("link", { name: "Terms & Conditions" }).getAttribute("href"),
    ).toBe("/terms-condition/");
  });

  it("generates indexable Terms & Conditions metadata in production with canonical URL", async () => {
    vi.stubEnv("APP_ENV", "production");
    vi.stubEnv("SITE_INDEXING", "allow");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://collegeall.com");

    vi.resetModules();
    const { metadata: prodMeta } = await import("@/app/terms-condition/page");

    expect(prodMeta.title).toBe("Terms & Conditions");
    expect(prodMeta.description).toBe(
      "Read CollegeAll's Terms and Conditions covering website ownership, platform usage, intellectual property, user responsibilities and service limitations.",
    );
    expect(prodMeta.alternates?.canonical).toBe("https://collegeall.com/terms-condition/");
    expect(prodMeta.robots).toEqual({ index: true, follow: true });
  });

  it("renders Footer legal links for both Privacy Policy and Terms & Conditions", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Privacy Policy" }).getAttribute("href")).toBe(
      "/privacy-policy/",
    );
    expect(screen.getByRole("link", { name: "Terms & Conditions" }).getAttribute("href")).toBe(
      "/terms-condition/",
    );
  });
});
