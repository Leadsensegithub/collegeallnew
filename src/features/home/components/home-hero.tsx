"use client";

import { ArrowRight, ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type TouchEvent,
} from "react";

import { getOptimizedSrcSets } from "@/lib/optimized-image-manifest";
import { GopuramIllustration } from "@/components/brand/tamil-nadu-skyline";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

import {
  DEFAULT_SLIDE_DURATION_MS,
  HERO_SLIDES,
  VIDEO_DEFAULT_DURATION_MS,
  VIDEO_SLIDE_FALLBACK_MS,
  type HeroSlide,
} from "../data/hero-slides";
import "./home-hero.css";

const SWIPE_THRESHOLD_PX = 40;

const emptySubscribe = () => () => {};

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeVisibility(callback: () => void): () => void {
  if (typeof document === "undefined") return () => {};
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function getVisibilitySnapshot(): boolean {
  if (typeof document === "undefined") return false;
  return document.visibilityState === "hidden";
}

function HeroBottomWave() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 110"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-12 w-full sm:h-16 lg:h-22"
    >
      <path
        d="M0,26 Q720,92 1440,18 L1440,110 L0,110 Z"
        className="text-accent"
        fill="currentColor"
      />
      <path
        d="M0,40 Q720,104 1440,34 L1440,110 L0,110 Z"
        className="text-primary"
        fill="currentColor"
      />
      <path
        d="M0,74 Q720,106 1440,68 L1440,110 L0,110 Z"
        className="text-white"
        fill="currentColor"
      />
    </svg>
  );
}

function DefaultHeroSlide({ isActive }: { isActive: boolean }) {
  const desktopBanner = getOptimizedSrcSets("/images/home/banner-n-hd.webp");
  const mobileTeam = getOptimizedSrcSets("/images/home/Ls-group-t-hd.webp");

  return (
    <div className="relative isolate overflow-hidden bg-surface-sky pt-20 sm:pt-24 lg:flex lg:h-full lg:flex-col lg:justify-center lg:pt-header">
      {/* Mobile, tablet & 1024px sky-blue campus backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-2 overflow-hidden bg-linear-to-b from-surface via-brand-100/80 to-brand-500/85 xl:hidden"
      >
        <div className="absolute -right-8 bottom-8 opacity-18 sm:right-2 sm:bottom-10 lg:right-[6%] lg:bottom-12">
          <GopuramIllustration className="h-56 w-auto text-brand-700 sm:h-72 lg:h-80" />
        </div>
      </div>

      {/* Soft airy wash for header & left-column legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden bg-linear-to-r from-white/88 via-white/38 to-transparent xl:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-44 bg-linear-to-b from-white/90 via-white/55 to-transparent lg:h-28 lg:from-white/80 lg:via-white/35"
      />

      <div className="relative z-10 container-site grid items-end gap-2 sm:gap-4 lg:h-full lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] lg:gap-4 lg:pl-11 xl:static xl:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] xl:gap-8 xl:pl-12">
        {/* Value proposition & primary CTA (centered on mobile/tablet, vertically centered left-aligned on desktop) */}
        <div className="relative z-10 flex flex-col items-center gap-3 pb-1 text-center sm:gap-4 sm:pb-2 lg:items-start lg:self-center lg:py-8 lg:text-left xl:py-10">
          <p className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-brand-200 bg-white/95 px-3 py-1 text-xs shadow-xs sm:px-3.5 sm:py-1.5 sm:text-sm">
            <GraduationCap aria-hidden="true" className="size-4 shrink-0 text-primary" />

            <span className="font-medium text-ink-strong">
              <strong className="font-bold text-primary">15,000+</strong> Admissions Across India
            </span>
          </p>

          <h1 className="text-[clamp(1.5rem,5.4vw,2.75rem)] leading-[1.12] font-bold tracking-tight text-ink-strong lg:text-[clamp(1.5rem,2.3vw,2.35rem)]">
            <span className="block">Find the right university.</span>

            <span className="mt-0.5 block text-[#E53945]">
              Choose the{" "}
              <span className="relative inline-block whitespace-nowrap">
                right course.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 14"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-x-0 -bottom-1.5 h-2.5 w-full text-accent sm:-bottom-2 sm:h-3"
                >
                  <path
                    d="M3 10.5C68 3.2 162 2.4 257 6.5"
                    stroke="currentColor"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p className="mt-1 max-w-md text-sm leading-relaxed font-medium text-ink-muted sm:text-base lg:max-w-[24rem] lg:text-[1rem] xl:max-w-[26rem]">
            Take the next step towards your future with expert guidance and personalised
            counselling.
          </p>

          <Button asChild variant="accent" size="lg" className="mt-1 rounded-full px-7 shadow-sm">
            <Link href="/courses/" tabIndex={isActive ? undefined : -1}>
              Explore Courses <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {/* Single art-directed <picture> ensures eager LCP loading with ZERO competing downloads:
            - xl+ renders banner-n.webp full-bleed across the hero root
            - <xl renders Ls-group-t.webp cleanly inside column 2 below/beside CTA */}
        <div className="relative -mx-2 flex items-end justify-center overflow-visible pt-1 pb-5 sm:mx-0 sm:pb-7 lg:mx-0 lg:justify-end lg:self-end lg:pt-0 lg:pb-10 xl:contents">
          <picture className="block w-full max-w-[30rem] sm:max-w-[38rem] lg:max-w-none xl:contents">
            {/* Serve high-quality WebP srcSet directly for these detailed group photographs
                so HiDPI/desktop displays always receive full native 1920w / 1280w clarity
                (exact original bytes at native width, zero generational blur). */}
            <source
              media="(min-width: 1280px)"
              type="image/webp"
              srcSet={desktopBanner.webpSrcSet ?? desktopBanner.fallbackSrc}
              sizes="100vw"
            />
            {mobileTeam.webpSrcSet ? (
              <source
                type="image/webp"
                srcSet={mobileTeam.webpSrcSet}
                sizes="(max-width: 1023px) 100vw, 55vw"
              />
            ) : null}
            <img
              src={mobileTeam.fallbackSrc}
              width={1600}
              height={573}
              sizes="(max-width: 1023px) 100vw, 55vw"
              alt="CollegeAll admissions counsellors and student guidance team"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-auto w-full object-contain object-bottom drop-shadow-[0_10px_22px_rgba(8,36,92,0.16)] xl:pointer-events-none xl:absolute xl:inset-0 xl:-z-2 xl:h-full xl:w-full xl:object-cover xl:object-right-bottom xl:drop-shadow-none"
            />
          </picture>
        </div>

        {/* Desktop spacer column matching banner-n.webp composition (xl+) */}
        <div className="hidden xl:block xl:pb-12" />
      </div>

      <HeroBottomWave />
    </div>
  );
}

