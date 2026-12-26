import type { ReactNode } from "react";

import { GopuramIllustration } from "@/components/brand/tamil-nadu-skyline";
import { cn } from "@/utils/cn";

interface HeroMediaProps {
  /** The student image (usually next/image with `fill` or fixed size). */
  children: ReactNode;
  /** Show the gopuram line drawing behind the image (default true). */
  showLandmark?: boolean;
  className?: string;
}

/**
 * Right-hand hero composition: a soft-blue sky panel with the reference's
 * large arc on its left edge, a subtle gopuram drawing, and the student
 * image anchored to the bottom.
 */
export function HeroMedia({ children, showLandmark = true, className }: HeroMediaProps) {
  return (
    <div className={cn("relative isolate aspect-hero w-full", className)}>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-br from-brand-200 via-surface-sky to-brand-100 mask-hero-arc"
      />
      {showLandmark ? (
        <GopuramIllustration className="absolute right-0 bottom-0 -z-10 h-[92%] w-auto text-brand-500/40" />
      ) : null}
      <div className="relative h-full w-full">{children}</div>
    </div>
  );
}
