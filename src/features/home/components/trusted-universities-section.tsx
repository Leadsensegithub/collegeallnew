import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { MotionReveal } from "@/components/marketing/editorial/motion-reveal";

import type { TrustedUniversityLogoItem } from "../data/homepage-sections-data";
import { UniversityLogoStrip } from "./university-logo-strip";

interface TrustedUniversitiesSectionProps {
  universities: readonly TrustedUniversityLogoItem[];
}

/**
 * Homepage "Our Trusted Universities" horizontal partner logo band
 * matching Reference Image 1.
 */
export function TrustedUniversitiesSection({ universities }: TrustedUniversitiesSectionProps) {
  if (universities.length === 0) return null;

  return (
    <section
      id="trusted-universities"
      aria-labelledby="trusted-universities-heading"
      className="bg-white py-4 sm:py-6"
    >
      <div className="container-site">
        <MotionReveal>
          <div className="flex flex-col gap-4 rounded-2xl border border-brand-200/65 bg-surface-sky/60 px-4 py-4 shadow-xs sm:px-6 sm:py-4.5 lg:flex-row lg:items-center lg:gap-6">
            <div className="flex items-center justify-between gap-3 lg:block lg:w-36 lg:shrink-0">
              <h2
                id="trusted-universities-heading"
                className="inline-block rounded-xl bg-surface-sky-strong/95 px-4 py-2.5 text-sm leading-snug font-bold text-ink-strong lg:block lg:text-center"
              >
                Our Trusted
                <br className="hidden lg:inline" /> Universities
              </h2>

              <Link
                href="/universities/"
                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-hover hover:underline sm:text-sm lg:hidden"
              >
                <span>View All Universities</span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>

            <UniversityLogoStrip universities={universities} />

            <Link
              href="/universities/"
              className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold whitespace-nowrap text-primary transition-colors hover:text-primary-hover hover:underline lg:inline-flex"
            >
              <span>
                View All
                <br />
                Universities
              </span>
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
