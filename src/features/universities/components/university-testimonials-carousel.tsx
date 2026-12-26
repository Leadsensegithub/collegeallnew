"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

interface UniversityTestimonialsCarouselProps {
  readonly count: number;
  readonly children: ReactNode;
}

/**
 * Minimal client island managing active pagination dots for the mobile scroll-snap
 * testimonials carousel. Desktop renders all cards in a multi-column flex layout.
 */
export function UniversityTestimonialsCarousel({
  count,
  children,
}: UniversityTestimonialsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const syncActiveFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track || count <= 1) return;

    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 12 : 312;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

    if (maxScroll > 0 && track.scrollLeft >= maxScroll - 8) {
      setActiveIndex(count - 1);
      return;
    }

    const nextIndex = Math.round(track.scrollLeft / step);
    const clamped = Math.max(0, Math.min(count - 1, nextIndex));
    setActiveIndex((prev) => (prev === clamped ? prev : clamped));
  }, [count]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || count <= 1 || typeof IntersectionObserver === "undefined") return;

    const cards = Array.from(track.children).filter(
      (node): node is HTMLElement => node instanceof HTMLElement,
    );
    if (cards.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestIndex = -1;
        let bestRatio = 0;

        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            const idx = cards.indexOf(entry.target as HTMLElement);
            if (idx !== -1) {
              bestRatio = entry.intersectionRatio;
              bestIndex = idx;
            }
          }
        }

        if (bestIndex !== -1 && bestRatio >= 0.55) {
          setActiveIndex((prev) => (prev === bestIndex ? prev : bestIndex));
        }
      },
      {
        root: track,
        threshold: [0.55, 0.8],
      },
    );

    for (const card of cards) {
      observer.observe(card);
    }

    return () => observer.disconnect();
  }, [count]);

  const scrollToSlide = (index: number) => {
    const track = trackRef.current;
    if (!track) return;

    const targetCard = track.children.item(index) as HTMLElement | null;
    if (!targetCard) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    track.scrollTo({
      left: Math.max(0, targetCard.offsetLeft),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    setActiveIndex(index);
  };

  return (
    <>
      <div
        ref={trackRef}
        onScroll={syncActiveFromScroll}
        className="utest-track"
      >
        {children}
      </div>

      {count > 1 ? (
        <div role="tablist" aria-label="Student testimonials pagination" className="utest-dots">
          {Array.from({ length: count }, (_, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show testimonial ${idx + 1} of ${count}`}
                onClick={() => scrollToSlide(idx)}
                className={isActive ? "utest-dot is-active" : "utest-dot"}
              />
            );
          })}
        </div>
      ) : null}
    </>
  );
}
