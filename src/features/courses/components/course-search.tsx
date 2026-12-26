"use client";

import { ArrowRight, Search } from "lucide-react";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/button";

interface CourseSearchProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  placeholder?: string;
}

export function CourseSearch({
  value,
  onChange,
  onSubmit,
  placeholder = "Search MBA, MCA, BBA, Data Science...",
}: CourseSearchProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form
      role="search"
      aria-label="Search courses"
      onSubmit={handleSubmit}
      className="flex w-full max-w-xl flex-col gap-2 rounded-2xl border border-border bg-surface p-2 shadow-panel sm:flex-row sm:items-center sm:gap-2"
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5 px-3 py-1">
        <Search aria-hidden="true" className="size-4.5 shrink-0 text-primary" />
        <label htmlFor="courses-hero-search" className="sr-only">
          Search courses by name or keywords
        </label>
        <input
          id="courses-hero-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="h-10 w-full min-w-0 bg-transparent text-sm text-ink-strong outline-none placeholder:text-ink-subtle"
        />
      </div>
      <Button type="submit" variant="accent" size="md" className="h-11 shrink-0 px-6 font-bold">
        Search <ArrowRight aria-hidden="true" />
      </Button>
    </form>
  );
}
