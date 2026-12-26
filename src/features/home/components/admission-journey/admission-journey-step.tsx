"use client";

import { Check } from "lucide-react";
import { type RefObject, useEffect, useRef, useState } from "react";

import { ADMISSION_JOURNEY_ENDPOINTS, type AdmissionStageMedia } from "./admission-journey-data";

interface EndpointBadgeProps {
  kind: "start" | "finish";
  ringRef?: RefObject<HTMLSpanElement | null>;
}

/**
 * Tracks whether the element is on the mobile layout (<1024px) and has
 * approached the viewport so desktop never downloads mobile media and
 * off-screen animations defer until scrolled near.
 */
function useMobileNearViewport(ref: RefObject<HTMLElement | null>): boolean {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const mqMobile =
      typeof window.matchMedia === "function" ? window.matchMedia("(max-width: 1023px)") : null;
    if (mqMobile && !mqMobile.matches) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => setShouldLoad(true), 0);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "250px 0px" },
    );

    observer.observe(el);

    const handleChange = () => {
      if (mqMobile?.matches) {
        observer.observe(el);
      }
    };
    mqMobile?.addEventListener("change", handleChange);

    return () => {
      observer.disconnect();
      mqMobile?.removeEventListener("change", handleChange);
    };
  }, [ref]);

  return shouldLoad;
}

/**
 * Visibility-triggered muted looping MP4 video with reduced-motion guard.
 */
function AdmissionStepVideo({ media }: { media: AdmissionStageMedia }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const shouldLoad = useMobileNearViewport(containerRef);

  useEffect(() => {
    if (!shouldLoad) return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    const pauseSafely = () => {
      try {
        video.pause();
      } catch {
        // Ignore pause errors in non-media environments
      }
    };

    const playSafely = () => {
      video.muted = true;
      video.defaultMuted = true;
      try {
        const result = video.play();
        if (result && typeof result.catch === "function") {
          result.catch(() => {});
        }
      } catch {
        // Ignore autoplay promise/DOM errors
      }
    };

    const mqReduced =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    const disableForReducedMotion = () => {
      pauseSafely();
    };

    if (mqReduced?.matches) {
      disableForReducedMotion();
      return;
    }

    // Start paused and begin playback only when at least 30% visible.
    pauseSafely();

    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    let isVisibleEnough = false;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (mqReduced?.matches) {
            disableForReducedMotion();
            return;
          }
          if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
            isVisibleEnough = true;
            playSafely();
          } else if (!entry.isIntersecting) {
            isVisibleEnough = false;
            pauseSafely();
          }
        }
      },
      { threshold: [0, 0.3] },
    );

    observer.observe(video);

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        disableForReducedMotion();
        observer.disconnect();
      } else if (isVisibleEnough) {
        playSafely();
      }
    };

    mqReduced?.addEventListener("change", handleReducedMotionChange);

    return () => {
      observer.disconnect();
      mqReduced?.removeEventListener("change", handleReducedMotionChange);
      pauseSafely();
    };
  }, [shouldLoad]);

  return (
    <div ref={containerRef} className="step-media">
      {shouldLoad ? (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={media.poster}
          aria-hidden="true"
        >
          <source src={media.src} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}

/**
 * Renders an admission journey step animation (looping MP4 for step 1 or animated WebP for steps 2–6).
 */
export function AdmissionStepMedia({ media }: { media: AdmissionStageMedia }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldLoad = useMobileNearViewport(containerRef);

  if (media.kind === "gif") {
    return (
      <div ref={containerRef} className="step-media">
        {shouldLoad ? (
          /* Native <img> preserves animated WebP frames without static optimization */
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={media.src}
            alt={media.alt}
            width={media.width}
            height={media.height}
            loading="lazy"
            decoding="async"
          />
        ) : null}
      </div>
    );
  }

  return <AdmissionStepVideo media={media} />;
}

/**
 * Circular START (royal blue gradient + Flag) or FINISH (gold + navy Graduation/Check pill) badge.
 */
export function JourneyEndpointBadge({ kind, ringRef }: EndpointBadgeProps) {
  const config = ADMISSION_JOURNEY_ENDPOINTS[kind];
  const Icon = config.icon;

  if (kind === "start") {
    return (
      <div aria-label={config.accessibleLabel} className="aj-endpoint-start">
        <Icon aria-hidden="true" className="aj-endpoint-start-icon" strokeWidth={2.2} />
        <span className="aj-endpoint-start-label">{config.label}</span>
      </div>
    );
  }

  return (
    <div aria-label={config.accessibleLabel} className="aj-endpoint-finish">
      <span ref={ringRef} aria-hidden="true" className="aj-finish-ring" />
      <span className="aj-endpoint-finish-label">{config.label}</span>
      <span className="aj-finish-pill">
        <Icon aria-hidden="true" className="size-3.5" strokeWidth={2.2} />
        <Check aria-hidden="true" className="size-3" strokeWidth={3} />
      </span>
    </div>
  );
}
