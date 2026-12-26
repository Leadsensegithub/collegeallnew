"use client";

import { Headset } from "lucide-react";

import { ApplyEnquiryDialog } from "@/features/home/components/apply-enquiry-dialog";

interface CounsellingBannerProps {
  courseOptions: readonly string[];
}

export function CounsellingBanner({ courseOptions: _courseOptions }: CounsellingBannerProps) {
  return (
    <section
      id="course-counselling"
      aria-labelledby="counselling-banner-title"
      className="container-site pt-4 pb-12 sm:pt-6 sm:pb-14"
    >
      <div className="relative isolate overflow-hidden rounded-banner bg-linear-to-r from-navy-deep via-brand-900 to-brand-700 px-6 py-8 shadow-panel sm:px-10 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-10 size-72 rounded-full bg-brand-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-12 size-56 rounded-full bg-accent/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4 sm:items-center sm:gap-5">
            <span className="hidden size-13 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-accent sm:flex">
              <Headset aria-hidden="true" className="size-7" />
            </span>
            <div>
              <h2
                id="counselling-banner-title"
                className="text-xl leading-tight font-bold text-ink-inverse sm:text-2xl lg:text-[1.75rem]"
              >
                Not sure which course to choose?
              </h2>
              <p className="mt-1.5 text-sm text-ink-inverse-muted sm:text-base">
                Get free guidance from our expert counsellors.
              </p>
            </div>
          </div>

          <ApplyEnquiryDialog
            triggerLabel="Talk to a Counsellor"
            triggerVariant="accent"
            triggerSize="lg"
            triggerLeadingIcon="headset"
            triggerClassName="shrink-0 px-7 font-bold shadow-button"
            placement="courses_counselling_banner"
          />
        </div>
      </div>
    </section>
  );
}
