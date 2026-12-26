// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import type { ImgHTMLAttributes } from "react";
import { describe, expect, it, vi } from "vitest";

import { getGroupedCourseBySlug } from "../data/grouped-courses-data";
import { CourseGroupView } from "./course-group-view";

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

describe("CourseGroupView (/courses/[courseSlug])", () => {
  it("renders Online MBA comparison cards with university images, fees, and detail links", () => {
    const onlineMba = getGroupedCourseBySlug("online-mba");
    expect(onlineMba).toBeDefined();

    render(<CourseGroupView course={onlineMba!} />);

    expect(screen.getByRole("heading", { level: 1, name: "Online MBA" })).toBeDefined();
    expect(screen.getByText(/3 universities/i)).toBeDefined();
    expect(screen.getByRole("link", { name: "Courses" }).getAttribute("href")).toBe("/courses/");
    expect(screen.getByRole("link", { name: "PG Courses" }).getAttribute("href")).toBe(
      "/courses/?level=pg",
    );

    const links = screen.getAllByRole("link", { name: /View Details/i });
    expect(links).toHaveLength(3);
    expect(links.map((l) => l.getAttribute("href"))).toEqual([
      "/universities/bharathidasan-university/mba-master-of-business-administration/",
      "/universities/hindustan-university/online-mba/",
      "/universities/amrita-university/online-mba/",
    ]);
    expect(screen.getByText(/₹1,78,000/)).toBeDefined();
    expect(screen.getByText(/₹1,32,000/)).toBeDefined();
    expect(screen.getByText("₹91,000")).toBeDefined();
  });

  it("groups both LIBA PGDM programmes under PGDM and hides unpublished fees", () => {
    const pgdm = getGroupedCourseBySlug("pgdm");
    expect(pgdm).toBeDefined();
    expect(pgdm?.programmes).toHaveLength(2);

    render(<CourseGroupView course={pgdm!} />);

    expect(screen.getByRole("heading", { level: 1, name: "PGDM" })).toBeDefined();
    expect(screen.getAllByRole("link", { name: /View Details/i })).toHaveLength(2);
    expect(screen.getByText("₹3,50,000")).toBeDefined();
    expect(screen.queryByText("Contact for Fee Details")).toBeNull();
  });

  it("renders Online DBA with all 6 universities, modes, durations, and omits missing country/image", () => {
    const dba = getGroupedCourseBySlug("online-dba");
    expect(dba).toBeDefined();

    render(<CourseGroupView course={dba!} />);

    expect(screen.getByRole("heading", { level: 1, name: "Online DBA" })).toBeDefined();
    expect(screen.getByText(/6 universities/i)).toBeDefined();
    expect(screen.getAllByRole("link", { name: /View Details/i })).toHaveLength(6);
    expect(screen.getAllByText("Online with Immersion")).toHaveLength(4);
    expect(screen.getAllByText("Online")).toHaveLength(2);
    expect(screen.getByText("27 Months")).toBeDefined();
    expect(screen.getAllByText("France")).toHaveLength(2);
  });
});
