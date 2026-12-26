import type { LucideIcon } from "lucide-react";

import { cn } from "@/utils/cn";

interface PlaceholderMediaProps {
  icon: LucideIcon;
  /** Visible caption, e.g. "Course image needed". Keeps placeholders honest. */
  label?: string;
  className?: string;
}

/**
 * Stand-in for an image that has not been supplied or approved yet.
 * Clearly looks like a placeholder; never presented as real photography.
 */
export function PlaceholderMedia({
  icon: Icon,
  label = "Image placeholder",
  className,
}: PlaceholderMediaProps) {
  return (
    <div
      data-slot="placeholder-media"
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center gap-2 bg-linear-to-br from-brand-100 via-surface-sky to-surface text-primary",
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-10 opacity-80" strokeWidth={1.75} />
      <span className="rounded-full bg-surface/80 px-2.5 py-0.5 text-xs font-medium text-ink-muted">
        {label}
      </span>
    </div>
  );
}
