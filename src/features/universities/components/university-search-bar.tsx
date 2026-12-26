"use client";

import { ArrowRight, GraduationCap, MapPin, RotateCcw, Search, Star } from "lucide-react";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  COURSE_CATEGORY_OPTIONS,
  STATE_OPTIONS,
  UNIVERSITY_TYPE_OPTIONS,
} from "../data/universities-data";

interface UniversitySearchBarProps {
  query: string;
  selectedCourse: string;
  selectedLocation: string;
  selectedType: string;
  hasActiveFilters: boolean;
  onQueryChange: (value: string) => void;
  onCourseChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onSubmitSearch: () => void;
  onResetAll: () => void;
}

export function UniversitySearchBar({
  query,
  selectedCourse,
  selectedLocation,
  selectedType,
  hasActiveFilters,
  onQueryChange,
  onCourseChange,
  onLocationChange,
  onTypeChange,
  onSubmitSearch,
  onResetAll,
}: UniversitySearchBarProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmitSearch();
  }

  return (
    <section
      aria-label="Search and filter universities"
      className="border-b border-border/60 bg-surface-sky/60 pt-5 pb-5 sm:pt-7 sm:pb-7"
    >
      <div className="container-site">
        <form
          role="search"
          aria-label="Search universities"
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 rounded-card border border-border bg-surface p-3 shadow-panel lg:flex-row lg:items-center lg:gap-0 lg:p-2.5"
        >
          {/* 1. University Search Input */}
          <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-control px-3 py-1.5 lg:border-r lg:border-border lg:py-2 lg:pr-4">
            <Search aria-hidden="true" className="size-4.5 shrink-0 text-ink-subtle" />
            <label htmlFor="university-search-input" className="sr-only">
              Search for University
            </label>
            <input
              id="university-search-input"
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search for University..."
              className="h-9 w-full min-w-0 bg-transparent text-sm text-ink-strong outline-none placeholder:text-ink-subtle"
            />
          </div>

          {/* 2. Course Dropdown */}
          <div className="flex items-center gap-2 px-2 lg:w-48 lg:border-r lg:border-border lg:px-3">
            <GraduationCap aria-hidden="true" className="size-4 shrink-0 text-ink-strong" />
            <Select value={selectedCourse} onValueChange={onCourseChange}>
              <SelectTrigger
                aria-label="Filter by course"
                className="h-10 border-0 bg-transparent px-1 shadow-none focus-visible:outline-primary"
              >
                <SelectValue placeholder="All Courses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Courses</SelectItem>
                {COURSE_CATEGORY_OPTIONS.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* 3. Location Dropdown */}
          <div className="flex items-center gap-2 px-2 lg:w-48 lg:border-r lg:border-border lg:px-3">
            <MapPin aria-hidden="true" className="size-4 shrink-0 text-ink-strong" />
            <Select value={selectedLocation} onValueChange={onLocationChange}>
              <SelectTrigger
                aria-label="Filter by location"
                className="h-10 border-0 bg-transparent px-1 shadow-none focus-visible:outline-primary"
              >
                <SelectValue placeholder="All Locations" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {STATE_OPTIONS.map((state) => (
                  <SelectItem key={state} value={state}>
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* 4. University Type Dropdown */}
          <div className="flex items-center gap-2 px-2 lg:w-48 lg:px-3">
            <Star aria-hidden="true" className="size-4 shrink-0 fill-ink-strong text-ink-strong" />
            <Select value={selectedType} onValueChange={onTypeChange}>
              <SelectTrigger
                aria-label="Filter by university type"
                className="h-10 border-0 bg-transparent px-1 shadow-none focus-visible:outline-primary"
              >
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {UNIVERSITY_TYPE_OPTIONS.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* 5. Actions */}
          <div className="flex items-center gap-2 lg:pl-2">
            {hasActiveFilters ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onResetAll}
                className="h-10 text-ink-muted hover:text-primary"
                aria-label="Clear search and filters"
              >
                <RotateCcw aria-hidden="true" className="size-4" />
                <span className="lg:sr-only">Reset</span>
              </Button>
            ) : null}
            <Button type="submit" variant="primary" size="md" className="h-11 flex-1 lg:flex-none">
              Search <ArrowRight aria-hidden="true" />
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
