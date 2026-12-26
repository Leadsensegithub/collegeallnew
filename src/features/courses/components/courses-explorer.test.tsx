// @vitest-environment jsdom
import { fireEvent, render, screen, within } from "@testing-library/react";
import type { ImgHTMLAttributes } from "react";
import { describe, expect, it, vi } from "vitest";

import {
  COURSES_DIRECTORY,
  COURSE_CATEGORY_TABS,
  INITIAL_COURSE_FILTERS,
  buildCoursesFilterUrl,
  filterAndSortCourses,
  parseCourseFiltersFromSearchParams,
} from "../data/courses-catalog-data";
import { CoursesExplorer } from "./courses-explorer";

let mockSearchParams = new URLSearchParams();
const mockPush = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => "/courses/",
  useSearchParams: () => mockSearchParams,
  useRouter: () => ({
    push: mockPush,
    replace: mockPush,
  }),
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

describe("CoursesExplorer & filter/sort logic", () => {
  it("renders hero, category pills, course cards with View Details links, and counselling banner", () => {
    mockSearchParams = new URLSearchParams();
    const { container } = render(<CoursesExplorer />);
    const desktop = container.querySelector(".m-crs-desktop-only") as HTMLElement;
    const desktopScoped = within(desktop);

    expect(
      desktopScoped.getByRole("heading", { level: 1, name: /Explore All\s*Courses/ }),
    ).toBeDefined();

    // Verify all categories render including Doctorate
    const categoryNav = desktopScoped.getByRole("group", { name: "Browse by course category" });
    for (const tab of COURSE_CATEGORY_TABS) {
      expect(within(categoryNav).getByRole("button", { name: tab.label })).toBeDefined();
    }

    const mobile = container.querySelector(".m-crs-mobile-only") as HTMLElement;
    expect(within(mobile).getByRole("button", { name: /Doctorate/i })).toBeDefined();

    // Verify initial total matches COURSES_DIRECTORY and every card exposes one valid route link
    const catalogSection = container.querySelector("#courses-catalog") as HTMLElement;
    const links = within(catalogSection).getAllByRole("link", { name: /View Details/ });
    expect(links.length).toBe(COURSES_DIRECTORY.length);
    for (const link of links) {
      expect(link.getAttribute("href")).toMatch(/^\/universities\/[^/]+\/[^/]+\/$/);
    }
    expect(
      links.some(
        (l) => l.getAttribute("href") === "/universities/hindustan-university/online-mba/",
      ),
    ).toBe(true);
    expect(
      links.some(
        (l) => l.getAttribute("href") === "/universities/hindustan-university/online-mca/",
      ),
    ).toBe(true);
    expect(
      links.some((l) => l.getAttribute("href") === "/universities/amrita-university/online-mba/"),
    ).toBe(true);
    expect(links.some((l) => l.getAttribute("href") === "/universities/liba/online-pgdm/")).toBe(
      true,
    );
    expect(
      links.some(
        (l) =>
          l.getAttribute("href") ===
          "/universities/bharathidasan-university/bba-bachelor-of-business-administration/",
      ),
    ).toBe(true);

    // Counselling banner
    expect(screen.getByText("Not sure which course to choose?")).toBeDefined();
    expect(screen.getByText("Get free guidance from our expert counsellors.")).toBeDefined();
    expect(screen.getByRole("button", { name: /Talk to a Counsellor/ })).toBeDefined();
  }, 15_000);

  it("filters live via category tabs, search input, sidebar checkboxes, and resets via Clear all filters", () => {
    mockSearchParams = new URLSearchParams();
    const { container } = render(<CoursesExplorer />);
    const desktop = container.querySelector(".m-crs-desktop-only") as HTMLElement;
    const desktopScoped = within(desktop);
    const catalogSection = container.querySelector("#courses-catalog") as HTMLElement;

    // Click Science category tab
    fireEvent.click(desktopScoped.getByRole("button", { name: "Science" }));
    expect(within(catalogSection).getAllByRole("link", { name: /View Details/ }).length).toBe(1);
    expect(within(catalogSection).getByText("Online M.Sc — Master of Science")).toBeDefined();

    // Reset via All Courses
    fireEvent.click(desktopScoped.getByRole("button", { name: "All Courses" }));
    expect(within(catalogSection).getAllByRole("link", { name: /View Details/ }).length).toBe(
      COURSES_DIRECTORY.length,
    );

    // Search for a non-existent course and clear
    const searchInput = desktopScoped.getByRole("searchbox", {
      name: "Search courses by name or keywords",
    });
    fireEvent.change(searchInput, { target: { value: "zzzz-no-such-course" } });
    expect(within(catalogSection).getByText("No matching courses found")).toBeDefined();

    const clearButtons = within(catalogSection).getAllByRole("button", {
      name: /Clear all filters/,
    });
    expect(clearButtons.length).toBeGreaterThanOrEqual(1);
    fireEvent.click(clearButtons[0]!);
    expect(within(catalogSection).getAllByRole("link", { name: /View Details/ }).length).toBe(
      COURSES_DIRECTORY.length,
    );
  }, 15_000);

  it("renders minimal collapsed filter groups with down-arrow toggles and filters when expanded", () => {
    mockSearchParams = new URLSearchParams();
    const { container } = render(<CoursesExplorer />);
    const sidebar = container.querySelector('aside[aria-label="Course filters"]') as HTMLElement;
    const catalogSection = container.querySelector("#courses-catalog") as HTMLElement;

    const courseLevelBtn = within(sidebar).getByRole("button", { name: /Course Level/i });
    const courseAreaBtn = within(sidebar).getByRole("button", { name: /Course Area/i });
    const studyModeBtn = within(sidebar).getByRole("button", { name: /Study Mode/i });

    expect(courseLevelBtn.getAttribute("aria-expanded")).toBe("false");
    expect(courseAreaBtn.getAttribute("aria-expanded")).toBe("false");
    expect(studyModeBtn.getAttribute("aria-expanded")).toBe("false");
    expect(within(sidebar).queryByLabelText("UG")).toBeNull();

    // Expand Course Level
    fireEvent.click(courseLevelBtn);
    expect(courseLevelBtn.getAttribute("aria-expanded")).toBe("true");

    const ugCheckbox = within(sidebar).getByRole("checkbox", { name: "UG" });
    expect(within(sidebar).getByRole("checkbox", { name: "Doctorate" })).toBeDefined();
    fireEvent.click(ugCheckbox);

    const ugCount = filterAndSortCourses(
      COURSES_DIRECTORY,
      { ...INITIAL_COURSE_FILTERS, levels: ["UG"] },
      "relevance",
    ).length;
    expect(within(catalogSection).getAllByRole("link", { name: /View Details/ }).length).toBe(
      ugCount,
    );

    // Uncheck UG, check Doctorate
    fireEvent.click(ugCheckbox);
    fireEvent.click(within(sidebar).getByRole("checkbox", { name: "Doctorate" }));
    expect(within(catalogSection).getAllByRole("link", { name: /View Details/ }).length).toBe(6);
    expect(within(catalogSection).getByText("Golden Gate University · US")).toBeDefined();

    // Reset filter and collapse Course Level again
    fireEvent.click(within(sidebar).getByRole("checkbox", { name: "Doctorate" }));
    fireEvent.click(courseLevelBtn);
    expect(courseLevelBtn.getAttribute("aria-expanded")).toBe("false");
    expect(within(sidebar).queryByRole("checkbox", { name: "UG" })).toBeNull();
  }, 15_000);

  it("applies mode=online query param on initial load and allows clearing back to all courses", () => {
    mockSearchParams = new URLSearchParams("mode=online");
    const onlineCount = filterAndSortCourses(
      COURSES_DIRECTORY,
      { ...INITIAL_COURSE_FILTERS, levels: ["Online"] },
      "relevance",
    ).length;

    const { container } = render(<CoursesExplorer />);
    const catalogSection = container.querySelector("#courses-catalog") as HTMLElement;

    expect(within(catalogSection).getAllByRole("link", { name: /View Details/ }).length).toBe(
      onlineCount,
    );
    expect(
      screen.getByRole("button", { name: "Online Programmes" }).getAttribute("aria-pressed"),
    ).toBe("true");

    const clearButtons = within(catalogSection).getAllByRole("button", {
      name: /Clear all filters/,
    });
    fireEvent.click(clearButtons[0]!);
    expect(mockPush).toHaveBeenCalledWith("/courses/", { scroll: false });
    expect(within(catalogSection).getAllByRole("link", { name: /View Details/ }).length).toBe(
      COURSES_DIRECTORY.length,
    );

    expect(parseCourseFiltersFromSearchParams(new URLSearchParams("mode=online")).levels).toEqual([
      "Online",
    ]);
    expect(
      buildCoursesFilterUrl("/courses/", { levels: ["Online"], areas: [], studyModes: [] }),
    ).toBe("/courses/?mode=online");

    mockSearchParams = new URLSearchParams();
  }, 15_000);

  it("applies multi-filter combinations and name sorting accurately", () => {
    const ugCommerce = filterAndSortCourses(
      COURSES_DIRECTORY,
      {
        ...INITIAL_COURSE_FILTERS,
        levels: ["UG"],
        areas: ["Commerce"],
      },
      "name-asc",
    );
    expect(ugCommerce.length).toBeGreaterThan(0);
    expect(ugCommerce.every((c) => c.level === "UG" && c.area === "Commerce")).toBe(true);

    const sortedAsc = filterAndSortCourses(COURSES_DIRECTORY, INITIAL_COURSE_FILTERS, "name-asc");
    const sortedDesc = filterAndSortCourses(COURSES_DIRECTORY, INITIAL_COURSE_FILTERS, "name-desc");
    expect(sortedAsc[0]!.shortName.localeCompare(sortedDesc[0]!.shortName)).toBeLessThan(0);

    // Every category has at least one matching course
    for (const tab of COURSE_CATEGORY_TABS) {
      const filters =
        tab.key === "all"
          ? INITIAL_COURSE_FILTERS
          : tab.key === "ug"
            ? { ...INITIAL_COURSE_FILTERS, levels: ["UG"] as const }
            : tab.key === "pg"
              ? { ...INITIAL_COURSE_FILTERS, levels: ["PG"] as const }
              : tab.key === "doctorate"
                ? { ...INITIAL_COURSE_FILTERS, levels: ["Doctorate"] as const }
                : tab.key === "online"
                  ? { ...INITIAL_COURSE_FILTERS, levels: ["Online"] as const }
                  : { ...INITIAL_COURSE_FILTERS, areas: [tab.key] as const };
      expect(filterAndSortCourses(COURSES_DIRECTORY, filters, "relevance").length).toBeGreaterThan(
        0,
      );
    }
  });

  it("maps every course to its university campus image and renders university logo and name", () => {
    const expectedCampusByUniversity: Record<string, string> = {
      "golden-gate-university": "/images/universities/golden-gate/campus.webp",
      "rushford-business-school": "/images/universities/rushford/campus.jpg",
      "edgewood-university": "/images/universities/edgewood/campus.webp",
      esgci: "/images/universities/esgci/campus.jpg",
      liba: "/images/universities/liba/campus.webp",
      "amrita-university": "/images/universities/amrita/campus.webp",
      "paris-school-of-business": "/images/universities/paris-school-of-business/campus.webp",
      "london-school-of-management-and-technology": "/images/universities/lsmt/campus.jpg",
      bharathidasan: "/images/universities/bharathidasan-university/campus.webp",
      "hindustan-university": "/images/universities/hindustan-university/campus.webp",
    };

    for (const course of COURSES_DIRECTORY) {
      const expectedCampus = expectedCampusByUniversity[course.universityId];
      expect(expectedCampus).toBeDefined();
      expect(course.thumbnail).toBe(expectedCampus);
      expect(course.universityLogo).toBeTruthy();
    }

    mockSearchParams = new URLSearchParams();
    const { container } = render(<CoursesExplorer />);
    const catalogSection = container.querySelector("#courses-catalog") as HTMLElement;
    const desktopScoped = within(catalogSection);

    expect(
      desktopScoped.getAllByAltText("Golden Gate University campus")[0]?.getAttribute("src"),
    ).toBe("/images/universities/golden-gate/campus.webp");
    expect(
      desktopScoped.getAllByAltText("Golden Gate University logo")[0]?.getAttribute("src"),
    ).toBeTruthy();
    expect(
      desktopScoped.getAllByAltText("Loyola Institute of Business Administration (LIBA) campus")[0]
        ?.getAttribute("src"),
    ).toBe("/images/universities/liba/campus.webp");
    expect(desktopScoped.queryByText("Online with Immersion")).toBeNull();

    const mobileProgrammes = container.querySelector(".m-crs-mobile-only #m-crs-all-programmes") as HTMLElement;
    const mobileScoped = within(mobileProgrammes);
    expect(mobileScoped.queryByText("Total programme fee")).toBeNull();
    expect(mobileScoped.queryByText(/Reg:/i)).toBeNull();
    expect(mobileScoped.queryByText(/₹/)).toBeNull();
    expect(mobileScoped.queryByText("Online with Immersion")).toBeNull();
    expect(mobileScoped.getAllByRole("link", { name: "View Details" }).length).toBe(
      COURSES_DIRECTORY.length,
    );

    const firstSortedCourse = filterAndSortCourses(
      COURSES_DIRECTORY,
      INITIAL_COURSE_FILTERS,
      "relevance",
    )[0]!;
    const mobileApplyButtons = mobileScoped.getAllByRole("button", { name: "Apply Now" });
    expect(mobileApplyButtons.length).toBe(COURSES_DIRECTORY.length);
    fireEvent.click(mobileApplyButtons[0]!);

    const applyDialog = screen.getByRole("dialog");
    expect(within(applyDialog).getByText(`Apply for ${firstSortedCourse.shortName}`)).toBeDefined();
    expect(within(applyDialog).getByText(firstSortedCourse.fullTitle)).toBeDefined();
    expect(within(applyDialog).getByText(firstSortedCourse.universityName)).toBeDefined();
    expect(within(applyDialog).getByLabelText(/Full Name/i)).toBeDefined();
    expect(within(applyDialog).getByLabelText(/Email Address/i)).toBeDefined();
    expect(within(applyDialog).getByLabelText(/Mobile Number/i)).toBeDefined();
    expect(within(applyDialog).getByText("+91")).toBeDefined();
  });
});
