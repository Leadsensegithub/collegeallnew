"use client";

import { ArrowRight, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { UniversityCampusMedia, UniversityLogoImage } from "@/components/ui/university-campus-media";
import { getUniversityMedia } from "@/lib/university-media";

import type { UniversityEntry } from "../types";

interface UniversityGridCardProps {
  university: UniversityEntry;
  onViewDetails: (university: UniversityEntry) => void;
  priority?: boolean | undefined;
}

export function UniversityGridCard({
  university,
  onViewDetails,
  priority = false,
}: UniversityGridCardProps) {
  const media = getUniversityMedia(university);
  const locationText =
    university.city && university.state
      ? `${university.city}, ${university.state}`
      : university.country || null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-surface p-1.5 shadow-card transition-[box-shadow,transform] duration-200 hover:-translate-y-1 hover:shadow-card-hover">
      <div className="flex flex-1 flex-col overflow-hidden rounded-[1.2rem] bg-surface-navy">
        {/* Top campus photograph with curved bottom navy wave */}
        <div className="relative h-36 w-full shrink-0 overflow-hidden bg-[#e8f0ff]">
          <UniversityCampusMedia
            src={media.cover}
            universityName={university.name}
            universityShortName={university.shortName}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
            priority={priority}
            showBottomOverlay={false}
            imageClassName="transition-transform duration-300 group-hover:scale-105"
          />

          <svg
            aria-hidden="true"
            viewBox="0 0 400 44"
            preserveAspectRatio="none"
            focusable="false"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-8 w-full"
          >
            <path d="M0,2 C95,38 305,38 400,2 L400,44 L0,44 Z" className="fill-surface-navy" />
          </svg>
        </div>

        {/* Centered overlapping university logo preserving original shape */}
        <div className="relative z-10 mx-auto -mt-9 flex h-18 shrink-0 items-center justify-center px-3">
          <div className="flex size-14 items-center justify-center rounded-xl border border-border bg-white p-2 shadow-card">
            <UniversityLogoImage
              src={media.logo}
              universityName={university.name}
              width={64}
              height={64}
              fallbackClassName="size-6 text-primary"
            />
          </div>
        </div>

        {/* Navy body content */}
        <div className="flex flex-1 flex-col items-center px-4 pt-2.5 pb-4 text-center">
          <h2 className="text-[0.9375rem] leading-snug font-bold text-ink-inverse sm:text-base">
            {university.name}
          </h2>

          {locationText ? (
            <p className="mt-1.5 flex items-center justify-center gap-1.5 text-xs text-ink-inverse-muted sm:text-sm">
              <MapPin aria-hidden="true" className="size-4 shrink-0 text-ink-inverse" />
              <span>{locationText}</span>
            </p>
          ) : null}

          <div aria-hidden="true" className="my-3 w-full max-w-[85%] border-t border-white/20" />

          <div className="mt-auto">
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={() => onViewDetails(university)}
              className="h-9 rounded-full bg-surface px-5 text-sm font-semibold text-navy shadow-card hover:bg-brand-50 hover:text-primary"
            >
              View Details <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
