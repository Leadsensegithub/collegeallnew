import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/utils/cn";

/**
 * Pill-shaped buttons, as used throughout the reference:
 * - primary: royal blue (Apply Now, Search)
 * - navy: dark navy (View All Universities)
 * - accent: yellow with navy text (Explore Benefits, CTA Apply Now)
 * - outline / ghost / link: secondary actions
 *
 * Use `asChild` to render a link with button styling:
 *   <Button asChild><Link href="/apply/">Apply Now</Link></Button>
 */
export const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap",
    "transition-[background-color,color,box-shadow,transform] duration-150",
    "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-500",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-button hover:bg-primary-hover active:translate-y-px",
        navy: "bg-navy text-ink-inverse hover:bg-brand-800 active:translate-y-px",
        accent: "bg-accent text-accent-foreground hover:bg-accent-hover active:translate-y-px",
        outline:
          "border border-border-strong bg-surface text-ink-strong hover:border-primary hover:text-primary",
        ghost: "text-ink-strong hover:bg-surface-sky",
        link: "rounded-none px-0 text-primary underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-sm [&_svg]:size-4",
        md: "h-11 px-6 text-[0.9375rem] [&_svg]:size-4",
        lg: "h-13 px-8 text-base [&_svg]:size-5",
        "icon-sm": "size-9 [&_svg]:size-4",
        icon: "size-11 [&_svg]:size-5",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto" }],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export function Button({ className, variant, size, asChild = false, type, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      // Native buttons default to type="button" so they never submit forms by accident.
      {...(asChild ? {} : { type: type ?? "button" })}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
