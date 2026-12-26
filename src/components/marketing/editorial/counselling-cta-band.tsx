import type { ReactNode } from "react";

import { TamilNaduSkyline } from "@/components/brand/tamil-nadu-skyline";
import { cn } from "@/utils/cn";

import { MotionReveal } from "./motion-reveal";

interface CounsellingCtaBandProps {
  heading: string;
  description?: string;
  actions: ReactNode;
  variant?: "navy" | "sky";
  className?: string;
}

export function CounsellingCtaBand({
  heading,
  description,
  actions,
  variant = "navy",
  className,
}: CounsellingCtaBandProps) {
  const isNavy = variant === "navy";

  return (
    <MotionReveal className={cn("container-site py-8 sm:py-12", className)}>
      <div
        className={cn(
          "relative isolate overflow-hidden rounded-banner px-6 py-8 shadow-panel sm:px-10 sm:py-11 lg:px-12",
          isNavy
            ? "bg-linear-to-r from-navy-deep via-brand-900 to-brand-700 text-ink-inverse"
            : "border border-brand-200 bg-linear-to-r from-surface-sky via-surface to-brand-50 text-ink-strong",
        )}
      >
        <TamilNaduSkyline
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-16 sm:h-24",
            isNavy ? "text-skyline/35" : "text-brand-200/60",
          )}
        />

        <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2
              className={cn(
                "text-xl leading-tight font-bold sm:text-2xl lg:text-[1.75rem]",
                isNavy ? "text-ink-inverse" : "text-navy",
              )}
            >
              {heading}
            </h2>
            {description ? (
              <p
                className={cn(
                  "mt-2 text-sm leading-relaxed sm:text-base",
                  isNavy ? "text-ink-inverse-muted" : "text-ink-muted",
                )}
              >
                {description}
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-3">{actions}</div>
        </div>
      </div>
    </MotionReveal>
  );
}
