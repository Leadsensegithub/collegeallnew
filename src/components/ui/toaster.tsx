"use client";

import { Toaster as SonnerToaster, type ToasterProps } from "sonner";

/**
 * App-wide toast outlet. Render once per layout that needs toasts, then call
 * `toast("...")` / `toast.success("...")` from `sonner` in client code.
 * Toasts are announced politely to screen readers by Sonner.
 */
export function Toaster(props: ToasterProps) {
  return (
    <SonnerToaster
      position="top-center"
      closeButton
      toastOptions={{
        classNames: {
          toast: "rounded-card! border-border! font-sans! text-ink! shadow-card!",
          description: "text-ink-muted!",
        },
      }}
      {...props}
    />
  );
}
