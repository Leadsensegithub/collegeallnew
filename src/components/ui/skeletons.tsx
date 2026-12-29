import { cn } from "@/utils/cn";

import { Skeleton } from "./skeleton";

interface SkeletonWrapperProps {
  readonly className?: string | undefined;
  readonly label?: string | undefined;
}

/**
 * Reusable accessible section placeholder matching CollegeAll spacing & radii.
 */
export function PageSectionSkeleton({
  className,
  label = "Loading section content",
  cards = 3,
}: SkeletonWrapperProps & { readonly cards?: number }) {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label={label}
      className={cn("container-site py-8 sm:py-10", className)}
    >
      <span className="sr-only">{label}</span>
      <div className="mb-6 flex flex-col gap-2">
        <Skeleton className="h-5 w-28 rounded-full" />
        <Skeleton className="h-8 w-64 max-w-full sm:h-9 sm:w-80" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: cards }).map((_, i) => (
          <div
            key={i}
            className="rounded-card border border-border bg-surface p-5 shadow-card"
          >
            <Skeleton className="h-40 w-full rounded-control" />
            <Skeleton className="mt-4 h-5 w-3/4" />
            <Skeleton className="mt-2 h-4 w-1/2" />
            <Skeleton className="mt-4 h-9 w-full rounded-full" />
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * Dimension-matched skeleton for a university directory card.
 */
export function UniversityCardSkeleton({
  className,
  label = "Loading university",
}: SkeletonWrapperProps) {
  return (
    <article
      role="status"
      aria-busy="true"
      aria-label={label}
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface shadow-card",
        className,
      )}
    >
      <span className="sr-only">{label}</span>
      <Skeleton className="h-44 w-full rounded-none" />
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <Skeleton className="size-11 shrink-0 rounded-xl" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-24 rounded-full" />
        </div>
        <Skeleton className="mt-auto h-9 w-full rounded-full" />
      </div>
    </article>
  );
}

/**
 * Dimension-matched skeleton for a course listing card.
 */
export function CourseCardSkeleton({
  className,
  label = "Loading course",
  decorative = false,
}: SkeletonWrapperProps & { readonly decorative?: boolean }) {
  return (
    <article
      {...(!decorative
        ? { role: "status", "aria-busy": true as const, "aria-label": label }
        : { "aria-hidden": true as const })}
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface shadow-card",
        className,
      )}
    >
      {!decorative ? <span className="sr-only">{label}</span> : null}
      <Skeleton className="aspect-course w-full rounded-none" />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center gap-2">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <Skeleton className="h-5 w-11/12" />
        <Skeleton className="h-4 w-2/3" />
        <div className="mt-auto flex items-center justify-between pt-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-28 rounded-full" />
        </div>
      </div>
    </article>
  );
}

/**
 * Dimension-matched skeleton for the university detail profile hero band.
 */
export function UniversityHeroSkeleton({
  className,
  label = "Loading university profile",
}: SkeletonWrapperProps) {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label={label}
      className={cn(
        "relative overflow-hidden bg-linear-to-r from-navy-deep via-brand-900 to-brand-700 text-ink-inverse",
        className,
      )}
    >
      <span className="sr-only">{label}</span>
      <div className="container-site pt-6 pb-14 sm:pt-8 sm:pb-16 lg:pb-20">
        <Skeleton className="mb-5 h-4 w-44 bg-white/15" />
        <div className="lg:w-[52%]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
            <Skeleton className="size-[76px] shrink-0 rounded-2xl bg-white/90 md:size-[96px]" />
            <div className="flex-1 space-y-3">
              <Skeleton className="h-6 w-40 rounded-full bg-white/20" />
              <Skeleton className="h-9 w-full max-w-md bg-white/20" />
              <Skeleton className="h-4 w-56 max-w-full bg-white/15" />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Skeleton className="h-7 w-28 rounded-full bg-white/15" />
            <Skeleton className="h-7 w-36 rounded-full bg-white/15" />
            <Skeleton className="h-7 w-24 rounded-full bg-white/15" />
          </div>
          <Skeleton className="mt-6 h-12 w-40 rounded-full bg-white/25" />
        </div>
      </div>
    </section>
  );
}

/**
 * Dimension-matched skeleton for a single faculty member carousel card.
 */
export function FacultyCardSkeleton({
  className,
  label = "Loading faculty profile",
}: SkeletonWrapperProps) {
  return (
    <article
      role="status"
      aria-busy="true"
      aria-label={label}
      className={cn(
        "flex flex-col items-center rounded-card border border-border bg-surface p-5 text-center shadow-card",
        className,
      )}
    >
      <span className="sr-only">{label}</span>
      <Skeleton className="size-[84px] rounded-full" />
      <Skeleton className="mt-3.5 h-4 w-32" />
      <Skeleton className="mt-2 h-3 w-40" />
      <Skeleton className="mt-3 h-5 w-16 rounded-full" />
    </article>
  );
}

/**
 * Dimension-matched skeleton for campus photo galleries.
 */
export function CampusGallerySkeleton({
  className,
  label = "Loading campus gallery",
  items = 4,
}: SkeletonWrapperProps & { readonly items?: number }) {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label={label}
      className={cn("container-site py-8", className)}
    >
      <span className="sr-only">{label}</span>
      <div className="mb-5 space-y-2">
        <Skeleton className="h-5 w-28 rounded-full" />
        <Skeleton className="h-8 w-64 max-w-full" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: items }).map((_, i) => (
          <Skeleton key={i} className="aspect-16/10 w-full rounded-card" />
        ))}
      </div>
    </section>
  );
}

/**
 * Dimension-matched skeleton for the university YouTube video facade section.
 */
export function VideoPlayerSkeleton({
  className,
  label = "Loading university videos",
}: SkeletonWrapperProps) {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label={label}
      className={cn("container-site py-8 sm:py-10", className)}
    >
      <span className="sr-only">{label}</span>
      <div className="mb-6 flex flex-col gap-2">
        <Skeleton className="h-5 w-32 rounded-full" />
        <Skeleton className="h-8 w-72 max-w-full" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Skeleton className="aspect-video w-full rounded-panel" />
        <div className="flex flex-col gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-card border border-border bg-surface p-2.5 shadow-xs"
            >
              <Skeleton className="h-20 w-32 shrink-0 rounded-control" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-3 w-16 rounded-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Dimension-matched skeleton for filtered search results grids.
 */
export function SearchResultsSkeleton({
  className,
  label = "Loading search results",
  count = 6,
}: SkeletonWrapperProps & { readonly count?: number }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={label}
      className={cn("space-y-4", className)}
    >
      <span className="sr-only">{label}</span>
      <div className="flex items-center justify-between gap-4">
        <Skeleton className="h-4 w-44" />
        <Skeleton className="h-9 w-36 rounded-control" />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }).map((_, i) => (
          <CourseCardSkeleton key={i} decorative />
        ))}
      </div>
    </div>
  );
}

/**
 * Dimension-matched skeleton for university programme list sections.
 */
export function ProgrammeListSkeleton({
  className,
  label = "Loading programmes",
  count = 6,
}: SkeletonWrapperProps & { readonly count?: number }) {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label={label}
      className={cn("container-site py-8", className)}
    >
      <span className="sr-only">{label}</span>
      <div className="mb-5 flex flex-wrap gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-9 w-24 rounded-full" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }).map((_, i) => (
          <CourseCardSkeleton key={i} decorative />
        ))}
      </div>
    </section>
  );
}
