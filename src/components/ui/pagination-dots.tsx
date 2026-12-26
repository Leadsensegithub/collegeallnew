"use client";

import { cn } from "@/utils/cn";

interface PaginationDotsProps {
  count: number;
  current: number;
  onSelect: (index: number) => void;
  /** Used in each dot's accessible name: "Show testimonial 2 of 4". */
  itemLabel?: string;
  variant?: "dot" | "pill";
  className?: string;
}

/**
 * Dot pagination (testimonial slider). Each dot is a real button with an
 * accessible name; the active one is marked with aria-current. Dots are
 * small visually but have a 24px hit area.
 */
export function PaginationDots({
  count,
  current,
  onSelect,
  itemLabel = "item",
  variant = "dot",
  className,
}: PaginationDotsProps) {
  if (count < 2) return null;
  const isPill = variant === "pill";
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      {Array.from({ length: count }, (_, index) => {
        const active = index === current;
        return (
          <button
            key={index}
            type="button"
            aria-label={`Show ${itemLabel} ${index + 1} of ${count}`}
            aria-current={active ? "true" : undefined}
            onClick={() => onSelect(index)}
            className={cn(
              "group inline-flex h-6 items-center justify-center rounded-full",
              isPill ? "min-w-6 px-0.5" : "size-6",
            )}
          >
            <span
              aria-hidden="true"
              className={
                isPill
                  ? cn(
                      "block h-2 rounded-full transition-all duration-200 motion-reduce:transition-none",
                      active
                        ? "w-6 bg-[#0b57d0]"
                        : "w-2 bg-[#cfdcf5] group-hover:bg-[#9bb3eb]",
                    )
                  : cn(
                      "block size-2.5 rounded-full transition-colors",
                      active ? "bg-primary" : "bg-border-strong group-hover:bg-brand-300",
                    )
              }
            />
          </button>
        );
      })}
    </div>
  );
}
