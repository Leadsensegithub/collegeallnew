import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/utils/cn";

/**
 * Circular icon background from the "Why choose" row (yellow trophy, blue
 * people, green shield) and the small square course icons. Decorative:
 * always pair with a visible text label.
 */
export const iconCircleVariants = cva("inline-flex shrink-0 items-center justify-center", {
  variants: {
    tone: {
      accent: "bg-accent-soft text-accent-hover",
      primary: "bg-brand-100 text-primary",
      success: "bg-surface text-success shadow-card",
      solid: "bg-primary text-primary-foreground",
      white: "bg-surface text-primary shadow-card",
    },
    size: {
      sm: "size-7 rounded-lg [&_svg]:size-4",
      md: "size-12 rounded-full [&_svg]:size-6",
      lg: "size-18 rounded-full [&_svg]:size-9",
    },
  },
  defaultVariants: { tone: "primary", size: "md" },
});

interface IconCircleProps extends VariantProps<typeof iconCircleVariants> {
  icon: LucideIcon;
  className?: string;
}

export function IconCircle({ icon: Icon, tone, size, className }: IconCircleProps) {
  return (
    <span aria-hidden="true" className={cn(iconCircleVariants({ tone, size }), className)}>
      <Icon strokeWidth={2.25} />
    </span>
  );
}
