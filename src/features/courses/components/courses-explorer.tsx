"use client";

import { SlidersHorizontal } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  COUNSELLOR_COURSE_OPTIONS,
  COURSES_DIRECTORY,
  INITIAL_COURSE_FILTERS,
  TOTAL_UNIVERSITIES_COUNT,
  buildCoursesFilterUrl,
  filterAndSortCourses,
  getActiveCategoryKey,
  parseCourseFiltersFromSearchParams,
  type CourseArea,
  type CourseCategoryKey,
  type CourseDirectoryFilters,
  type CourseDirectoryItem,
  type CourseLevelFilterOption,
  type CourseSortOption,
  type CourseStudyMode,
} from "../data/courses-catalog-data";
import { CounsellingBanner } from "./counselling-banner";
import { CourseCategories } from "./course-categories";
import { CourseFilters } from "./course-filters";
import { CourseGrid } from "./course-grid";
import { CourseSort } from "./course-sort";
import { CoursesHero } from "./courses-hero";
import { CoursesMobile } from "./courses-mobile";
import "./courses-mobile.css";

function toggleArrayItem<T>(list: readonly T[], value: T): readonly T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function scrollToCoursesCatalog() {
  const el = document.getElementById("courses-catalog");
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export interface CoursesExplorerProps {
  coursesCatalog?: readonly CourseDirectoryItem[] | undefined;
  totalUniversities?: number | undefined;
}

function CoursesSearchParamsSync({
  onSync,
}: {
  onSync: (key: string, parsed: CourseDirectoryFilters) => void;
}) {
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();

  useEffect(() => {
    onSync(searchKey, parseCourseFiltersFromSearchParams(searchParams));
  }, [searchKey, searchParams, onSync]);

  return null;
}

export function CoursesExplorer({
  coursesCatalog = COURSES_DIRECTORY,
  totalUniversities = TOTAL_UNIVERSITIES_COUNT,
}: CoursesExplorerProps = {}) {
  const router = useRouter();
  const pathname = usePathname() || "/courses/";

  const [urlState, setUrlState] = useState<{
    key: string;
    filters: CourseDirectoryFilters;
  }>({
    key: "",
    filters: INITIAL_COURSE_FILTERS,
  });

  // Keep synchronous local state keyed by URL query string so both browser URL navigation
  // (refresh, back/forward, navbar links) and interactive clicks/unit tests stay in sync.
  const [override, setOverride] = useState<{
    key: string;
    filters: Pick<CourseDirectoryFilters, "levels" | "areas" | "studyModes">;
  } | null>(null);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<CourseSortOption>("relevance");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const searchKey = urlState.key;
  const urlFilters = urlState.filters;

  const handleUrlSync = useCallback((key: string, parsed: CourseDirectoryFilters) => {
    setUrlState((prev) => (prev.key === key ? prev : { key, filters: parsed }));
    setQuery(parsed.query);
  }, []);

  const activeFacetFilters = useMemo(
    () =>
      override && override.key === searchKey
        ? override.filters
        : {
            levels: urlFilters.levels,
            areas: urlFilters.areas,
            studyModes: urlFilters.studyModes,
          },
    [override, searchKey, urlFilters.areas, urlFilters.levels, urlFilters.studyModes],
  );

  const filters: CourseDirectoryFilters = useMemo(
    () => ({
      query,
      levels: activeFacetFilters.levels,
      areas: activeFacetFilters.areas,
      studyModes: activeFacetFilters.studyModes,
    }),
    [query, activeFacetFilters],
  );

  const activeCategory = useMemo(() => getActiveCategoryKey(filters), [filters]);

  const filteredCourses = useMemo(
    () => filterAndSortCourses(coursesCatalog, filters, sortBy),
    [coursesCatalog, filters, sortBy],
  );

  const activeFilterCount =
    filters.levels.length + filters.areas.length + filters.studyModes.length;
  const hasAnyActiveFilter = filters.query.trim().length > 0 || activeFilterCount > 0;

  function applyFacetFilters(
    next: Pick<CourseDirectoryFilters, "levels" | "areas" | "studyModes">,
  ) {
    setOverride({ key: searchKey, filters: next });
    const nextUrl = buildCoursesFilterUrl(pathname, next);
    const currentUrl = searchKey ? `${pathname}?${searchKey}` : pathname;
    if (nextUrl !== currentUrl) {
      router.push(nextUrl, { scroll: false });
    }
  }

  function handleClearAll() {
    setQuery("");
    applyFacetFilters({
      levels: INITIAL_COURSE_FILTERS.levels,
      areas: INITIAL_COURSE_FILTERS.areas,
      studyModes: INITIAL_COURSE_FILTERS.studyModes,
    });
  }

  function handleSelectCategory(key: CourseCategoryKey) {
    if (key === "all") {
      applyFacetFilters({ levels: [], areas: [], studyModes: [] });
      return;
    }
    if (key === "ug") {
      applyFacetFilters({ levels: ["UG"], areas: [], studyModes: [] });
      return;
    }
    if (key === "pg") {
      applyFacetFilters({ levels: ["PG"], areas: [], studyModes: [] });
      return;
    }
    if (key === "doctorate") {
      applyFacetFilters({ levels: ["Doctorate"], areas: [], studyModes: [] });
      return;
    }
    if (key === "online") {
      applyFacetFilters({ levels: ["Online"], areas: [], studyModes: [] });
      return;
    }
    applyFacetFilters({ levels: [], areas: [key], studyModes: [] });
  }

  function handleToggleLevel(level: CourseLevelFilterOption) {
    applyFacetFilters({
      levels: toggleArrayItem(activeFacetFilters.levels, level),
      areas: activeFacetFilters.areas,
      studyModes: activeFacetFilters.studyModes,
    });
  }

  function handleToggleArea(area: CourseArea) {
    applyFacetFilters({
      levels: activeFacetFilters.levels,
      areas: toggleArrayItem(activeFacetFilters.areas, area),
      studyModes: activeFacetFilters.studyModes,
    });
  }

  function handleToggleStudyMode(mode: CourseStudyMode) {
    applyFacetFilters({
      levels: activeFacetFilters.levels,
      areas: activeFacetFilters.areas,
      studyModes: toggleArrayItem(activeFacetFilters.studyModes, mode),
    });
  }

  return (
    <>
      <Suspense fallback={null}>
        <CoursesSearchParamsSync onSync={handleUrlSync} />
      </Suspense>
      <div className="m-crs-desktop-only">
        <CoursesHero
          query={filters.query}
          totalPrograms={coursesCatalog.length}
          totalUniversities={totalUniversities}
          onQueryChange={setQuery}
          onSubmitSearch={scrollToCoursesCatalog}
        />

        <CourseCategories activeCategory={activeCategory} onSelectCategory={handleSelectCategory} />

        <section
          id="courses-catalog"
          aria-label="Course listing and filters"
          className="container-site scroll-mt-20 py-7 sm:py-9"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-7">
            {/* Desktop Sidebar Filters */}
            <aside
              aria-label="Course filters"
              className="hidden w-64 shrink-0 rounded-2xl border border-border bg-surface p-5 shadow-card lg:sticky lg:top-24 lg:block xl:w-68"
            >
              <CourseFilters
                idPrefix="desktop-filter"
                filters={filters}
                hasActiveFilters={hasAnyActiveFilter}
                onToggleLevel={handleToggleLevel}
                onToggleArea={handleToggleArea}
                onToggleStudyMode={handleToggleStudyMode}
                onClearAll={handleClearAll}
              />
            </aside>

            {/* Main Results Area */}
            <div className="min-w-0 flex-1">
              {/* Results Toolbar */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3 shadow-xs">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Mobile Accessible Filter Drawer */}
                  <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                    <SheetTrigger asChild>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-9 px-3.5 text-xs font-semibold lg:hidden"
                      >
                        <SlidersHorizontal aria-hidden="true" className="size-3.5" />
                        Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" closeLabel="Close filters drawer">
                      <div className="border-b border-border px-5 py-4">
                        <SheetTitle>Filter Courses</SheetTitle>
                        <SheetDescription>
                          Narrow down programmes by level, area, and study mode.
                        </SheetDescription>
                      </div>
                      <div className="flex-1 overflow-y-auto p-5">
                        <CourseFilters
                          idPrefix="mobile-filter"
                          filters={filters}
                          hasActiveFilters={hasAnyActiveFilter}
                          onToggleLevel={handleToggleLevel}
                          onToggleArea={handleToggleArea}
                          onToggleStudyMode={handleToggleStudyMode}
                          onClearAll={handleClearAll}
                        />
                      </div>
                    </SheetContent>
                  </Sheet>

                  <p aria-live="polite" className="text-xs font-medium text-ink-muted sm:text-sm">
                    Showing <strong className="text-ink-strong">{filteredCourses.length}</strong>{" "}
                    {filteredCourses.length === 1 ? "course" : "courses"}
                  </p>
                </div>

                <CourseSort value={sortBy} onChange={setSortBy} />
              </div>

              <CourseGrid courses={filteredCourses} onClearFilters={handleClearAll} />
            </div>
          </div>
        </section>
      </div>

      <CoursesMobile
        query={filters.query}
        totalPrograms={coursesCatalog.length}
        totalUniversities={totalUniversities}
        filteredCourses={filteredCourses}
        activeCategory={activeCategory}
        onQueryChange={setQuery}
        onSubmitSearch={scrollToCoursesCatalog}
        onSelectCategory={handleSelectCategory}
        onClearFilters={handleClearAll}
      />

      <CounsellingBanner courseOptions={COUNSELLOR_COURSE_OPTIONS} />
    </>
  );
}
