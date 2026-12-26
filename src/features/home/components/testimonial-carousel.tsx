"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useId, useRef, useState, type TouchEvent } from "react";

import { PaginationDots } from "@/components/ui/pagination-dots";

import type { HomepageTestimonialItem } from "../data/homepage-sections-data";
import "./home-end-mobile.css";

interface TestimonialCarouselProps {
  testimonials: readonly HomepageTestimonialItem[];
}

function getVisibleCardsCount(viewportWidth: number): number {
  if (viewportWidth >= 640) return 2;
  return 1;
}

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  if (words.length === 1) return words[0]!.slice(0, 2).toUpperCase();
  return `${words[0]![0]!}${words[words.length - 1]![0]!}`.toUpperCase();
}

const STAR_POINTS =
  "12,2 15.1,8.6 22,9.3 16.8,14 18.4,21 12,17.4 5.6,21 7.2,14 2,9.3 8.9,8.6";

const DECORATIVE_QUOTE_PATH =
  "M10 28c0-8 4-13 11-15l1.4 3.2C18 18 16.4 20 16.2 23H22v13H10zM28 28c0-8 4-13 11-15l1.4 3.2C36 18 34.4 20 34.2 23H40v13H28z";

function getValidRating(rating: number | undefined): number | null {
  if (typeof rating !== "number" || !Number.isFinite(rating)) return null;
  if (rating < 1 || rating > 5) return null;
  return rating;
}

function StarRating({ rating }: { rating: number }) {
  const uid = useId();
  const scaled = Math.round(rating * 100);
  const whole = Math.floor(scaled / 100);
  const fracHundredths = scaled % 100;
  const hasHalf = fracHundredths >= 25 && fracHundredths <= 74;
  const fullCount = fracHundredths >= 75 ? Math.min(5, whole + 1) : whole;
  const formatted = rating.toFixed(1);

  return (
    <div className="tcar-rating" role="img" aria-label={`Rated ${formatted} out of 5`}>
      <div className="tcar-stars" aria-hidden="true">
        {Array.from({ length: 5 }, (_, idx) => {
          const state =
            idx < fullCount ? "full" : hasHalf && idx === fullCount ? "half" : "empty";
          const gradId = `${uid}-grad-${idx}`;
          const clipId = `${uid}-clip-${idx}`;

          return (
            <svg
              key={idx}
              width={16}
              height={16}
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              {state !== "empty" ? (
                <defs>
                  <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffd45a" />
                    <stop offset="100%" stopColor="#ffab12" />
                  </linearGradient>
                  {state === "half" ? (
                    <clipPath id={clipId}>
                      <rect x="0" y="0" width="12" height="24" />
                    </clipPath>
                  ) : null}
                </defs>
              ) : null}

              {state === "full" ? (
                <polygon
                  points={STAR_POINTS}
                  fill={`url(#${gradId})`}
                  stroke="#e0980a"
                  strokeWidth={0.6}
                  strokeLinejoin="round"
                />
              ) : state === "half" ? (
                <>
                  <polygon
                    points={STAR_POINTS}
                    fill="rgba(255,255,255,0.18)"
                    stroke="rgba(255,255,255,0.25)"
                    strokeWidth={0.6}
                    strokeLinejoin="round"
                  />
                  <polygon
                    points={STAR_POINTS}
                    fill={`url(#${gradId})`}
                    stroke="#e0980a"
                    strokeWidth={0.6}
                    strokeLinejoin="round"
                    clipPath={`url(#${clipId})`}
                  />
                </>
              ) : (
                <polygon
                  points={STAR_POINTS}
                  fill="rgba(255,255,255,0.18)"
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth={0.6}
                  strokeLinejoin="round"
                />
              )}
            </svg>
          );
        })}
      </div>
      <span className="tcar-rating-num">{formatted}</span>
    </div>
  );
}

function TestimonialCard({ item }: { item: HomepageTestimonialItem }) {
  const validRating = getValidRating(item.rating);

  return (
    <article className="tcar-card">
      <svg
        className="tcar-bg-quote"
        width={64}
        height={64}
        viewBox="0 0 48 48"
        aria-hidden="true"
        focusable="false"
      >
        <path d={DECORATIVE_QUOTE_PATH} fill="rgba(255, 255, 255, 0.07)" />
      </svg>

      <div className="tcar-body">
        <div className={validRating !== null ? "tcar-top" : "tcar-top is-no-rating"}>
          {validRating !== null ? <StarRating rating={validRating} /> : null}
          <span className="tcar-prog-chip">{item.programme}</span>
        </div>

        <blockquote className="tcar-quote">{item.quote}</blockquote>
      </div>

      <footer className="tcar-footer">
        <div aria-hidden="true" className="tcar-avatar">
          {getInitials(item.name)}
        </div>
        <div className="tcar-author-meta">
          <p className="tcar-name">{item.name}</p>
          {item.role ? <p className="tcar-role">{item.role}</p> : null}
        </div>
      </footer>
    </article>
  );
}

/**
 * Responsive testimonial carousel displaying 2 cards on desktop/tablet
 * and 1 on mobile, with arrow controls, pagination dots, and touch swipe support.
 */
