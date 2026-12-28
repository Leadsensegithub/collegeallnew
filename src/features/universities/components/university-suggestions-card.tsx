import { ArrowRight, BookOpen, GraduationCap, MapPin } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { UniversityCampusMedia, UniversityLogoImage } from "@/components/ui/university-campus-media";
import { getUniversityMedia } from "@/lib/university-media";

import { resolveUniversityDestinationHref } from "../data/catalog";
import { getUniversityClassificationLabel } from "../data/universities-data";
import type { UniversitySuggestionItem } from "../data/suggestions-data";

interface UniversitySuggestionsCardProps {
  item: UniversitySuggestionItem;
  priority?: boolean | undefined;
}

export function UniversitySuggestionsCard({
  item,
  priority = false,
}: UniversitySuggestionsCardProps) {
  const {
    university,
    profile,
    programCount,
    hasUg,
    hasPg,
    hasDoctorate,
    hasOnline,
  } = item;
  const media = getUniversityMedia(university);
  const classificationLabel = getUniversityClassificationLabel(university);
  const universityHref = resolveUniversityDestinationHref(university);
  const levelBadges = [
    ...(hasUg ? ["UG"] : []),
    ...(hasPg ? ["PG"] : []),
    ...(hasDoctorate ? ["Doctorate"] : []),
  ];
  const levelLabel =
    hasUg && hasPg && !hasDoctorate
      ? "UG & PG"
      : levelBadges.length > 0
        ? levelBadges.join(" · ")
        : null;
  const locationText =
    university.city && university.state
      ? `${university.city}, ${university.state}`
      : university.city && university.country
        ? `${university.city}, ${university.country}`
        : university.city || university.country || null;

  return (
    <Card
      variant="elevated"
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition-[box-shadow,transform] duration-200 hover:-translate-y-1 hover:shadow-card-hover"
    >
      {/* Campus Photography Header */}
      <div className="relative h-44 w-full shrink-0 overflow-hidden bg-[#e8f0ff]">
        <UniversityCampusMedia
          src={media.cover}
          universityName={university.name}
          universityShortName={university.shortName}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          priority={priority}
          imageClassName="transition-transform duration-300 group-hover:scale-105"
        />

        {/* Verified Institution Classification Pill */}
        <div className="relative z-10 flex flex-wrap items-center gap-1.5 p-3">
          {classificationLabel ? (
            <Badge variant="accent" className="shadow-xs">
              {classificationLabel}
            </Badge>
          ) : null}
          {hasOnline ? (
            <Badge variant="primary" className="shadow-xs">
              Online Available
            </Badge>
          ) : null}
        </div>
      </div>

      {/* Overlapping University Logo & Verified Programme Count */}
      <div className="relative z-10 -mt-7 flex items-end justify-between gap-2 px-5">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-border bg-white p-2 shadow-card">
          <UniversityLogoImage
            src={media.logo}
            universityName={university.name}
            width={44}
            height={44}
            fallbackClassName="size-6 text-primary"
          />
        </div>

        <span className="mb-0.5 inline-flex items-center gap-1 rounded-full border border-border bg-surface-sky px-2.5 py-1 text-[0.6875rem] font-semibold text-navy shadow-xs">
          <BookOpen aria-hidden="true" className="size-3 text-primary" />
          {programCount} {programCount === 1 ? "Programme Offered" : "Programmes Offered"}
        </span>
      </div>

      {/* Compact Card Body */}
      <div className="flex flex-1 flex-col px-5 pt-3 pb-5">
        <h3 className="line-clamp-2 min-h-[2.75rem] text-[1.0625rem] leading-snug font-bold text-ink-strong">
          <Link href={universityHref} className="hover:text-primary hover:underline">
            {university.name}
          </Link>
        </h3>

        {locationText ? (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-primary" />
            <span>{locationText}</span>
          </p>
        ) : null}

        {/* Course Category & Level Availability */}
        {university.courseCategory || levelLabel ? (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {university.courseCategory ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-[0.6875rem] font-semibold text-brand-900">
                <GraduationCap aria-hidden="true" className="size-3 text-primary" />
                {university.courseCategory}
              </span>
            ) : null}
            {levelLabel ? (
              <span className="rounded-full bg-success-soft px-2.5 py-0.5 text-[0.6875rem] font-semibold text-success-strong">
                {levelLabel}
              </span>
            ) : null}
          </div>
        ) : null}

        {profile?.heroBadgeText || university.overview ? (
          <p className="mt-2.5 line-clamp-3 min-h-[3.375rem] text-xs leading-relaxed text-ink-muted">
            {profile?.heroBadgeText ? `${profile.heroBadgeText}. ` : ""}
            {university.overview}
          </p>
        ) : null}

        {/* View University Details CTA */}
        <div className="mt-auto pt-4">
          <Button asChild variant="navy" size="md" className="w-full justify-between px-5">
            <Link href={universityHref}>
              View University Details <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
