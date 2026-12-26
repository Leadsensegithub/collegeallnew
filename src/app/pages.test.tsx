// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/font/google", () => ({
  Poppins: () => ({ variable: "--font-poppins", className: "poppins" }),
}));

import { generateMetadata } from "./layout";
import NotFound from "./not-found";
import robots from "./robots";

describe("App Router metadata and error boundaries", () => {
  it("defaults to CollegeAll site name and blocks indexing by default", () => {
    vi.stubEnv("APP_ENV", "");
    vi.stubEnv("SITE_INDEXING", "");

    const meta = generateMetadata();
    expect(meta.title).toEqual({ default: "CollegeAll", template: "%s | CollegeAll" });
    expect(meta.robots).toMatchObject({ index: false, follow: false });

    expect(robots()).toEqual({ rules: { userAgent: "*", disallow: "/" } });
  });

  it("allows indexing only when APP_ENV=production and SITE_INDEXING=allow", () => {
    vi.stubEnv("APP_ENV", "production");
    vi.stubEnv("SITE_INDEXING", "allow");

    const meta = generateMetadata();
    expect(meta.robots).toEqual({ index: true, follow: true });
    expect(robots()).toEqual({
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/auth/", "/dashboard/", "/internal/", "/preview/"],
      },
      sitemap: "/sitemap-index.xml",
    });
  });

  it("renders a helpful 404 page linking back home", () => {
    render(<NotFound />);
    expect(screen.getByRole("heading", { level: 1, name: "Page not found" })).toBeDefined();
    expect(screen.getByRole("link", { name: "Go to the homepage" }).getAttribute("href")).toBe("/");
  });
});
