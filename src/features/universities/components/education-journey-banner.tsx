import { ArrowRight, GraduationCap } from "lucide-react";
import Image from "next/image";

import { TrackedApplyLink } from "@/components/analytics/tracked-links";
import { Button } from "@/components/ui/button";

export function EducationJourneyBanner() {
  return (
    <section
      id="education-journey"
      aria-labelledby="journey-banner-title"
      className="container-site pt-4 pb-12 sm:pt-6 sm:pb-14"
    >
      <div className="relative isolate overflow-hidden rounded-banner bg-linear-to-r from-navy-deep via-brand-900 to-brand-700 shadow-panel">
        {/* Right-side real campus image behind a curved diagonal blue sweep */}
        <div className="pointer-events-none hidden lg:absolute lg:inset-y-0 lg:right-0 lg:z-0 lg:block lg:w-[42%]">
          <Image
            src="/images/universities/campus.webp"
            alt="University campus building surrounded by greenery"
            width={1360}
            height={600}
            unoptimized
            sizes="(min-width: 102px) 42vw, 70vw"
            className="h-60 w-full object-cover object-center"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 240 200"
            preserveAspectRatio="none"
            focusable="false"
            className="absolute inset-y-0 left-0 h-full w-36"
          >
            <path d="M0,0 H145 C80,72 62,138 92,200 H0 Z" className="fill-brand-800" />
            <path
              d="M118,0 C58,72 40,138 68,200 L102,200 C74,138 92,72 152,0 Z"
              className="fill-primary/70"
            />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col items-start justify-between gap-6 px-6 py-8 sm:px-10 sm:py-9 lg:w-[68%] lg:flex-row lg:items-center lg:gap-8">
          <div className="flex items-start gap-4 sm:items-center sm:gap-5">
            <span className="hidden size-13 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-ink-inverse sm:flex">
              <GraduationCap aria-hidden="true" className="size-7" strokeWidth={1.75} />
            </span>
            <div>
              <h2
                id="journey-banner-title"
                className="text-xl leading-tight font-bold text-ink-inverse sm:text-2xl lg:text-[1.625rem]"
              >
                Find Your Dream University Today!
              </h2>
              <p className="mt-1.5 text-sm text-ink-inverse-muted sm:text-base">
                Compare courses, know more and apply easily on CollegeAll.
              </p>
            </div>
          </div>

          <Button asChild variant="accent" size="lg" className="shrink-0 shadow-button">
            <TrackedApplyLink href="/#apply" placement="education_journey_banner">
              Apply Now <ArrowRight aria-hidden="true" />
            </TrackedApplyLink>
          </Button>
        </div>
      </div>
    </section>
  );
}
