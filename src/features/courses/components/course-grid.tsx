"use client";

import { BookOpenCheck, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

import type { CourseDirectoryItem } from "../data/courses-catalog-data";
import { CourseCard } from "./course-card";

interface CourseGridProps {
  courses: readonly CourseDirectoryItem[];
  onClearFilters: () => void;
}

export function CourseGrid({ courses, onClearFilters }: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <EmptyState
        icon={BookOpenCheck}
        title="No matching courses found"
        description="Try adjusting your search keywords, course category, level, or study mode filters."
        action={
          <Button type="button" variant="primary" size="sm" onClick={onClearFilters}>
            <RotateCcw aria-hidden="true" className="size-4" />
            Clear all filters
          </Button>
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
