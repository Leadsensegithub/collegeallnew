import type { ComponentProps } from "react";

import { cn } from "@/utils/cn";

/** Loading placeholder. Decorative: wrap groups in an element with role="status". */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-control bg-brand-100/70 motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}
