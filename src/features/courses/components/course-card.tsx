import { ArrowRight, Clock, GraduationCap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/utils/cn";

import type { CourseDirectoryItem } from "../data/courses-catalog-data";

interface CourseCardProps {
  course: CourseDirectoryItem;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Link
      href={course.href}
      aria-label={`View Details — ${course.fullTitle} at ${course.universityShortName}`}
      className="group block h-full rounded-2xl focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
    >
      <Card
        variant="interactive"
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition-[box-shadow,transform,border-color] duration-200 group-hover:-translate-y-1 group-hover:border-brand-300 group-hover:shadow-card-hover"
      >
        {/* University Campus Image + Level & Study Mode Badges */}
        <div className="relative h-40 w-full shrink-0 overflow-hidden bg-surface-sky">
          <Image
            src={course.thumbnail}
            alt={`${course.universityName} campus`}
            fill
            unoptimized
            sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
            <Badge
              variant={course.level === "PG" || course.level === "Doctorate" ? "navy" : "primary"}
              className="shadow-xs"
            >
              {course.level}
            </Badge>
            <Badge variant={course.isOnline ? "accent" : "neutral"} className="shadow-xs">
              {course.studyMode}
            </Badge>
          </div>
        </div>

        {/* Course Card Body */}
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <div className="flex items-center gap-2">
            {course.universityLogo ? (
              <span className="inline-flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border/80 bg-white p-0.5 shadow-2xs">
                <Image
                  src={course.universityLogo}
                  alt={`${course.universityName} logo`}
                  width={24}
                  height={24}
                  unoptimized
                  className="size-full object-contain"
                />
              </span>
            ) : null}
            <p className="line-clamp-1 text-xs font-semibold text-primary">
              {course.universityName}
              {course.country ? ` · ${course.country}` : ""}
            </p>
          </div>

          {/* Course Title */}
          <h3 className="mt-2 text-base leading-snug font-bold text-ink-strong transition-colors group-hover:text-primary sm:text-[1.0625rem]">
            {course.shortName}
          </h3>

          {/* Full Course Title */}
          <p className="mt-1 line-clamp-2 min-h-[2.375rem] text-xs leading-relaxed text-ink-muted">
            {course.fullTitle}
          </p>

          {/* Duration & Qualification */}
          <dl className="mt-3 space-y-2 border-t border-border/70 pt-3 text-xs">
            <div className="flex items-start gap-2">
              <Clock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-primary" />
              <div>
                <dt className="sr-only">Duration</dt>
                <dd className="font-semibold text-ink-strong">{course.duration}</dd>
              </div>
            </div>
            {course.qualification ? (
              <div className="flex items-start gap-2">
                <GraduationCap
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 text-primary"
                />
                <div>
                  <dt className="sr-only">Qualification</dt>
                  <dd className="line-clamp-2 text-ink-muted">{course.qualification}</dd>
                </div>
              </div>
            ) : null}
          </dl>

          {/* View Details Action Visual */}
          <div className="mt-auto pt-4">
            <span
              className={cn(
                buttonVariants({ variant: "navy", size: "md" }),
                "w-full justify-between px-4 group-hover:bg-brand-800",
              )}
            >
              <span>View Details</span>
              <ArrowRight aria-hidden="true" className="size-4" />
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
