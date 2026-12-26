import { Fragment } from "react";

import { cn } from "@/utils/cn";

interface HeroEyebrowProps {
  /** Words separated by dots, e.g. ["Dream", "Study", "Achieve"]. */
  items: readonly string[];
  className?: string;
}

/** Small uppercase line above the hero title, ending in a short blue rule. */
export function HeroEyebrow({ items, className }: HeroEyebrowProps) {
  return (
    <p className={cn("flex items-center gap-3 text-eyebrow text-ink-strong uppercase", className)}>
      <span>
        {items.map((item, index) => (
          <Fragment key={item}>
            {index > 0 ? (
              <span aria-hidden="true" className="mx-2">
                •
              </span>
            ) : null}
            {item}
          </Fragment>
        ))}
      </span>
      <span aria-hidden="true" className="h-0.5 w-16 bg-primary/60 sm:w-24" />
    </p>
  );
}
