"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import { Dialog as SheetPrimitive } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/utils/cn";

/**
 * Slide-in panel (mobile navigation, filters). Built on Radix Dialog, so it
 * has the same focus trap, Escape handling and focus return as Dialog.
 */
export const Sheet = SheetPrimitive.Root;
export const SheetTrigger = SheetPrimitive.Trigger;
export const SheetClose = SheetPrimitive.Close;

const sheetVariants = cva(
  "fixed inset-y-0 z-modal flex h-dvh flex-col bg-surface shadow-panel outline-none",
  {
    variants: {
      side: {
        right:
          "right-0 data-[state=open]:animate-sheet-in-right data-[state=closed]:animate-sheet-out-right",
        left: "left-0 data-[state=open]:animate-sheet-in-left data-[state=closed]:animate-sheet-out-left",
      },
      size: {
        default: "w-[min(22rem,88vw)]",
        full: "inset-x-0 w-screen max-w-none",
      },
    },
    defaultVariants: { side: "right", size: "default" },
  },
);

export function SheetContent({
  className,
  children,
  side,
  size,
  hideCloseButton = false,
  closeLabel = "Close menu",
  ...props
}: ComponentProps<typeof SheetPrimitive.Content> &
  VariantProps<typeof sheetVariants> & { closeLabel?: string; hideCloseButton?: boolean }) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Overlay
        data-slot="sheet-overlay"
        className="fixed inset-0 z-overlay bg-navy-deep/60 data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in"
      />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        className={cn(sheetVariants({ side, size }), className)}
        {...props}
      >
        {children}
        {hideCloseButton ? null : (
          <SheetPrimitive.Close
            className="absolute top-3 right-3 inline-flex size-10 items-center justify-center rounded-full text-ink-muted hover:bg-surface-sky hover:text-ink-strong"
            aria-label={closeLabel}
          >
            <X aria-hidden="true" className="size-5" />
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  );
}

export function SheetTitle({ className, ...props }: ComponentProps<typeof SheetPrimitive.Title>) {
  return <SheetPrimitive.Title className={cn("text-h3 text-ink-strong", className)} {...props} />;
}

export function SheetDescription({
  className,
  ...props
}: ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description className={cn("text-sm text-ink-muted", className)} {...props} />
  );
}
