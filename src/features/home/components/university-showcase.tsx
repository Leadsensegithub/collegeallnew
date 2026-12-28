import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollRow } from "@/components/ui/scroll-row";

import { PARTNER_UNIVERSITIES } from "../data/homepage-content";
import { ResilientHomeImage } from "./resilient-home-image";

export function UniversityShowcase() {
  return (
    <section
      id="universities"
      aria-labelledby="universities-title"
      className="relative z-raised container-site -mt-4 sm:-mt-6 lg:-mt-7"
    >
      <Card
        variant="panel"
        className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[clamp(13.5rem,18vw,17rem)_1fr] lg:items-center lg:gap-8 lg:p-7"
      >
        <div className="flex flex-col items-start">
          <h2 id="universities-title" className="text-2xl leading-tight font-bold text-ink-strong">
            Top Universities
            <br className="hidden lg:block" /> in Tamil Nadu
          </h2>
          <p className="mt-2 text-sm text-ink-muted">Explore the best universities and colleges</p>
          <Button asChild variant="navy" size="sm" className="mt-4">
            <Link href="/universities/">
              View All Universities <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <ScrollRow label="Top partner universities" trackClassName="gap-0 -mx-2 px-2">
          {PARTNER_UNIVERSITIES.map((uni) => (
            <li
              key={uni.name}
              className="flex w-36 shrink-0 snap-start flex-col items-center justify-center border-l border-divider px-3 py-3 text-center first:border-l-0 min-[420px]:w-40 sm:w-44 xl:min-w-[10.5rem] xl:flex-1"
            >
              <div className="relative flex h-16 w-full items-center justify-center">
                <ResilientHomeImage
                  src={uni.logo}
                  alt={`${uni.name} logo`}
                  fallbackLabel={uni.name}
                  width={120}
                  height={64}
                  sizes="128px"
                  className="h-14 w-auto max-w-[8rem] object-contain"
                />
              </div>
              <span className="mt-2.5 text-sm leading-snug font-semibold text-ink-strong">
                {uni.name}
              </span>
              <span className="mt-0.5 text-xs text-ink-muted">{uni.location}</span>
            </li>
          ))}
        </ScrollRow>
      </Card>
    </section>
  );
}
