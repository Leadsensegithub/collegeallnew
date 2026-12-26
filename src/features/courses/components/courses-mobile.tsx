"use client";

import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Briefcase,
  ChevronRight,
  Clock,
  GraduationCap,
  Laptop,
  RotateCcw,
  Search,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ApplyEnquiryDialog } from "@/features/home/components/apply-enquiry-dialog";

import type { CourseCategoryKey, CourseDirectoryItem } from "../data/courses-catalog-data";

const POPULAR_SEARCH_TERMS = ["MBA", "MCA", "BBA", "Data Science"] as const;

const LEVEL_TILES: readonly {
  readonly key: CourseCategoryKey;
  readonly label: string;
  readonly sublabel: string;
  readonly variant: "ug" | "pg" | "doctorate" | "online";
}[] = [
  { key: "ug", label: "UG", sublabel: "Undergraduate", variant: "ug" },
  { key: "pg", label: "PG", sublabel: "Postgraduate", variant: "pg" },
  { key: "doctorate", label: "Doctorate", sublabel: "Doctoral", variant: "doctorate" },
  { key: "online", label: "Online", sublabel: "100% online", variant: "online" },
];

function scrollToMobileProgrammes() {
  const target = document.getElementById("m-crs-all-programmes");
  target?.scrollIntoView({ behavior: "smooth", block: "start" });
}

interface CoursesMobileProps {
  query: string;
  totalPrograms: number;
  totalUniversities: number;
  filteredCourses: readonly CourseDirectoryItem[];
  activeCategory: CourseCategoryKey;
  onQueryChange: (value: string) => void;
  onSubmitSearch: () => void;
  onSelectCategory: (key: CourseCategoryKey) => void;
  onClearFilters: () => void;
}

