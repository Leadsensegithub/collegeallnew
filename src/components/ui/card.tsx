import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/utils/cn";

/**
 * White elevated surface. `interactive` adds the hover lift used by course
 * cards; `panel` is the larger rounded container of the university carousel.
 */
export const cardVariants = cva("bg-surface text-ink", {
  variants: {
    variant: {
      elevated: "rounded-card shadow-card",
      interactive:
        "rounded-card shadow-card transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-card-hover focus-within:shadow-card-hover",
      outline: "rounded-card border border-border",
      panel: "rounded-panel shadow-panel",
      sky: "rounded-card bg-surface-sky",
    },
  },
  defaultVariants: { variant: "elevated" },
});

export type CardProps = ComponentProps<"div"> & VariantProps<typeof cardVariants>;

export function Card({ className, variant, ...props }: CardProps) {
  return <div data-slot="card" className={cn(cardVariants({ variant }), className)} {...props} />;
}

export function CardBody({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-body" className={cn("p-5", className)} {...props} />;
}

export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3 data-slot="card-title" className={cn("text-h3 text-ink-strong", className)} {...props} />
  );
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn("text-sm text-ink-muted", className)}
      {...props}
    />
  );
}
