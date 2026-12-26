import type { ComponentProps } from "react";

import { cn } from "@/utils/cn";

/**
 * Shared look for text-like controls. Error state is driven by
 * `aria-invalid`, so styling and assistive technology always agree.
 */
export const controlClassName = cn(
  "w-full rounded-control border border-border-strong bg-surface px-4 text-base text-ink",
  "placeholder:text-ink-subtle",
  "transition-[border-color,box-shadow] duration-150",
  "hover:border-brand-300",
  "focus-visible:border-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-100",
  "disabled:cursor-not-allowed disabled:bg-surface-page disabled:text-ink-subtle",
  "aria-invalid:border-danger aria-invalid:focus-visible:ring-danger-soft",
);

export type InputProps = ComponentProps<"input">;

export function Input({ className, type = "text", ...props }: InputProps) {
  return (
    <input
      data-slot="input"
      type={type}
      className={cn(controlClassName, "h-12", className)}
      {...props}
    />
  );
}
