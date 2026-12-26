"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/utils/cn";

interface ScrollRowProps {
  /** Accessible name for the scrolling region, e.g. "Universities". */
  label: string;
  children: ReactNode;
  className?: string;
  /** Classes for the scrolling track (gap, padding). */
  trackClassName?: string;
}

/**
 * Horizontal, touch-friendly carousel (university logos, course cards).
 *
 * - Native scrolling with scroll-snap: swipe on touch, shift+wheel or
 *   trackpad on desktop, and arrow keys once the region is focused.
 * - Prev/next buttons (from md up) scroll by one viewport of the track and
 *   are disabled at either end.
 * - Content stays in the DOM and in reading order, so it is fully available
 *   to screen readers and search engines. No autoplay.
 *
 * Children should be <li> elements.
 */
export function ScrollRow({ label, children, className, trackClassName }: ScrollRowProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(update);
    observer?.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      observer?.disconnect();
    };
  }, [update]);

  const scrollBy = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: reduce ? "auto" : "smooth" });
  };

  const arrowClass =
    "absolute top-1/2 z-raised hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-ink-strong shadow-card transition-opacity hover:text-primary disabled:pointer-events-none disabled:opacity-0 md:inline-flex";

  return (
    <div className={cn("relative min-w-0", className)}>
      <button
        type="button"
        aria-label={`Scroll ${label} left`}
        className={cn(arrowClass, "left-0")}
        onClick={() => scrollBy(-1)}
        disabled={!canPrev}
      >
        <ArrowLeft aria-hidden="true" className="size-5" />
      </button>
      <ul
        ref={trackRef}
        role="list"
        aria-label={label}
        tabIndex={0}
        className={cn(
          "scrollbar-none flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth motion-reduce:scroll-auto",
          "focus-visible:outline-offset-4 md:mx-14",
          trackClassName,
        )}
      >
        {children}
      </ul>
      <button
        type="button"
        aria-label={`Scroll ${label} right`}
        className={cn(arrowClass, "right-0")}
        onClick={() => scrollBy(1)}
        disabled={!canNext}
      >
        <ArrowRight aria-hidden="true" className="size-5" />
      </button>
    </div>
  );
}
