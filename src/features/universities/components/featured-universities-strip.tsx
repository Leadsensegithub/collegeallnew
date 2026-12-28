import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { UniversityLogoImage } from "@/components/ui/university-campus-media";
import { getUniversityMedia } from "@/lib/university-media";

import { resolveUniversityDestinationHref } from "../data/catalog";
import { getUniversityClassificationLabel } from "../data/universities-data";
import type { UniversitySuggestionItem } from "../data/suggestions-data";

interface FeaturedUniversitiesStripProps {
  items: readonly UniversitySuggestionItem[];
}

export function FeaturedUniversitiesStrip({ items }: FeaturedUniversitiesStripProps) {
  return (
    <section
      id="featured-universities"
      aria-labelledby="featured-universities-title"
      className="container-site pt-6 pb-3 sm:pt-7"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-wider text-primary uppercase">
            Featured Universities
          </p>
          <h2
            id="featured-universities-title"
            className="mt-1 text-xl font-bold text-ink-strong sm:text-2xl"
          >
            Our Featured University Partners
          </h2>
        </div>
        <Link
          href="/universities/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          View All Universities <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map(({ university, profile, programCount }) => {
          const media = getUniversityMedia(university);
          const classificationLabel = getUniversityClassificationLabel(university);
          const href = resolveUniversityDestinationHref(university);
          return (
            <Link key={university.id} href={href} className="group block h-full">
              <Card
                variant="interactive"
                className="flex h-full items-center gap-3.5 rounded-2xl border border-border bg-surface p-3.5 shadow-card transition-[box-shadow,transform,border-color] duration-200 group-hover:-translate-y-0.5 group-hover:border-brand-300 group-hover:shadow-card-hover"
              >
                <div className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-white p-2">
                  <UniversityLogoImage
                    src={media.logo}
                    universityName={university.name}
                    width={48}
                    height={48}
                    fallbackClassName="size-6 text-primary"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {classificationLabel ? (
                      <Badge variant="neutral" className="px-2 py-0 text-[0.625rem]">
                        {classificationLabel}
                      </Badge>
                    ) : null}
                    <span className="text-[0.6875rem] font-semibold text-primary">
                      {programCount} Courses
                    </span>
                  </div>
                  <h3 className="mt-1 line-clamp-2 text-sm leading-snug font-bold text-ink-strong group-hover:text-primary">
                    {university.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-ink-muted">
                    <MapPin aria-hidden="true" className="size-3 shrink-0 text-primary" />
                    <span className="truncate">
                      {university.city}, {university.state}
                    </span>
                  </p>
                  {profile?.heroBadgeText ? (
                    <p className="mt-1 truncate text-[0.6875rem] text-ink-subtle">
                      {profile.heroBadgeText}
                    </p>
                  ) : null}
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
