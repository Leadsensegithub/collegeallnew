import type { LucideIcon } from "lucide-react";

import { IconCircle } from "@/components/ui/icon-circle";
import { cn } from "@/utils/cn";

export interface Benefit {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: "accent" | "primary" | "success" | "white";
}

interface BenefitCardProps extends Benefit {
  headingLevel?: "h3" | "h4";
  className?: string;
}

/** Circular icon, bold title and short centred description. */
export function BenefitCard({
  title,
  description,
  icon,
  tone,
  headingLevel: Heading = "h3",
  className,
}: BenefitCardProps) {
  return (
    <div className={cn("flex flex-col items-center gap-3 px-2 text-center sm:px-4", className)}>
      <IconCircle icon={icon} tone={tone} size="lg" />
      <Heading className="text-base font-semibold text-ink-strong sm:text-lg">{title}</Heading>
      <p className="max-w-[15rem] text-xs text-ink-muted sm:text-sm">{description}</p>
    </div>
  );
}

interface BenefitsRowProps {
  benefits: readonly Benefit[];
  headingLevel?: "h3" | "h4";
  className?: string;
}

/**
 * Benefits laid out responsively: 1–2 columns on mobile/tablet,
 * 4 columns with vertical separators from lg.
 */
export function BenefitsRow({ benefits, headingLevel, className }: BenefitsRowProps) {
  return (
    <ul
      className={cn(
        "grid grid-cols-1 gap-x-3 gap-y-8 min-[360px]:grid-cols-2 sm:gap-x-4 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-divider",
        className,
      )}
    >
      {benefits.map((benefit) => (
        <li key={benefit.title} className="flex justify-center">
          <BenefitCard {...benefit} {...(headingLevel ? { headingLevel } : {})} />
        </li>
      ))}
    </ul>
  );
}