export function CoursesMobile({
  query,
  totalPrograms,
  totalUniversities,
  filteredCourses,
  activeCategory,
  onQueryChange,
  onSubmitSearch,
  onSelectCategory,
  onClearFilters,
}: CoursesMobileProps) {
  const hasActiveFilter = query.trim().length > 0 || activeCategory !== "all";

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmitSearch();
    scrollToMobileProgrammes();
  }

  function handlePopularChipClick(term: string) {
    onQueryChange(term);
    onSubmitSearch();
    scrollToMobileProgrammes();
  }

  function handleLevelTileClick(key: CourseCategoryKey) {
    onSelectCategory(activeCategory === key ? "all" : key);
    scrollToMobileProgrammes();
  }

  return (
    <div className="m-crs-mobile-only m-crs-page">
      {/* ------------------------------------------------------- Section A: Hero */}
      <section aria-labelledby="m-crs-hero-title" className="m-crs-hero">
        <div className="m-crs-hero-bg relative" aria-hidden="true">
          <Image
            src="/images/heroes/hero-courses.webp"
            alt=""
            fill
            loading="lazy"
            fetchPriority="high"
            sizes="(max-width: 1023px) 100vw, 1px"
            className="object-cover object-center"
          />
        </div>
        <div className="m-crs-hero-scrim" aria-hidden="true" />

        <div className="m-crs-hero-inner">
          <nav aria-label="Breadcrumb" className="m-crs-breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3" />
              </li>
              <li aria-current="page" className="m-crs-breadcrumb-current">
                Courses
              </li>
            </ol>
          </nav>

          <span className="m-crs-eyebrow-pill">UG · PG · Doctorate · Online Programmes</span>

          <h1 id="m-crs-hero-title" className="m-crs-hero-title">
            Explore All <span className="m-crs-hero-title-accent">Courses</span>
          </h1>
        </div>

        <div className="m-crs-hero-stats" aria-label="Catalogue highlights">
          <div className="m-crs-hero-stat">
            <span className="m-crs-hero-stat-val">{totalUniversities}</span>
            <span className="m-crs-hero-stat-label">Universities</span>
          </div>
          <div className="m-crs-hero-stat">
            <span className="m-crs-hero-stat-val">{totalPrograms}</span>
            <span className="m-crs-hero-stat-label">Programmes</span>
          </div>
          <div className="m-crs-hero-stat">
            <span className="m-crs-hero-stat-val is-yellow">Free</span>
            <span className="m-crs-hero-stat-label">Counselling</span>
          </div>
        </div>
      </section>

      {/* ----------------------------------------- Section B: Floating Search Bar */}
      <form
        role="search"
        aria-label="Search courses"
        onSubmit={handleSearchSubmit}
        className="m-crs-search-form"
      >
        <Search aria-hidden="true" className="m-crs-search-icon size-4.5" />
        <label htmlFor="m-crs-search-input" className="sr-only">
          Search courses
        </label>
        <input
          id="m-crs-search-input"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search MBA, MCA, BBA, Data Science..."
          className="m-crs-search-input"
        />
        <button type="submit" aria-label="Search" className="m-crs-search-submit">
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
      </form>

      {/* ------------------------------------------ Section C: Popular Searches */}
      <div className="m-crs-popular-strip" aria-label="Popular searches">
        <span className="m-crs-popular-label">Popular:</span>
        {POPULAR_SEARCH_TERMS.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => handlePopularChipClick(term)}
            className="m-crs-popular-btn"
          >
            <span className="m-crs-popular-pill">{term}</span>
          </button>
        ))}
      </div>

      {/* ------------------------------------- Section D & E: Browse & Programmes */}
      <div className="m-crs-content">
        <section aria-labelledby="m-crs-level-heading">
          <h2 id="m-crs-level-heading" className="m-crs-section-title">
            Browse by level
          </h2>

          <div className="m-crs-level-grid" role="group" aria-label="Filter by programme level">
            {LEVEL_TILES.map((tile) => {
              const isActive = activeCategory === tile.key;
              return (
                <button
                  key={tile.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleLevelTileClick(tile.key)}
                  className={isActive ? "m-crs-level-tile is-active" : "m-crs-level-tile"}
                >
                  <span aria-hidden="true" className={`m-crs-level-icon is-${tile.variant}`}>
                    {tile.variant === "ug" ? (
                      <GraduationCap className="size-5" />
                    ) : tile.variant === "pg" ? (
                      <Award className="size-5" />
                    ) : tile.variant === "doctorate" ? (
                      <Briefcase className="size-5" />
                    ) : (
                      <Laptop className="size-5" />
                    )}
                  </span>
                  <span className="m-crs-level-label">{tile.label}</span>
                  <span className="m-crs-level-sub">{tile.sublabel}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section
          id="m-crs-all-programmes"
          aria-labelledby="m-crs-all-programmes-heading"
          className="m-crs-programmes-section"
        >
          <div className="m-crs-programmes-head">
            <h2 id="m-crs-all-programmes-heading" className="m-crs-section-title">
              All programmes
            </h2>
            <div className="m-crs-programmes-right">
              {hasActiveFilter ? (
                <button type="button" onClick={onClearFilters} className="m-crs-clear-chip">
                  Reset
                </button>
              ) : null}
              <span className="m-crs-programmes-count" aria-live="polite">
                {filteredCourses.length} {filteredCourses.length === 1 ? "programme" : "programmes"}
              </span>
            </div>
          </div>

          {filteredCourses.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                icon={BookOpenCheck}
                title="No matching courses found"
                description="Try adjusting your search keywords or selected programme level."
                action={
                  <Button type="button" variant="primary" size="sm" onClick={onClearFilters}>
                    <RotateCcw aria-hidden="true" className="size-4" />
                    Clear all filters
                  </Button>
                }
              />
            </div>
          ) : (
            <div className="m-crs-cards-list">
              {filteredCourses.map((course) => (
                <article key={course.id} className="m-crs-card">
                  <div className="m-crs-card-media relative">
                    <Image
                      src={course.thumbnail}
                      alt={`${course.universityName} campus`}
                      fill
                      unoptimized
                      sizes="100vw"
                      className="object-cover object-center"
                    />
                    <div className="m-crs-card-media-scrim" aria-hidden="true" />
                    <div className="m-crs-card-badges">
                      <span className="m-crs-badge-level">{course.level}</span>
                      <span
                        className={
                          course.isOnline ? "m-crs-badge-mode-online" : "m-crs-badge-mode-neutral"
                        }
                      >
                        {course.studyMode}
                      </span>
                    </div>
                  </div>

                  <div className="m-crs-card-body">
                    <h3 className="m-crs-card-title">{course.shortName}</h3>

                    <div className="mt-1 flex items-center gap-1.5">
                      {course.universityLogo ? (
                        <span className="inline-flex size-5 shrink-0 items-center justify-center overflow-hidden rounded border border-border/80 bg-white p-0.5">
                          <Image
                            src={course.universityLogo}
                            alt={`${course.universityName} logo`}
                            width={16}
                            height={16}
                            unoptimized
                            className="size-full object-contain"
                          />
                        </span>
                      ) : null}
                      <p className="m-crs-card-uni mt-0">{course.universityName}</p>
                    </div>

                    <div className="m-crs-card-chips">
                      <span className="m-crs-chip-duration">
                        <Clock aria-hidden="true" className="size-3" />
                        {course.duration}
                      </span>
                    </div>

                    <div className="m-crs-card-actions">
                      <ApplyEnquiryDialog
                        variant="apply"
                        programShortName={course.shortName}
                        defaultUniversity={course.universityName}
                        defaultCourse={course.fullTitle}
                        universityId={course.universityId}
                        courseId={course.id}
                        placement="courses_mobile_card_apply"
                        triggerLabel="Apply Now"
                        triggerVariant="accent"
                        triggerSize="md"
                        showArrow={false}
                        triggerClassName="m-crs-btn-apply"
                      />
                      <Link href={course.href} className="m-crs-btn-details">
                        View Details
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
