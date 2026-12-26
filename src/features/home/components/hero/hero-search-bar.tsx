"use client";

import { ArrowRight, BookOpenCheck, Building2, GraduationCap, X } from "lucide-react";
import Link from "next/link";
import { useId, useMemo, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { COURSE_CONCEPTS, PARTNER_UNIVERSITIES } from "../../data/homepage-content";

export function HeroSearchBar() {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const normalized = query.trim().toLowerCase();
  const showResults = normalized.length > 0;

  const matches = useMemo(() => {
    if (!normalized) return { universities: [], courses: [] };
    return {
      universities: PARTNER_UNIVERSITIES.filter(
        (u) =>
          u.name.toLowerCase().includes(normalized) ||
          u.location.toLowerCase().includes(normalized),
      ),
      courses: COURSE_CONCEPTS.filter(
        (c) =>
          c.title.toLowerCase().includes(normalized) ||
          c.description.toLowerCase().includes(normalized),
      ),
    };
  }, [normalized]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (!normalized) {
      const target = document.getElementById("universities");
      target?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="relative w-full max-w-xl">
      <form
        role="search"
        onSubmit={handleSubmit}
        className="flex w-full items-center gap-2 rounded-full bg-white p-1.5 pl-4 shadow-search ring-1 ring-white/80 focus-within:ring-2 focus-within:ring-primary"
      >
        <label className="sr-only" htmlFor={inputId}>
          Search universities or courses
        </label>
        <BookOpenCheck aria-hidden="true" className="size-5 shrink-0 text-primary" />
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSubmitted(false);
          }}
          placeholder="Search for University or Course..."
          className="h-11 min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted sm:text-base"
        />
        {query ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setSubmitted(false);
            }}
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-ink-muted hover:bg-surface-sky hover:text-ink-strong"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        ) : null}
        <Button type="submit" className="h-11 rounded-full px-5 sm:px-7">
          Search <ArrowRight aria-hidden="true" />
        </Button>
      </form>

      {showResults ? (
        <div
          role="region"
          aria-label="Search results"
          className="absolute inset-x-0 top-full z-overlay mt-2 max-h-72 overflow-y-auto rounded-card border border-border bg-surface p-3 shadow-panel"
        >
          {matches.universities.length === 0 && matches.courses.length === 0 ? (
            <div className="flex flex-col items-start gap-2 p-2 text-sm text-ink-muted">
              <p>
                No direct match for &ldquo;{query.trim()}&rdquo;. Explore all universities or talk
                to a counsellor.
              </p>
              <Link
                href="#apply"
                onClick={() => setQuery("")}
                className="font-semibold text-primary hover:underline"
              >
                Request Admission Guidance →
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {matches.universities.length > 0 ? (
                <div>
                  <p className="px-2 pb-1 text-xs font-semibold tracking-wide text-ink-subtle uppercase">
                    Universities
                  </p>
                  <ul className="flex flex-col gap-1">
                    {matches.universities.map((uni) => (
                      <li key={uni.name}>
                        <Link
                          href="#universities"
                          onClick={() => setQuery("")}
                          className="flex items-center justify-between rounded-lg px-2 py-2 text-sm hover:bg-surface-sky"
                        >
                          <span className="flex items-center gap-2 font-medium text-ink-strong">
                            <Building2 aria-hidden="true" className="size-4 text-primary" />
                            {uni.name}
                          </span>
                          <span className="text-xs text-ink-muted">{uni.location}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {matches.courses.length > 0 ? (
                <div>
                  <p className="px-2 pb-1 text-xs font-semibold tracking-wide text-ink-subtle uppercase">
                    Courses
                  </p>
                  <ul className="flex flex-col gap-1">
                    {matches.courses.map((course) => (
                      <li key={course.title}>
                        <Link
                          href="/courses/"
                          onClick={() => setQuery("")}
                          className="flex items-center justify-between rounded-lg px-2 py-2 text-sm hover:bg-surface-sky"
                        >
                          <span className="flex items-center gap-2 font-medium text-ink-strong">
                            <GraduationCap aria-hidden="true" className="size-4 text-primary" />
                            {course.title}
                          </span>
                          <span className="text-xs text-ink-muted">{course.description}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          )}
        </div>
      ) : submitted ? null : null}
    </div>
  );
}
