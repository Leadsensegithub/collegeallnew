"use client";

import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  GraduationCap,
  Laptop,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { cn } from "@/utils/cn";

export interface SuggestedCourseItem {
  readonly id: string;
  readonly href: string;
  readonly level: string;
  readonly title: string;
  readonly universityName: string;
  readonly universityShortName: string;
  readonly learningMode: string;
  readonly duration: string;
  readonly coverImage?: string | undefined;
  readonly logoImage?: string | undefined;
}

interface CourseSuggestedCarouselProps {
  readonly heading: string;
  readonly subtitle: string;
  readonly items: readonly SuggestedCourseItem[];
  readonly emptyMessage?: string | undefined;
}

function SuggestedCardMedia({ item }: { readonly item: SuggestedCourseItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed && item.coverImage) {
    return (
      <div className="cb-sug-card-media is-cover">
        <Image
          src={item.coverImage}
          alt={item.universityName}
          fill
          unoptimized
          sizes="120px"
          className="cb-sug-card-cover-img"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  if (!imgFailed && item.logoImage) {
    return (
      <div className="cb-sug-card-media is-logo">
        <Image
          src={item.logoImage}
          alt={`${item.universityName} logo`}
          fill
          unoptimized
          sizes="64px"
          className="cb-sug-card-logo-img"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  const initials = item.universityShortName
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 3)
    .toUpperCase();

  return (
    <div aria-hidden="true" className="cb-sug-card-media is-fallback">
      <span>{initials}</span>
    </div>
  );
}

export function CourseSuggestedCarousel({
  heading,
  subtitle,
  items,
  emptyMessage = "No other matching programmes are currently listed.",
}: CourseSuggestedCarouselProps) {
  const headingId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  const pageCount = Math.max(1, Math.ceil(items.length / visibleCount));

  useEffect(() => {
    function updateVisibleCount() {
      if (window.innerWidth >= 1024) {
        setVisibleCount(3);
      } else if (window.innerWidth >= 640) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    }

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const safeActiveIndex = Math.min(activeIndex, pageCount - 1);

  const handleScrollSync = useCallback(() => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = el.scrollLeft / maxScroll;
    const nextIdx = Math.min(pageCount - 1, Math.max(0, Math.round(ratio * (pageCount - 1))));
    setActiveIndex(nextIdx);
  }, [pageCount]);

  function scrollToPage(pageIdx: number) {
    const clamped = Math.min(pageCount - 1, Math.max(0, pageIdx));
    setActiveIndex(clamped);
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const targetLeft = pageCount <= 1 ? 0 : (clamped / (pageCount - 1)) * maxScroll;
    el.scrollTo({ left: targetLeft, behavior: "smooth" });
  }

  return (
    <section aria-labelledby={headingId} className="cb-sug-section">
      <div className="cb-sug-inner">
        {items.length === 0 ? (
          <div className="cb-sug-empty">
            <div className="cb-sug-intro">
              <span className="cb-sug-eyebrow">
                <span aria-hidden="true" className="cb-sug-eyebrow-dot" />
                <span>SUGGESTED COURSES</span>
              </span>
              <h2 id={headingId} className="cb-sug-heading">
                {heading}
              </h2>
              <p className="cb-sug-sub">{emptyMessage}</p>
            </div>
            <Link href="/courses/" className="cb-sug-empty-btn">
              <span>Explore All Courses</span>
              <ArrowRight aria-hidden="true" size={15} strokeWidth={2.2} />
            </Link>
          </div>
        ) : (
          <div className="cb-sug-layout">
            {/* Left column: Eyebrow, Heading, Subtitle + Cap accent */}
            <div className="cb-sug-intro">
              <span className="cb-sug-eyebrow">
                <span aria-hidden="true" className="cb-sug-eyebrow-dot" />
                <span>SUGGESTED COURSES</span>
              </span>
              <h2 id={headingId} className="cb-sug-heading">
                {heading}
              </h2>
              <p className="cb-sug-sub">{subtitle}</p>
              <div aria-hidden="true" className="cb-sug-cap-decor">
                <GraduationCap size={34} strokeWidth={1.65} />
              </div>
            </div>

            {/* Right column: Horizontal Carousel + Controls */}
            <div className="cb-sug-carousel">
              <div
                ref={trackRef}
                role="region"
                aria-roledescription="carousel"
                aria-label="Suggested courses"
                onScroll={handleScrollSync}
                className="cb-sug-viewport"
              >
                <div className="cb-sug-track">
                  {items.map((item) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      className="cb-sug-card"
                    >
                      <div className="cb-sug-card-top">
                        <span className="cb-sug-level-badge">{item.level}</span>
                      </div>

                      <div className="cb-sug-card-body">
                        <div className="cb-sug-card-copy">
                          <h3 className="cb-sug-card-title">{item.title}</h3>
                          <p className="cb-sug-card-uni">{item.universityName}</p>
                        </div>
                        <SuggestedCardMedia item={item} />
                      </div>

                      <div className="cb-sug-card-footer">
                        <div className="cb-sug-card-meta">
                          <span className="cb-sug-meta-item">
                            <Laptop aria-hidden="true" size={13} strokeWidth={2} />
                            <span>{item.learningMode}</span>
                          </span>
                          <span className="cb-sug-meta-item">
                            <Calendar aria-hidden="true" size={13} strokeWidth={2} />
                            <span>{item.duration}</span>
                          </span>
                        </div>
                        <span aria-hidden="true" className="cb-sug-card-arrow">
                          <ArrowRight size={15} strokeWidth={2.2} />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {pageCount > 1 || items.length > 1 ? (
                <div className="cb-sug-controls">
                  <div className="cb-sug-dots" role="tablist" aria-label="Course slides">
                    {Array.from({ length: pageCount }, (_, idx) => (
                      <button
                        key={`slide-${idx}`}
                        type="button"
                        role="tab"
                        aria-selected={safeActiveIndex === idx}
                        aria-label={`Show slide ${idx + 1} of ${pageCount}`}
                        onClick={() => scrollToPage(idx)}
                        className={cn(
                          "cb-sug-dot",
                          safeActiveIndex === idx && "is-active",
                        )}
                      />
                    ))}
                  </div>

                  <div className="cb-sug-nav-btns">
                    <button
                      type="button"
                      aria-label="Previous programmes"
                      disabled={safeActiveIndex <= 0}
                      onClick={() => scrollToPage(safeActiveIndex - 1)}
                      className="cb-sug-nav-btn is-prev"
                    >
                      <ArrowLeft aria-hidden="true" size={16} strokeWidth={2.2} />
                    </button>
                    <button
                      type="button"
                      aria-label="Next programmes"
                      disabled={safeActiveIndex >= pageCount - 1}
                      onClick={() => scrollToPage(safeActiveIndex + 1)}
                      className="cb-sug-nav-btn is-next"
                    >
                      <ArrowRight aria-hidden="true" size={16} strokeWidth={2.2} />
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        )}

        {/* Clean Trust Strip */}
        <ul className="cb-sug-highlights">
          <li className="cb-sug-highlight-item">
            <ShieldCheck aria-hidden="true" size={15} strokeWidth={2} />
            <span>From Other Universities</span>
          </li>
          <li className="cb-sug-highlight-item">
            <Layers aria-hidden="true" size={15} strokeWidth={2} />
            <span>Similar Specialization</span>
          </li>
          <li className="cb-sug-highlight-item">
            <Users aria-hidden="true" size={15} strokeWidth={2} />
            <span>Compare &amp; Choose</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