interface VideoDimensions {
  readonly width: number;
  readonly height: number;
}

interface VideoHeroSlideProps {
  slide: Extract<HeroSlide, { kind: "video" }>;
  isActive: boolean;
  mounted: boolean;
  heroInView: boolean;
  reducedMotion: boolean;
  isErrored: boolean;
  resolvedDimensions?: VideoDimensions | undefined;
  setVideoRef: (el: HTMLVideoElement | null) => void;
  onLoadedMetadata: (el: HTMLVideoElement) => void;
  onPlaying: (el: HTMLVideoElement) => void;
  onError: () => void;
}

function VideoHeroSlide({
  slide,
  isActive,
  mounted,
  heroInView,
  reducedMotion,
  isErrored,
  resolvedDimensions,
  setVideoRef,
  onLoadedMetadata,
  onPlaying,
  onError,
}: VideoHeroSlideProps) {
  const leadSplit = slide.titleLead.match(/^(.*?)(\s+for your)$/i);
  const mobileAspect = resolvedDimensions
    ? `${resolvedDimensions.width} / ${resolvedDimensions.height}`
    : "16 / 9";
  const shouldAttachSource = mounted && isActive && heroInView && !reducedMotion && !isErrored;

  return (
    <div className="relative flex w-full flex-col overflow-hidden bg-[#0a1230] pt-header-mobile lg:block lg:h-full lg:w-full lg:pt-0">
      {/* Video layer: full 16:9 scene on mobile; full-bleed cover on lg+ */}
      <div
        className="relative aspect-video w-full shrink-0 overflow-hidden bg-[#0a1230] lg:absolute lg:inset-0 lg:aspect-auto! lg:h-[560px] lg:w-full"
        style={{ aspectRatio: mobileAspect } as CSSProperties}
      >
        {/* Lightweight poster stays visible immediately and acts as fallback on error / reduced motion */}
        {slide.poster ? (
          <Image
            src={slide.poster}
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className="block h-full w-full object-contain lg:object-cover lg:object-center"
          />
        ) : null}

        {mounted && !isErrored ? (
          <video
            ref={setVideoRef}
            muted
            playsInline
            autoPlay={shouldAttachSource}
            loop
            preload={shouldAttachSource ? "metadata" : "none"}
            width={resolvedDimensions?.width}
            height={resolvedDimensions?.height}
            poster={slide.poster}
            src={shouldAttachSource ? slide.video : undefined}
            aria-hidden="true"
            onLoadedMetadata={(event) => onLoadedMetadata(event.currentTarget)}
            onPlaying={(event) => onPlaying(event.currentTarget)}
            onError={onError}
            className="relative block h-auto w-full object-contain lg:absolute lg:inset-0 lg:h-full lg:w-full lg:object-cover lg:object-center"
          />
        ) : null}

        {/* Mobile bottom 28px blend into #0a1230 text panel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[28px] bg-linear-to-b from-transparent to-[#0a1230] lg:hidden"
        />

        {/* Desktop bottom legibility gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(8,14,40,0)_50%,rgba(8,14,40,0.72)_100%)] lg:block"
        />
      </div>

      {/* Text + CTAs overlay (compact panel below video on <lg; bottom-aligned above stats card overlap on lg+) */}
      <div className="hero-video-overlay relative z-10 px-[18px] pt-[12px] pb-[12px] lg:pointer-events-none lg:absolute lg:inset-x-[58px] lg:flex lg:items-end lg:justify-between lg:gap-8 lg:p-0">
        <div className="lg:pointer-events-auto lg:max-w-[560px] lg:min-w-0 lg:flex-1">
          <p className="inline-flex items-center gap-[7px] text-[8.5px] font-bold tracking-[1.5px] text-[#ffb347] uppercase lg:gap-2.5 lg:text-[10.5px] lg:tracking-[2px]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-[14px] bg-[#ffb347] lg:w-[18px]"
            />
            <span>{slide.eyebrow}</span>
          </p>

          <h2 className="mt-[6px] text-[15.5px] leading-[1.35] font-bold tracking-normal text-white lg:mt-2.5 lg:text-[38px] lg:leading-[1.1] lg:font-extrabold lg:tracking-[-1px] lg:[text-shadow:0_2px_12px_rgba(0,0,0,0.35)]">
            {leadSplit ? (
              <>
                {leadSplit[1]}
                <span className="hidden lg:inline">
                  <br />
                  {leadSplit[2]!.trim()}{" "}
                </span>
                <span className="lg:hidden">{leadSplit[2]} </span>
                <span className="inline text-[#ff9a1f]">{slide.titleAccent}</span>
              </>
            ) : (
              <>
                {slide.titleLead}{" "}
                <span className="inline text-[#ff9a1f] lg:block">{slide.titleAccent}</span>
              </>
            )}
          </h2>

          {slide.subline ? (
            <p className="hidden lg:mt-[9px] lg:block lg:text-[12.5px] lg:leading-[1.5] lg:text-white/85 lg:[text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">
              {slide.subline}
            </p>
          ) : null}
        </div>

        <div className="mt-[11px] flex items-center gap-[8px] lg:pointer-events-auto lg:mt-0 lg:shrink-0 lg:gap-[12px]">
          <Link
            href={slide.primary.href}
            tabIndex={isActive ? undefined : -1}
            className="flex-1 rounded-[9px] bg-[#f2891a] px-[6px] py-[10px] text-center text-[12px] font-bold whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#e07b10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc22a] lg:flex-initial lg:rounded-[8px] lg:px-[22px] lg:py-[12px] lg:text-[13.5px] lg:font-semibold"
          >
            {slide.primary.label}
          </Link>

          <Link
            href={slide.secondary.href}
            tabIndex={isActive ? undefined : -1}
            className="flex-1 rounded-[9px] border border-white/40 bg-white/8 px-[6px] py-[10px] text-center text-[12px] font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc22a] lg:flex-initial lg:rounded-[8px] lg:border-white/45 lg:bg-white/10 lg:px-[22px] lg:py-[12px] lg:text-[13.5px]"
          >
            {slide.secondary.label}
          </Link>
        </div>

        {/* Reserves exact 10px top gap + 3px dot bar height inside the 12px-padded mobile panel */}
        <div aria-hidden="true" className="mt-[10px] h-[3px] lg:hidden" />
      </div>
    </div>
  );
}

