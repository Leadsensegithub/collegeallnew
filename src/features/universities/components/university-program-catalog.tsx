"use client";

import { GraduationCap, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

import type { ProgramRecord, SpecializationRecord } from "../types";
import { CourseCatalogCard } from "./course-catalog-card";
import {
  buildProgramFilterChips,
  filterAndSortUniversityPrograms,
  groupSpecializationsByProgram,
  type ProgramFilterKey,
} from "./university-program-filters";

interface UniversityProgramCatalogProps {
  universitySlug: string;
  universityName: string;
  campusImage?: string | undefined;
  universityLogo?: string | undefined;
  programs: readonly ProgramRecord[];
  specializations: readonly SpecializationRecord[];
  programNames: readonly string[];
}

/** Interactive desktop filter, search, and sort controls for a university's program grid. */
export function UniversityProgramCatalog({
  universitySlug,
  universityName,
  campusImage,
  universityLogo,
  programs,
  specializations,
  programNames,
}: UniversityProgramCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<ProgramFilterKey>("ALL");
  const [courseSearch, setCourseSearch] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "fee-asc" | "fee-desc">("default");

  const filterChips = useMemo(() => buildProgramFilterChips(programs), [programs]);
  const specsByProgramId = useMemo(
    () => groupSpecializationsByProgram(specializations),
    [specializations],
  );
  const filteredPrograms = useMemo(
    () =>
      filterAndSortUniversityPrograms({
        programs,
        filterChips,
        activeFilter,
        courseSearch,
        sortBy,
        specsByProgramId,
      }),
    [programs, filterChips, activeFilter, courseSearch, sortBy, specsByProgramId],
  );

  return (
    <section id="courses" aria-labelledby="courses-heading">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-border bg-surface p-1.5 shadow-card">
          {filterChips.map((chip) => {
            const isActive = activeFilter === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => setActiveFilter(chip.key)}
                className={
                  isActive
                    ? "rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-button transition-colors sm:text-sm"
                    : "rounded-full px-4 py-2 text-xs font-medium text-ink-strong transition-colors hover:bg-surface-sky hover:text-primary sm:text-sm"
                }
              >
                {chip.label} ({chip.count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink-subtle"
            />
            <label htmlFor="university-course-filter" className="sr-only">
              Search courses or specialisations
            </label>
            <input
              id="university-course-filter"
              type="search"
              value={courseSearch}
              onChange={(e) => setCourseSearch(e.target.value)}
              placeholder="Search courses..."
              className="h-10 w-52 rounded-full border border-border bg-surface pr-4 pl-9 text-xs text-ink-strong shadow-card outline-none placeholder:text-ink-subtle focus:border-primary sm:w-56 sm:text-sm"
            />
          </div>

          <label htmlFor="course-sort-select" className="sr-only">
            Sort courses
          </label>
          <select
            id="course-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "default" | "fee-asc" | "fee-desc")}
            className="h-10 rounded-full border border-border bg-surface px-4 text-xs font-medium text-ink-strong shadow-card outline-none focus:border-primary sm:text-sm"
          >
            <option value="default">Sort by: Popular</option>
            <option value="fee-asc">Fee: Low to High</option>
            <option value="fee-desc">Fee: High to Low</option>
          </select>
        </div>
      </div>

      <h2 id="courses-heading" className="sr-only">
        Programmes &amp; Fee Catalog ({filteredPrograms.length})
      </h2>

      {filteredPrograms.length === 0 ? (
        <div className="mt-[22px]">
          <EmptyState
            icon={GraduationCap}
            title="No matching courses found"
            description="Clear your course search or switch programme filter tabs."
            action={
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => {
                  setActiveFilter("ALL");
                  setCourseSearch("");
                }}
              >
                Show All Courses
              </Button>
            }
          />
        </div>
      ) : (
        <div className="mt-[22px] grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPrograms.map((program) => (
            <CourseCatalogCard
              key={program.id}
              universitySlug={universitySlug}
              universityName={universityName}
              campusImage={campusImage}
              universityLogo={universityLogo}
              program={program}
              specializations={specsByProgramId.get(program.id) ?? []}
              programOptions={programNames}
            />
          ))}
        </div>
      )}
    </section>
  );
}