export function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [cardsPerView, setCardsPerView] = useState<number>(2);
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [mobileActiveIdx, setMobileActiveIdx] = useState<number>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const touchStartXRef = useRef<number | null>(null);
  const mobileTrackRef = useRef<HTMLUListElement | null>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const syncViewportCount = () => {
      const nextCount = getVisibleCardsCount(window.innerWidth);
      setCardsPerView(nextCount);
    };

    syncViewportCount();
    window.addEventListener("resize", syncViewportCount, { passive: true });
    return () => window.removeEventListener("resize", syncViewportCount);
  }, []);

  useEffect(() => {
    const track = mobileTrackRef.current;
    if (!track) return;

    let rafId = 0;

    const updateActiveSlide = () => {
      rafId = 0;
      const children = Array.from(track.children) as HTMLElement[];
      if (children.length === 0) return;

      const trackLeft = track.scrollLeft + 16;
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;

      children.forEach((child, idx) => {
        const dist = Math.abs(child.offsetLeft - trackLeft);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setMobileActiveIdx(closestIdx);
    };

    const handleScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateActiveSlide);
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", handleScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [testimonials.length]);

  const scrollMobileToSlide = (targetIdx: number) => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const slide = track.children[targetIdx] as HTMLElement | undefined;
    if (!slide) return;
    setMobileActiveIdx(targetIdx);
    track.scrollTo({
      left: Math.max(0, slide.offsetLeft - 16),
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  const totalPages = Math.max(1, Math.ceil(testimonials.length / cardsPerView));
  const safePageIndex = Math.min(pageIndex, totalPages - 1);
  const startIdx = safePageIndex * cardsPerView;
  const visibleItems = testimonials.slice(startIdx, startIdx + cardsPerView);

  const goToPage = (nextPage: number, moveDirection: 1 | -1) => {
    setDirection(moveDirection);
    setPageIndex(((nextPage % totalPages) + totalPages) % totalPages);
  };

  const handlePrevious = () => goToPage(safePageIndex - 1, -1);
  const handleNext = () => goToPage(safePageIndex + 1, 1);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    if (startX === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (endX === undefined) return;
    const deltaX = endX - startX;
    if (Math.abs(deltaX) < 40) return;
    if (deltaX < 0) {
      handleNext();
    } else {
      handlePrevious();
    }
  };

  return (
    <div className="mt-7 sm:mt-9">
      <div className="m-tcar-desktop-only mx-auto max-w-[990px]">
        <div
          className="relative flex items-center gap-3 lg:gap-4"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            onClick={handlePrevious}
            aria-label="Previous testimonials"
            className="hidden size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#dbe6fa] bg-white text-[#0b57d0] shadow-[0_6px_14px_rgba(10,40,120,0.08)] transition-colors hover:bg-[#f4f7fd] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0b57d0] sm:inline-flex"
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
          </button>

          <div className="min-w-0 flex-1 overflow-hidden px-2 pt-3 pb-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul
                key={`page-${safePageIndex}-${cardsPerView}`}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: direction > 0 ? 24 : -24 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: direction > 0 ? -24 : 24 }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                }
                aria-live="polite"
                className="tcar-grid"
              >
                {visibleItems.map((item) => (
                  <li key={item.id} className="h-full">
                    <TestimonialCard item={item} />
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonials"
            className="hidden size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#dbe6fa] bg-white text-[#0b57d0] shadow-[0_6px_14px_rgba(10,40,120,0.08)] transition-colors hover:bg-[#f4f7fd] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0b57d0] sm:inline-flex"
          >
            <ChevronRight aria-hidden="true" className="size-4" />
          </button>
        </div>

        {/* Pagination Dots + Mobile Prev/Next Touch Controls */}
        <div className="mt-0 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrevious}
            aria-label="Previous testimonial slide"
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#dbe6fa] bg-white text-[#0b57d0] shadow-[0_6px_14px_rgba(10,40,120,0.08)] hover:bg-[#f4f7fd] sm:hidden"
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
          </button>

          <PaginationDots
            count={totalPages}
            current={safePageIndex}
            onSelect={(index) => goToPage(index, index >= safePageIndex ? 1 : -1)}
            itemLabel="testimonial group"
            variant="pill"
            className="justify-center"
          />

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial slide"
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#dbe6fa] bg-white text-[#0b57d0] shadow-[0_6px_14px_rgba(10,40,120,0.08)] hover:bg-[#f4f7fd] sm:hidden"
          >
            <ChevronRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>

      {/* Mobile Scroll-Snap Testimonials Track */}
      <div className="m-tcar-mobile-only">
        <ul ref={mobileTrackRef} className="m-tcar-track" aria-label="Student testimonials">
          {testimonials.map((item) => (
            <li key={`mobile-${item.id}`} className="m-tcar-slide">
              <TestimonialCard item={item} />
            </li>
          ))}
        </ul>

        <div className="m-tcar-controls">
          <button
            type="button"
            onClick={() =>
              scrollMobileToSlide((mobileActiveIdx - 1 + testimonials.length) % testimonials.length)
            }
            aria-label="Previous testimonial slide"
            className="m-tcar-arrow-btn"
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
          </button>

          <div className="m-tcar-dots" role="tablist" aria-label="Choose testimonial slide">
            {testimonials.map((item, idx) => {
              const isActive = idx === mobileActiveIdx;
              return (
                <button
                  key={`dot-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View testimonial ${idx + 1} of ${testimonials.length}`}
                  onClick={() => scrollMobileToSlide(idx)}
                  className={isActive ? "m-tcar-dot-btn is-active" : "m-tcar-dot-btn"}
                >
                  <span className="m-tcar-dot-pill" />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollMobileToSlide((mobileActiveIdx + 1) % testimonials.length)}
            aria-label="Next testimonial slide"
            className="m-tcar-arrow-btn"
          >
            <ChevronRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
