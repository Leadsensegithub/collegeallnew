import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { MotionReveal } from "@/components/marketing/editorial/motion-reveal";
import { Button } from "@/components/ui/button";

function CtaCornerWaves() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 84"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-9 w-full sm:h-12"
    >
      <path d="M0,18 Q105,68 250,84 L0,84 Z" className="text-accent" fill="currentColor" />
      <path d="M0,38 Q88,75 205,84 L0,84 Z" className="text-primary" fill="currentColor" />
      <path d="M1440,12 Q1325,68 1175,84 L1440,84 Z" className="text-accent" fill="currentColor" />
      <path d="M1440,34 Q1340,74 1225,84 L1440,84 Z" className="text-primary" fill="currentColor" />
    </svg>
  );
}

/**
 * Homepage closing CTA banner ("Ready to Take the Next Step?") matching Reference Image 1,
 * linking directly to the Courses Listing Page.
 */
export function HomepageCounsellingCta() {
  return (
    <section
      id="next-step-cta"
      aria-labelledby="next-step-cta-heading"
      className="bg-white pt-4 pb-12 sm:pt-6 sm:pb-16"
    >
      <div className="container-site">
        <MotionReveal>
          <div className="relative isolate overflow-hidden rounded-banner border border-brand-200/75 bg-linear-to-r from-surface-sky via-brand-100/75 to-surface-sky shadow-card">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <CtaCornerWaves />
            </div>

            <div className="relative z-10 grid items-center gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.8fr)] lg:gap-0">
              {/* Left / Center Copy + Explore Courses CTA */}
              <div className="flex flex-col items-start gap-5 p-6 pb-2 sm:p-8 sm:pb-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:py-10 lg:pr-4 lg:pl-10">
                <div className="max-w-xl">
                  <h2
                    id="next-step-cta-heading"
                    className="text-[clamp(1.5rem,2.5vw,2.125rem)] leading-tight font-bold tracking-tight text-ink-strong"
                  >
                    Ready to Take the Next Step?
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed font-medium text-ink-muted sm:text-[0.9375rem]">
                    Explore courses, get expert guidance and start your higher education journey
                    today.
                  </p>
                </div>

                <Button
                  asChild
                  variant="accent"
                  size="lg"
                  className="shrink-0 rounded-full px-7 shadow-xs transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Link href="/courses/">
                    <span>Explore Courses</span>
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </Button>
              </div>

              {/* Right Student Campus Visual */}
              <div className="relative h-52 w-full overflow-hidden sm:h-64 lg:h-full lg:min-h-[11.5rem]">
                <Image
                  src="/images/heroes/hero-courses.jpg"
                  alt="Smiling university students collaborating with laptops on campus"
                  fill
                  unoptimized
                  sizes="(max-width: 1023px) 100vw, 38vw"
                  className="object-cover object-[74%_26%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-b from-brand-100/80 via-transparent to-transparent lg:bg-linear-to-r lg:from-surface-sky lg:via-surface-sky/45 lg:to-transparent"
                />
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
