"use client";

import { BookOpen, Building2, ChevronRight, Headset } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { CourseSearch } from "./course-search";

interface CoursesHeroProps {
  query: string;
  totalPrograms: number;
  totalUniversities: number;
  onQueryChange: (value: string) => void;
  onSubmitSearch: () => void;
}

export function CoursesHero({
  query,
  totalPrograms,
  totalUniversities,
  onQueryChange,
  onSubmitSearch,
}: CoursesHeroProps) {
  return (
    <section
      aria-labelledby="courses-hero-title"
      className="relative isolate overflow-hidden border-b border-border bg-linear-to-r from-surface-sky/80 via-surface to-brand-50"
    >
      {/* Desktop right-aligned student group study visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative hidden lg:absolute lg:inset-0 lg:block"
      >
        <Image
          src="/images/heroes/hero-courses.webp"
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) 100vw, 1px"
          className="object-cover object-right"
        />
        <div className="absolute inset-y-0 left-0 w-[68%] bg-linear-to-r from-surface-page via-surface/94 to-transparent xl:w-[64%] xl:via-surface/90" />
        <svg
          viewBox="0 0 1200 110"
          preserveAspectRatio="none"
          focusable="false"
          className="absolute inset-x-0 bottom-0 h-14 w-full"
        >
          <path d="M 380,110 C 740,104 980,68 1200,8 L 1200,110 Z" className="fill-primary" />
          <path d="M 640,110 C 880,102 1040,78 1200,36 L 1200,110 Z" className="fill-navy" />
        </svg>
      </div>

      <div className="relative z-10 container-site pt-4 pb-6 sm:pt-7 sm:pb-9 lg:py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-3 text-xs text-ink-muted sm:mb-3.5 sm:text-sm">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-primary hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5 text-ink-subtle" />
            </li>
            <li aria-current="page" className="font-semibold text-navy">
              Courses
            </li>
          </ol>
        </nav>

        <div className="lg:max-w-[56%] xl:max-w-[54%]">
          <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground shadow-xs sm:px-3.5">
            UG · PG · Doctorate · Online Programmes
          </span>

          <h1
            id="courses-hero-title"
            className="mt-2.5 text-[clamp(1.625rem,3.1vw,2.75rem)] leading-[1.1] font-bold tracking-tight text-navy sm:mt-3"
          >
            Explore All <span className="text-primary">Courses</span>
          </h1>

          <p className="mt-2 max-w-xl text-[0.8125rem] leading-relaxed font-medium text-ink-muted sm:mt-2.5 sm:text-base">
            Compare recognised undergraduate (UG), postgraduate (PG), doctorate, and 100% online
            programmes across partner universities to find the right fit for your career goals.
          </p>

          {/* University, Programme & Counselling Highlights */}
          <ul className="mt-3.5 flex flex-wrap items-center gap-2 sm:mt-4 sm:gap-3">
            <li className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/95 px-2.5 py-1 text-[0.6875rem] font-semibold text-ink-strong shadow-xs sm:px-3 sm:py-1.5 sm:text-xs">
              <Building2 aria-hidden="true" className="size-3.5 shrink-0 text-primary" />
              {totalUniversities} Recognised Universities
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/95 px-2.5 py-1 text-[0.6875rem] font-semibold text-ink-strong shadow-xs sm:px-3 sm:py-1.5 sm:text-xs">
              <BookOpen aria-hidden="true" className="size-3.5 shrink-0 text-primary" />
              {totalPrograms} Verified Programmes
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/95 px-2.5 py-1 text-[0.6875rem] font-semibold text-ink-strong shadow-xs sm:px-3 sm:py-1.5 sm:text-xs">
              <Headset aria-hidden="true" className="size-3.5 shrink-0 text-primary" />
              Free Admission Counselling
            </li>
          </ul>

          <div className="mt-4 sm:mt-5">
            <CourseSearch value={query} onChange={onQueryChange} onSubmit={onSubmitSearch} />
          </div>
        </div>

        {/* Mobile / Tablet Visual Preview (cropped cleanly to student subjects without left fade void) */}
        <div className="relative mt-5 aspect-16/10 w-full overflow-hidden rounded-2xl border border-border bg-surface-sky shadow-card sm:aspect-16/7 lg:hidden">
          <Image
            src="/images/heroes/hero-courses.webp"
            alt="College students studying together on campus"
            fill
            sizes="100vw"
            className="origin-[94%_56%] scale-[1.52] object-cover object-right sm:origin-[94%_56%] sm:scale-[1.48]"
          />
        </div>
      </div>
    </section>
  );
}
