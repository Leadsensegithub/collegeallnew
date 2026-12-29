import type { ComponentProps } from "react";

import { cn } from "@/utils/cn";

/** Loading placeholder. Decorative: wrap groups in an element with role="status". */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(
        "rounded-control bg-[linear-gradient(90deg,var(--color-brand-100)_0%,var(--color-brand-50)_45%,var(--color-brand-100)_90%)] bg-[length:200%_100%] opacity-80 animate-skeleton-shimmer motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}
