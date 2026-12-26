import { ArrowRight, GraduationCap } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { TamilNaduSkyline } from "@/components/brand/tamil-nadu-skyline";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

interface AdmissionCtaProps {
  /** White first line, e.g. "Take the Next Step Towards". */
  lead: string;
  /** Large yellow phrase, e.g. "Your Dream Career". */
  highlight: string;
  description?: string;
  action?: { label: string; href: string; disabled?: boolean };
  /** Custom interactive action button (e.g. an Apply Enquiry dialog trigger). */
  actionNode?: ReactNode;
  /**
   * Right-hand imagery. Defaults to an illustrated placeholder (graduation
   * cap over the skyline) until approved graduation photography is supplied.
   */
  media?: ReactNode;
  headingLevel?: "h2" | "h3";
  className?: string;
}

/** Wide navy banner with a yellow highlighted phrase and a yellow Apply Now button. */
export function AdmissionCta({
  lead,
  highlight,
  description,
  action,
  actionNode,
  media,
  headingLevel: Heading = "h2",
  className,
}: AdmissionCtaProps) {
  return (
    <section
      id="apply"
      className={cn(
        "relative isolate flex h-full flex-col justify-center overflow-hidden rounded-banner bg-surface-navy",
        className,
      )}
    >
      {/* Imagery layer: full-bleed, faded into navy on the left so text stays readable. */}
      <div aria-hidden={media ? undefined : true} className="absolute inset-0 -z-10">
        {media ?? (
          <div className="absolute inset-0 bg-linear-to-br from-brand-800 via-brand-700 to-brand-500">
            <GraduationCap
              className="absolute top-8 right-[8%] hidden size-28 text-accent sm:block lg:size-32"
              strokeWidth={1.25}
            />
            <TamilNaduSkyline className="absolute inset-x-0 bottom-0 h-20 text-brand-200/50 sm:h-24" />
          </div>
        )}
        <div className="absolute inset-0 bg-linear-to-r from-surface-navy via-surface-navy/85 to-surface-navy/0" />
      </div>
      <div className="flex max-w-xl flex-col items-start gap-4 p-6 pb-10 sm:p-10 sm:pb-12 lg:p-12">
        <Heading className="flex flex-col gap-1">
          <span className="text-lg font-semibold text-ink-inverse sm:text-2xl">{lead}</span>{" "}
          <span className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold tracking-tight text-accent">
            {highlight}
          </span>
        </Heading>
        {description ? (
          <p className="text-base text-ink-inverse-muted sm:text-lg">{description}</p>
        ) : null}
        {actionNode ? (
          actionNode
        ) : action ? (
          action.disabled ? (
            <Button disabled variant="accent" size="lg" className="mt-2">
              {action.label}
              <ArrowRight aria-hidden="true" />
            </Button>
          ) : (
            <Button asChild variant="accent" size="lg" className="mt-2">
              <Link href={action.href}>
                {action.label}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          )
        ) : null}
      </div>
    </section>
  );
}
