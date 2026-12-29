// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  CampusGallerySkeleton,
  CourseCardSkeleton,
  FacultyCardSkeleton,
  PageSectionSkeleton,
  ProgrammeListSkeleton,
  SearchResultsSkeleton,
  UniversityCardSkeleton,
  UniversityHeroSkeleton,
  VideoPlayerSkeleton,
} from "./skeletons";

describe("Reusable Skeleton System", () => {
  const cases = [
    ["PageSectionSkeleton", <PageSectionSkeleton key="p" />],
    ["UniversityCardSkeleton", <UniversityCardSkeleton key="u" />],
    ["CourseCardSkeleton", <CourseCardSkeleton key="c" />],
    ["UniversityHeroSkeleton", <UniversityHeroSkeleton key="uh" />],
    ["FacultyCardSkeleton", <FacultyCardSkeleton key="f" />],
    ["CampusGallerySkeleton", <CampusGallerySkeleton key="cg" />],
    ["VideoPlayerSkeleton", <VideoPlayerSkeleton key="v" />],
    ["SearchResultsSkeleton", <SearchResultsSkeleton key="sr" />],
    ["ProgrammeListSkeleton", <ProgrammeListSkeleton key="pl" />],
  ] as const;

  it.each(cases)("%s renders an accessible status region with reduced-motion support", (_, el) => {
    const { container, unmount } = render(el);
    const statuses = screen.getAllByRole("status");
    expect(statuses).toHaveLength(1);
    expect(statuses[0]?.getAttribute("aria-busy")).toBe("true");
    const slots = container.querySelectorAll('[data-slot="skeleton"]');
    expect(slots.length).toBeGreaterThan(0);
    for (const slot of slots) {
      expect(slot.getAttribute("aria-hidden")).toBe("true");
      expect(slot.className).toContain("motion-reduce:animate-none");
    }
    unmount();
  });
});
