"use client";

import { cn } from "@/utils/cn";

import { COURSE_CATEGORY_TABS, type CourseCategoryKey } from "../data/courses-catalog-data";

interface CourseCategoriesProps {
  activeCategory: CourseCategoryKey;
  onSelectCategory: (key: CourseCategoryKey) => void;
}

export function CourseCategories({ activeCategory, onSelectCategory }: CourseCategoriesProps) {
  return (
    <section
      aria-label="Course categories"
      className="border-b border-border/80 bg-surface py-3.5 sm:py-4"
    >
      <div className="container-site">
        <div
          role="group"
          aria-label="Browse by course category"
          className="scrollbar-none flex flex-nowrap items-center gap-2 overflow-x-auto pb-0.5 lg:flex-wrap lg:overflow-visible lg:pb-0"
        >
          {COURSE_CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectCategory(tab.key)}
                className={cn(
                  "shrink-0 cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors sm:px-3.5 sm:text-[0.8125rem]",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-xs"
                    : "border-border bg-surface-page text-ink-strong hover:border-brand-300 hover:bg-surface-sky hover:text-primary",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
