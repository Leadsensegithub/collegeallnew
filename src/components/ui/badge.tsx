import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/utils/cn";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold [&_svg]:size-3.5",
  {
    variants: {
      variant: {
        primary: "bg-brand-100 text-brand-800",
        navy: "bg-navy text-ink-inverse",
        accent: "bg-accent-soft text-brand-900",
        success: "bg-success-soft text-success-strong",
        neutral: "bg-surface-page text-ink-muted ring-1 ring-border",
        /** Marks development-only sample content. */
        dev: "bg-warning-soft text-brand-900 ring-1 ring-accent",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

export type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
