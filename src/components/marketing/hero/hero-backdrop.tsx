import { cn } from "@/utils/cn";

/**
 * Decorative background for a hero section: a pale-blue wash fading to white
 * and one faint arc. Place as the first child of a `relative isolate` section.
 */
export function HeroBackdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      <div className="absolute inset-0 bg-linear-to-b from-surface-sky via-surface-page to-surface" />
      <div className="absolute -top-1/3 -right-1/4 aspect-square w-[70%] rounded-full border-[3rem] border-brand-100/60" />
    </div>
  );
}