export function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dotRestartKey, setDotRestartKey] = useState(0);
  const [heroInView, setHeroInView] = useState(true);
  const [erroredSlideIds, setErroredSlideIds] = useState<Readonly<Record<string, boolean>>>({});
  const [slideDurationsMs, setSlideDurationsMs] = useState<Readonly<Record<string, number>>>({});
  const [slideDimensions, setSlideDimensions] = useState<Readonly<Record<string, VideoDimensions>>>(
    {},
  );

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );
  const isDocumentHidden = useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    () => false,
  );

  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const videoAdvanceTimerRef = useRef<number | null>(null);
  const videoSafetyTimerRef = useRef<number | null>(null);
  const lastActivatedIndexRef = useRef<number>(-1);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0]!;
  const isPaused = isDocumentHidden || reducedMotion || !heroInView;
  const isAutoplaying = !isPaused;
  const activeDurationMs =
    activeSlide.kind === "default"
      ? DEFAULT_SLIDE_DURATION_MS
      : (slideDurationsMs[activeSlide.id] ?? VIDEO_DEFAULT_DURATION_MS);

  const recordVideoMetadata = useCallback((slideId: string, video: HTMLVideoElement) => {
    if (Number.isFinite(video.duration) && video.duration > 0) {
      const nextMs = Math.round(video.duration * 1000) + 300;
      setSlideDurationsMs((prev) =>
        prev[slideId] === nextMs ? prev : { ...prev, [slideId]: nextMs },
      );
    }
    if (video.videoWidth > 0 && video.videoHeight > 0) {
      const nextWidth = video.videoWidth;
      const nextHeight = video.videoHeight;
      setSlideDimensions((prev) => {
        const current = prev[slideId];
        if (current && current.width === nextWidth && current.height === nextHeight) {
          return prev;
        }
        return { ...prev, [slideId]: { width: nextWidth, height: nextHeight } };
      });
    }
  }, []);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (slideCount <= 1) return;
      const wrapped = ((nextIndex % slideCount) + slideCount) % slideCount;
      setActiveIndex(wrapped);
    },
    [slideCount],
  );

  const goPrev = useCallback(() => goToSlide(activeIndex - 1), [activeIndex, goToSlide]);
  const goNext = useCallback(() => goToSlide(activeIndex + 1), [activeIndex, goToSlide]);

  // Pause hero video playback whenever the hero scrolls out of the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setHeroInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Synchronize video playback state with active slide, tab visibility, and reduced motion (never hover)
  useEffect(() => {
    if (!mounted) return;
    const enteringNewSlide = lastActivatedIndexRef.current !== activeIndex;
    lastActivatedIndexRef.current = activeIndex;

    HERO_SLIDES.forEach((slide, index) => {
      const video = videoRefs.current[index];
      if (!video || slide.kind !== "video") return;

      if (index !== activeIndex) {
        video.pause();
        return;
      }

      if (enteringNewSlide) {
        try {
          video.currentTime = 0;
        } catch {
          // Ignore seek errors before metadata is ready
        }
        if (Number.isFinite(video.duration) && video.duration > 0) {
          recordVideoMetadata(slide.id, video);
        }
      }

      video.muted = true;
      video.defaultMuted = true;

      if (isPaused || erroredSlideIds[slide.id]) {
        video.pause();
        return;
      }

      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Autoplay rejected; timers handle advancing the slide
        });
      }
    });
  }, [activeIndex, erroredSlideIds, isPaused, mounted, recordVideoMetadata]);

  // Restart dot keyframe & video when tab returns to visible
  useEffect(() => {
    if (!mounted) return;
    const onVisibleRestart = () => {
      if (document.visibilityState === "visible") {
        const currentVideo = videoRefs.current[activeIndex];
        if (currentVideo) {
          try {
            currentVideo.currentTime = 0;
          } catch {
            // Ignore seek errors before metadata is ready
          }
        }
        setDotRestartKey((prev) => prev + 1);
      }
    };
    document.addEventListener("visibilitychange", onVisibleRestart);
    return () => document.removeEventListener("visibilitychange", onVisibleRestart);
  }, [activeIndex, mounted]);

  // Auto-advance timer: 6s on default slide; duration + 300ms (12s fallback) + 20s safety net on looping video
  useEffect(() => {
    if (videoAdvanceTimerRef.current !== null) {
      window.clearTimeout(videoAdvanceTimerRef.current);
      videoAdvanceTimerRef.current = null;
    }
    if (videoSafetyTimerRef.current !== null) {
      window.clearTimeout(videoSafetyTimerRef.current);
      videoSafetyTimerRef.current = null;
    }

    if (!mounted || slideCount <= 1 || isPaused) return;

    if (activeSlide.kind === "default") {
      videoAdvanceTimerRef.current = window.setTimeout(goNext, DEFAULT_SLIDE_DURATION_MS);
    } else {
      const durationMs = slideDurationsMs[activeSlide.id] ?? VIDEO_DEFAULT_DURATION_MS;
      videoAdvanceTimerRef.current = window.setTimeout(goNext, durationMs);
      videoSafetyTimerRef.current = window.setTimeout(goNext, VIDEO_SLIDE_FALLBACK_MS);
    }

    return () => {
      if (videoAdvanceTimerRef.current !== null) {
        window.clearTimeout(videoAdvanceTimerRef.current);
        videoAdvanceTimerRef.current = null;
      }
      if (videoSafetyTimerRef.current !== null) {
        window.clearTimeout(videoSafetyTimerRef.current);
        videoSafetyTimerRef.current = null;
      }
    };
  }, [activeIndex, activeSlide, goNext, isPaused, mounted, slideCount, slideDurationsMs]);

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    const target = event.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable)
    ) {
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  }

  return (
    <section
      ref={sectionRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured highlights"
      aria-live={isAutoplaying ? "off" : "polite"}
      tabIndex={-1}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative w-full overflow-x-clip focus:outline-none",
        activeSlide.kind === "video" && "bg-white pb-[32px] sm:pb-[44px] lg:bg-transparent lg:pb-0",
      )}
    >
      <div className="relative w-full">
        <div className="hero-stage relative w-full overflow-hidden">
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${slideCount}`}
                aria-hidden={!isActive}
                className={cn(
                  "hero-slide-layer w-full",
                  isActive
                    ? "is-active pointer-events-auto visible relative z-10 opacity-100"
                    : "pointer-events-none invisible absolute inset-0 z-0 overflow-hidden opacity-0",
                )}
              >
                {slide.kind === "default" ? (
                  <DefaultHeroSlide isActive={isActive} />
                ) : (
                  <VideoHeroSlide
                    slide={slide}
                    isActive={isActive}
                    mounted={mounted}
                    heroInView={heroInView}
                    reducedMotion={reducedMotion}
                    isErrored={Boolean(erroredSlideIds[slide.id])}
                    resolvedDimensions={slideDimensions[slide.id]}
                    setVideoRef={(el) => {
                      videoRefs.current[index] = el;
                    }}
                    onLoadedMetadata={(el) => recordVideoMetadata(slide.id, el)}
                    onPlaying={(el) => recordVideoMetadata(slide.id, el)}
                    onError={() => {
                      setErroredSlideIds((prev) =>
                        prev[slide.id] ? prev : { ...prev, [slide.id]: true },
                      );
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop Previous / Next Arrows (lg and up) */}
        {slideCount > 1 ? (
          <>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={goPrev}
              className="absolute top-1/2 left-1.5 z-30 hidden size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-[rgba(10,18,48,0.6)] text-white backdrop-blur-xs transition-colors duration-150 hover:bg-[rgba(10,18,48,0.85)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc22a] lg:inline-flex"
            >
              <ChevronLeft aria-hidden="true" className="size-4.5" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={goNext}
              className="absolute top-1/2 right-3 z-30 hidden size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-[rgba(10,18,48,0.6)] text-white backdrop-blur-xs transition-colors duration-150 hover:bg-[rgba(10,18,48,0.85)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc22a] lg:inline-flex"
            >
              <ChevronRight aria-hidden="true" className="size-4.5" />
            </button>

            {/* Pagination Dots */}
            <div
              className={cn(
                "hero-dots-wrap z-30 flex items-center gap-2",
                activeSlide.kind === "video"
                  ? "absolute bottom-[1.5px] left-1/2 -translate-x-1/2"
                  : "absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[rgba(10,18,48,0.65)] px-3 py-1 backdrop-blur-xs",
              )}
            >
              {HERO_SLIDES.map((slide, index) => {
                const isDotActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={isDotActive ? "true" : undefined}
                    onClick={() => goToSlide(index)}
                    className="inline-flex h-6 cursor-pointer items-center justify-center rounded-full px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc22a]"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "relative block h-[3px] overflow-hidden rounded-full transition-[width] duration-200 motion-reduce:transition-none",
                        isDotActive
                          ? "w-[22px] bg-[rgba(255,255,255,0.35)]"
                          : "w-[7px] bg-[rgba(255,255,255,0.35)]",
                      )}
                    >
                      {isDotActive ? (
                        <span
                          key={`${slide.id}-${activeDurationMs}-${dotRestartKey}`}
                          className="hero-dot-fill block h-full w-full bg-white"
                          style={
                            reducedMotion
                              ? { transform: "scaleX(1)" }
                              : {
                                  animationDuration: `${activeDurationMs}ms`,
                                  animationPlayState: isPaused ? "paused" : "running",
                                }
                          }
                        />
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
