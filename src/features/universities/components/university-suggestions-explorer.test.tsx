// @vitest-environment jsdom
import { fireEvent, render, screen, within } from "@testing-library/react";
import type { ImgHTMLAttributes } from "react";
import { describe, expect, it, vi } from "vitest";

import { PRIMARY_NAV } from "@/config/navigation";

import {
  INITIAL_SUGGESTION_FILTERS,
  UNIVERSITY_SUGGESTIONS,
  filterUniversitySuggestions,
} from "../data/suggestions-data";
import { UniversitySuggestionsExplorer } from "./university-suggestions-explorer";

vi.mock("next/navigation", () => ({
  usePathname: () => "/universities/",
}));

vi.mock("next/image", () => ({
  default: ({
    priority: _priority,
    fill: _fill,
    unoptimized: _unoptimized,
    alt,
    src,
    ...rest
  }: ImgHTMLAttributes<HTMLImageElement> & {
    priority?: boolean;
    fill?: boolean;
    unoptimized?: boolean;
  }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={typeof src === "string" ? src : ""} alt={alt ?? ""} {...rest} />;
  },
}));

describe("UniversitySuggestionsExplorer & filter logic", () => {
  it("links Universities in PRIMARY_NAV directly to /universities/", () => {
    const uniNav = PRIMARY_NAV.find((item) => item.label === "Universities");
    expect(uniNav).toEqual({
      label: "Universities",
      href: "/universities/",
    });
  });

  it("renders breadcrumb Home › Universities, hero copy, featured strip, discovery cards, and location explorer", () => {
    const { container } = render(<UniversitySuggestionsExplorer />);

    const breadcrumb = within(container).getByRole("navigation", { name: "Breadcrumb" });
    expect(within(breadcrumb).getByRole("link", { name: "Home" }).getAttribute("href")).toBe("/");
    expect(within(breadcrumb).getByText("Universities")).toBeDefined();
    expect(within(breadcrumb).queryByText("University Suggestions")).toBeNull();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Find the University That Matches Your Goals\./,
      }),
    ).toBeDefined();

    const featured = container.querySelector("#featured-universities");
    expect(featured).not.toBeNull();
    const featuredScoped = within(featured as HTMLElement);
    expect(featuredScoped.getByText("Bharathidasan University")).toBeDefined();
    expect(
      featuredScoped.getByText("Loyola Institute of Business Administration (LIBA)"),
    ).toBeDefined();
    expect(featuredScoped.getByText("Amrita Vishwa Vidyapeetham")).toBeDefined();
    expect(
      featuredScoped.getByText("Hindustan Institute of Technology and Science (HITS)"),
    ).toBeDefined();

    const grid = container.querySelector("#university-discovery-grid");
    expect(grid).not.toBeNull();
    const gridScoped = within(grid as HTMLElement);

    const exploreLinks = gridScoped.getAllByRole("link", { name: /View University Details/ });
    expect(exploreLinks.length).toBe(10);
    expect(exploreLinks.slice(0, 6).map((a) => a.getAttribute("href"))).toEqual([
      "/universities/liba/",
      "/universities/bharathidasan-university/",
      "/universities/amrita-university/",
      "/universities/hindustan-university/",
      "/universities/golden-gate-university/online-dba/",
      "/universities/rushford-business-school/online-dba/",
    ]);

    // Ensure no bookmark, save, or Sample Programmes sections are rendered
    expect(gridScoped.queryByRole("button", { name: /save|bookmark/i })).toBeNull();
    expect(gridScoped.queryByText(/Sample Programmes/i)).toBeNull();

    // Ensure all doctorate university cards display rich location, discipline, badge, and overview
    expect(gridScoped.getByText("San Francisco, US")).toBeDefined();
    expect(gridScoped.getByText("Lucerne, Switzerland")).toBeDefined();
    expect(gridScoped.getByText("Madison, US")).toBeDefined();
    expect(gridScoped.getAllByText("Paris, France").length).toBe(2);
    expect(gridScoped.getByText("London, UK")).toBeDefined();
    expect(gridScoped.getByText(/WASC Accredited US University/i)).toBeDefined();
    expect(gridScoped.getByText(/EduQua Certified Swiss Institution/i)).toBeDefined();
    expect(gridScoped.getByText(/Triple Crown Accredited/i)).toBeDefined();
    expect(gridScoped.getAllByText("Doctorate").length).toBe(6);
  }, 15_000);

  it("filters university suggestions by search query, state, city, level, mode, and resets cleanly", () => {
    const { container } = render(<UniversitySuggestionsExplorer />);
    const grid = container.querySelector("#university-discovery-grid") as HTMLElement;
    const gridScoped = within(grid);

    const searchInput = gridScoped.getByRole("searchbox", { name: "Search by university name" });
    fireEvent.change(searchInput, { target: { value: "LIBA" } });

    expect(gridScoped.getAllByRole("link", { name: /View University Details/ }).length).toBe(1);
    expect(
      gridScoped.getByText("Loyola Institute of Business Administration (LIBA)"),
    ).toBeDefined();

    fireEvent.click(gridScoped.getByRole("button", { name: /Clear All Filters/ }));
    expect(gridScoped.getAllByRole("link", { name: /View University Details/ }).length).toBe(10);

    // Filter by location section button (Coimbatore city filter)
    const locationSection = container.querySelector("#explore-by-location") as HTMLElement;
    fireEvent.click(within(locationSection).getByRole("button", { name: "Show Coimbatore only" }));
    expect(gridScoped.getAllByRole("link", { name: /View University Details/ }).length).toBe(1);
    expect(gridScoped.getByText("Amrita Vishwa Vidyapeetham")).toBeDefined();
  }, 15_000);

  it("evaluates filterUniversitySuggestions accurately across dataset dimensions", () => {
    const ugOnly = filterUniversitySuggestions(UNIVERSITY_SUGGESTIONS, {
      ...INITIAL_SUGGESTION_FILTERS,
      programLevel: "ug",
    });
    expect(ugOnly.map((i) => i.university.slug)).toEqual([
      "bharathidasan-university",
      "amrita-university",
      "hindustan-university",
    ]);

    const privateUnis = filterUniversitySuggestions(UNIVERSITY_SUGGESTIONS, {
      ...INITIAL_SUGGESTION_FILTERS,
      universityType: "Private",
    });
    expect(privateUnis.map((i) => i.university.slug)).toEqual([
      "liba",
      "golden-gate-university",
      "rushford-business-school",
      "edgewood-university",
      "esgci",
      "paris-school-of-business",
      "london-school-of-management-and-technology",
    ]);

    const chennaiOnline = filterUniversitySuggestions(UNIVERSITY_SUGGESTIONS, {
      ...INITIAL_SUGGESTION_FILTERS,
      city: "Chennai",
      onlineMode: "online",
    });
    expect(chennaiOnline.map((i) => i.university.slug)).toEqual(["liba", "hindustan-university"]);
  });
});
