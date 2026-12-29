"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import type { UniversityStudentStory } from "../types";

interface UniversityStudentStoriesCarouselProps {
  readonly stories: readonly UniversityStudentStory[];
  readonly headerCopy: ReactNode;
}

const AVATAR_TONES = [
  {
    background: "linear-gradient(135deg, #1a6df0, #0a4bbd)",
    color: "#ffffff",
  },
  {
    background: "linear-gradient(135deg, #ffc22a, #e59f00)",
    color: "#3d2b00",
  },
  {
    background: "linear-gradient(135deg, #0f9b63, #0a7a4d)",
    color: "#ffffff",
  },
] as const;

function getStudentInitials(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "S";
  if (words.length === 1) return words[0]!.slice(0, 2).toUpperCase();
  return `${words[0]!.charAt(0)}${words[1]!.charAt(0)}`.toUpperCase();
}

function StudentAvatar({
  story,
  index,
}: {
  readonly story: UniversityStudentStory;
  readonly index: number;
}) {
  const [imageError, setImageError] = useState(false);
  const photoUrl = story.photoUrl?.trim();
  const showPhoto = Boolean(photoUrl && !imageError);

  if (showPhoto && photoUrl) {
    return (
      <Image
        src={photoUrl}
        alt={story.name}
        width={40}
        height={40}
        loading="lazy"
        sizes="40px"
        onError={() => setImageError(true)}
        className="uss-avatar-img"
      />
    );
  }

  const tone = AVATAR_TONES[index % AVATAR_TONES.length] ?? AVATAR_TONES[0];
  return (
    <span
      aria-hidden="true"
      style={{ background: tone.background, color: tone.color }}
      className="uss-avatar-initials"
    >
      {getStudentInitials(story.name)}
    </span>
  );
}

function QuoteMarkIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="uss-quote-svg">
      <path
        d="M10.2 6.5H5.8C4.8 6.5 4 7.3 4 8.3V12.5C4 13.5 4.8 14.3 5.8 14.3H8.2C8.1 15.8 7.2 16.9 5.5 17.5C5.1 17.7 4.9 18.2 5.1 18.6C5.3 19 5.8 19.2 6.2 19C9.3 17.8 10.8 15.5 10.8 12.1V8.3C10.8 7.3 10.5 6.5 10.2 6.5ZM19.4 6.5H15C14 6.5 13.2 7.3 13.2 8.3V12.5C13.2 13.5 14 14.3 15 14.3H17.4C17.3 15.8 16.4 16.9 14.7 17.5C14.3 17.7 14.1 18.2 14.3 18.6C14.5 19 15 19.2 15.4 19C18.5 17.8 20 15.5 20 12.1V8.3C20 7.3 19.7 6.5 19.4 6.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function UniversityStudentStoriesCarousel({
  stories,
  headerCopy,
}: UniversityStudentStoriesCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [hasOverflow, setHasOverflow] = useState(false);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const syncScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const overflowing = maxScroll > 2;
    setHasOverflow(overflowing);
    setCanScrollPrev(track.scrollLeft > 2);
    setCanScrollNext(track.scrollLeft < maxScroll - 2);

    if (stories.length <= 1 || maxScroll <= 0) {
      setActiveIndex(0);
      return;
    }

    const firstCard = track.firstElementChild as HTMLElement | null;
    const computedGap = Number.parseFloat(getComputedStyle(track).columnGap || "20") || 20;
    const stepWidth = firstCard
      ? firstCard.offsetWidth + computedGap
      : maxScroll / (stories.length - 1);

    if (track.scrollLeft >= maxScroll - 2) {
      setActiveIndex(stories.length - 1);
      return;
    }

    const nextIndex = Math.min(
      stories.length - 1,
      Math.max(0, Math.round(track.scrollLeft / stepWidth)),
    );
    setActiveIndex(nextIndex);
  }, [stories.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    syncScrollState();

    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(syncScrollState);
    observer.observe(track);
    return () => observer.disconnect();
  }, [syncScrollState]);

  function getScrollBehavior(): ScrollBehavior {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return "auto";
    }
    return "smooth";
  }

  function handleStepScroll(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const computedGap = Number.parseFloat(getComputedStyle(track).columnGap || "20") || 20;
    const stepWidth = firstCard ? firstCard.offsetWidth + computedGap : 372;

    track.scrollBy({
      left: direction * stepWidth,
      behavior: getScrollBehavior(),
    });
  }

  function scrollToStory(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement | undefined;
    if (!card) return;
    card.scrollIntoView({
      behavior: getScrollBehavior(),
      block: "nearest",
      inline: "start",
    });
    setActiveIndex(index);
  }

  return (
    <>
      <div className="uss-header-row">
        {headerCopy}

        {hasOverflow ? (
          <div className="uss-arrows">
            <button
              type="button"
              aria-label="Previous stories"
              disabled={!canScrollPrev}
              onClick={() => handleStepScroll(-1)}
              className="uss-arrow-btn"
            >
              <ArrowLeft aria-hidden="true" size={18} strokeWidth={2.2} />
            </button>
            <button
              type="button"
              aria-label="Next stories"
              disabled={!canScrollNext}
              onClick={() => handleStepScroll(1)}
              className="uss-arrow-btn"
            >
              <ArrowRight aria-hidden="true" size={18} strokeWidth={2.2} />
            </button>
          </div>
        ) : null}
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-label="Student stories"
        onScroll={syncScrollState}
        className="uss-track"
      >
        {stories.map((story, index) => (
          <article key={`${story.name}-${story.programme}`} className="uss-card">
            <span className="uss-quote-tile">
              <QuoteMarkIcon />
            </span>

            <p className="uss-quote">{story.quote}</p>

            <div className="uss-author">
              <StudentAvatar story={story} index={index} />
              <div className="uss-author-meta">
                <p className="uss-name">{story.name}</p>
                <p className="uss-programme">{story.programme}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {stories.length > 3 ? (
        <div role="tablist" aria-label="Student story pages" className="uss-dots">
          {stories.map((story, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={`${story.name}-dot-${index}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View student story ${index + 1}: ${story.name}`}
                onClick={() => scrollToStory(index)}
                className={isActive ? "uss-dot is-active" : "uss-dot"}
              />
            );
          })}
        </div>
      ) : null}
    </>
  );
}
