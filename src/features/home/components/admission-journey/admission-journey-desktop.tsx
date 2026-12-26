"use client";

import { Check, Flag, GraduationCap } from "lucide-react";
import { type CSSProperties, type KeyboardEvent, useEffect, useId, useRef, useState } from "react";

import { ADMISSION_JOURNEY_STAGES } from "./admission-journey-data";

const DESIGN_WIDTH = 1280;
const DESIGN_HEIGHT = 636;
const DEFAULT_HEADER_HEIGHT = 56;
const STEP_DURATION_MS = 13_000;
const REVEAL_START_DELAY_MS = 1500;
const ROAD_PATH = "M56 448 L56 546 Q56 580 90 580 L1190 580 Q1224 580 1224 546 L1224 448";
const ROW_START_X = 100;
const ROW_MAX_END_X = 1170;
const DEFAULT_ACTIVE_CARD_WIDTH = 294;
const DEFAULT_COMPACT_CARD_WIDTH = 140;
const DEFAULT_CARD_GAP = 15;

const STAGE_COUNT_WORDS: Readonly<Record<number, string>> = {
  1: "one",
  2: "two",
  3: "three",
  4: "four",
  5: "five",
  6: "six",
  7: "seven",
  8: "eight",
  9: "nine",
  10: "ten",
};

function computeRowMetrics(stageCount: number): {
  readonly gap: number;
  readonly compactWidth: number;
  readonly activeWidth: number;
} {
  const count = Math.max(1, stageCount);
  const maxRowWidth = ROW_MAX_END_X - ROW_START_X;
  const gap = count > 6 ? 12 : DEFAULT_CARD_GAP;
  const inactiveCount = Math.max(0, count - 1);
  const naturalWidth =
    DEFAULT_ACTIVE_CARD_WIDTH + inactiveCount * DEFAULT_COMPACT_CARD_WIDTH + inactiveCount * gap;

  if (naturalWidth <= maxRowWidth) {
    return {
      gap,
      compactWidth: DEFAULT_COMPACT_CARD_WIDTH,
      activeWidth: DEFAULT_ACTIVE_CARD_WIDTH,
    };
  }

  const shrinkRatio =
    (maxRowWidth - inactiveCount * gap) /
    (DEFAULT_ACTIVE_CARD_WIDTH + inactiveCount * DEFAULT_COMPACT_CARD_WIDTH);
  const activeWidth = Math.floor(DEFAULT_ACTIVE_CARD_WIDTH * shrinkRatio);
  const compactWidth =
    inactiveCount > 0
      ? Math.floor((maxRowWidth - activeWidth - inactiveCount * gap) / inactiveCount)
      : DEFAULT_COMPACT_CARD_WIDTH;

  return { gap, compactWidth, activeWidth };
}

function resolveHeaderHeightPx(): number {
  if (typeof window === "undefined") return DEFAULT_HEADER_HEIGHT;
  const headerEl = document.querySelector("header");
  if (headerEl) {
    const h = headerEl.getBoundingClientRect().height;
    if (h > 0) return h;
  }
  const raw = window
    .getComputedStyle(document.documentElement)
    .getPropertyValue("--spacing-header")
    .trim();
  if (raw.endsWith("rem")) {
    const rootSize = parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
    const remVal = parseFloat(raw);
    if (!Number.isNaN(remVal)) return remVal * rootSize;
  }
  const pxVal = parseFloat(raw);
  return !Number.isNaN(pxVal) && pxVal > 0 ? pxVal : DEFAULT_HEADER_HEIGHT;
}

/**
 * Desktop Admission Journey (>= 1024px) matching Design board 69 ("Journey option F"):
 * 1280x580 auto-scaled roadmap with SVG U-road, numbered nodes, first-scroll stagger reveal,
 * and visibility-aware auto-advancing 13s-per-step playback (78s total cycle).
 */
export function AdmissionJourneyDesktop() {
  const rawMaskId = useId();
  const maskId = `aj-f-road-mask-${rawMaskId.replace(/:/g, "")}`;

  const totalStages = ADMISSION_JOURNEY_STAGES.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [started, setStarted] = useState(false);
  const [inView, setInView] = useState(false);
  const [nearViewport, setNearViewport] = useState(false);
  const [isDesktopViewport, setIsDesktopViewport] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scale, setScale] = useState(1);
  const [videoErrorStep, setVideoErrorStep] = useState<string | null>(null);
  const [restartNonce, setRestartNonce] = useState(0);

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressFillRef = useRef<HTMLSpanElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastStepRef = useRef<number>(-1);
  const lastNonceRef = useRef<number>(0);
  const stepElapsedRef = useRef<number>(0);

  const safeIndex = Math.min(Math.max(activeIndex, 0), Math.max(0, totalStages - 1));
  const activeStage = ADMISSION_JOURNEY_STAGES[safeIndex]!;

  // Compute proportional transform scale s = min(1, availableWidth / 1280, (100dvh - header - 24) / 580).
  useEffect(() => {
    const wrapperEl = wrapperRef.current;
    if (!wrapperEl) return;

    const updateScale = () => {
      const availableWidth = wrapperEl.clientWidth;
      if (availableWidth <= 0) return;
      const headerHeight = resolveHeaderHeightPx();
      const availableHeight = Math.max(240, window.innerHeight - headerHeight - 24);
      const nextScale = Math.min(1, availableWidth / DESIGN_WIDTH, availableHeight / DESIGN_HEIGHT);
      setScale(Math.round(nextScale * 10000) / 10000);
    };

    updateScale();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(updateScale);
      resizeObserver.observe(wrapperEl);
    }

    window.addEventListener("resize", updateScale, { passive: true });
    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateScale);
    };
  }, []);

  // Track reduced motion preference, document visibility, first-scroll reveal (>= 40%), and playback visibility (>= 25%).
  useEffect(() => {
    const wrapperEl = wrapperRef.current;
    if (!wrapperEl) return;

    const mqReduced =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    if (mqReduced?.matches) {
      queueMicrotask(() => {
        setReducedMotion(true);
        setRevealed(true);
        setStarted(true);
      });
    }

    const handleReducedChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
      if (event.matches) {
        setRevealed(true);
        setStarted(true);
      }
    };
    mqReduced?.addEventListener("change", handleReducedChange);

    setTabVisible(!document.hidden);
    const handleVisibilityChange = () => {
      setTabVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    let revealTimer: ReturnType<typeof setTimeout> | null = null;
    let revealObserver: IntersectionObserver | null = null;
    let playObserver: IntersectionObserver | null = null;
    let nearObserver: IntersectionObserver | null = null;

    const mqDesktop =
      typeof window.matchMedia === "function" ? window.matchMedia("(min-width: 1024px)") : null;
    queueMicrotask(() => {
      setIsDesktopViewport(mqDesktop ? mqDesktop.matches : true);
    });
    const handleDesktopChange = (event: MediaQueryListEvent) => {
      setIsDesktopViewport(event.matches);
    };
    mqDesktop?.addEventListener("change", handleDesktopChange);

    if (typeof IntersectionObserver !== "undefined") {
      nearObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setNearViewport(true);
              nearObserver?.disconnect();
              break;
            }
          }
        },
        { rootMargin: "350px 0px" },
      );
      nearObserver.observe(wrapperEl);

      if (!mqReduced?.matches) {
        revealObserver = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
                setRevealed(true);
                revealObserver?.disconnect();
                revealTimer = setTimeout(() => {
                  setStarted(true);
                }, REVEAL_START_DELAY_MS);
                break;
              }
            }
          },
          { threshold: 0.4 },
        );
        revealObserver.observe(wrapperEl);
      }

      playObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            setInView(entry.isIntersecting && entry.intersectionRatio >= 0.25);
          }
        },
        { threshold: [0, 0.25] },
      );
      playObserver.observe(wrapperEl);
    } else {
      queueMicrotask(() => {
        setRevealed(true);
        setStarted(true);
        setInView(true);
        setNearViewport(true);
      });
    }

    return () => {
      if (revealTimer !== null) clearTimeout(revealTimer);
      nearObserver?.disconnect();
      revealObserver?.disconnect();
      playObserver?.disconnect();
      mqDesktop?.removeEventListener("change", handleDesktopChange);
      mqReduced?.removeEventListener("change", handleReducedChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // Playback controller for all 6 steps (13s per step, 78s full cycle) + rAF progress bar.
  const hasVideo = activeStage.media?.kind === "video";
  const videoFailed = videoErrorStep === activeStage.number;
  const usingVideoPlayback = hasVideo && !videoFailed;
  const shouldPlay = started && inView && tabVisible && !reducedMotion;

  useEffect(() => {
    const stepChanged = lastStepRef.current !== safeIndex;
    const manuallyRestarted = lastNonceRef.current !== restartNonce;
    const isFreshEntry = stepChanged || manuallyRestarted;

    lastStepRef.current = safeIndex;
    lastNonceRef.current = restartNonce;

    const videoEl = videoRef.current;
    const fillEl = progressFillRef.current;

    if (videoEl) {
      videoEl.muted = true;
      videoEl.defaultMuted = true;
    }

    if (isFreshEntry) {
      stepElapsedRef.current = 0;
      if (fillEl) {
        fillEl.style.width = "0%";
      }
      if (videoEl) {
        try {
          videoEl.currentTime = 0;
        } catch {
          // Ignore seek errors before metadata is loaded
        }
      }
    }

    if (reducedMotion || !shouldPlay) {
      if (videoEl) {
        try {
          videoEl.pause();
        } catch {
          // Ignore pause errors
        }
      }
      return;
    }

    if (usingVideoPlayback && videoEl) {
      videoEl.muted = true;
      videoEl.defaultMuted = true;

      try {
        const playResult = videoEl.play();
        if (playResult && typeof playResult.catch === "function") {
          playResult.catch(() => {
            // Even if autoplay is blocked, the 13-second step timer continues cleanly.
          });
        }
      } catch {
        // Ignore synchronous play rejection; 13-second step timer still drives progression.
      }
    }

    let rafId = 0;
    let lastTimestamp = performance.now();

    const tickStepTimer = (now: number) => {
      const dt = Math.max(0, now - lastTimestamp);
      lastTimestamp = now;
      stepElapsedRef.current += dt;

      const pct = Math.min(100, (stepElapsedRef.current / STEP_DURATION_MS) * 100);
      if (progressFillRef.current) {
        progressFillRef.current.style.width = `${pct.toFixed(2)}%`;
      }

      if (stepElapsedRef.current >= STEP_DURATION_MS) {
        setVideoErrorStep(null);
        setActiveIndex((prev) => (prev + 1) % totalStages);
        return;
      }

      rafId = window.requestAnimationFrame(tickStepTimer);
    };

    rafId = window.requestAnimationFrame(tickStepTimer);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      if (videoEl) {
        try {
          videoEl.pause();
        } catch {
          // Ignore pause errors
        }
      }
    };
  }, [
    isDesktopViewport,
    nearViewport,
    reducedMotion,
    restartNonce,
    safeIndex,
    shouldPlay,
    totalStages,
    usingVideoPlayback,
  ]);

  const jumpToStep = (targetIndex: number) => {
    const nextIndex = Math.min(Math.max(targetIndex, 0), totalStages - 1);
    if (videoRef.current) {
      try {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      } catch {
        // Ignore cleanup seek/pause errors
      }
    }
    setRevealed(true);
    setStarted(true);
    setVideoErrorStep(null);
    setActiveIndex(nextIndex);
    setRestartNonce((n) => n + 1);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % totalStages;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + totalStages) % totalStages;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = totalStages - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    jumpToStep(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  const revealState = reducedMotion ? "revealed" : revealed ? "revealed" : "hidden";
  const stageCountWord = STAGE_COUNT_WORDS[totalStages] ?? String(totalStages);
  const rowMetrics = computeRowMetrics(totalStages);
  const rowStyle = {
    left: `${ROW_START_X}px`,
    "--aj-f-gap": `${rowMetrics.gap}px`,
    "--aj-f-compact-w": `${rowMetrics.compactWidth}px`,
    "--aj-f-active-w": `${rowMetrics.activeWidth}px`,
  } as CSSProperties;

  return (
    <div ref={wrapperRef} className="aj-desktop" data-reveal={revealState}>
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Step {safeIndex + 1} of {totalStages}: {activeStage.title}
      </div>

      <div className="aj-f-scale-wrap" style={{ height: `${Math.round(DESIGN_HEIGHT * scale)}px` }}>
        <div
          className="aj-f-canvas"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top center",
          }}
        >
          {/* Centered Header Block */}
          <div className="aj-f-header">
            <span aria-hidden="true" className="aj-f-glow" />

            <span className="aj-f-pill">
              <GraduationCap aria-hidden="true" className="aj-f-pill-icon" strokeWidth={2} />
              <span>Admission Journey</span>
            </span>

            <h2 className="aj-f-heading">
              Your <span className="aj-f-heading-accent">Admission Journey</span>
            </h2>

            <div className="aj-f-subtitle-row">
              <span aria-hidden="true" className="aj-f-subtitle-line is-left" />
              <p className="aj-f-subtitle">
                From your query to your first class, in {stageCountWord} simple steps.
              </p>
              <span aria-hidden="true" className="aj-f-subtitle-line is-right" />
            </div>
          </div>

          {/* U-Shaped SVG Road */}
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox={`0 0 ${DESIGN_WIDTH} ${DESIGN_HEIGHT}`}
            className="aj-f-road-svg"
          >
            <defs>
              <mask id={maskId} maskUnits="userSpaceOnUse">
                <path
                  d={ROAD_PATH}
                  pathLength={1}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={34}
                  strokeLinecap="round"
                  className="aj-f-road-mask"
                />
              </mask>
            </defs>

            <g mask={`url(#${maskId})`}>
              <path
                d={ROAD_PATH}
                fill="none"
                stroke="#dbe7fb"
                strokeWidth={30}
                strokeLinecap="round"
              />
              <path
                d={ROAD_PATH}
                fill="none"
                stroke="#1c5de0"
                strokeWidth={18}
                strokeLinecap="round"
              />
              <path
                d={ROAD_PATH}
                fill="none"
                stroke="#ffffff"
                strokeWidth={2}
                strokeDasharray="9 8"
                strokeLinecap="round"
              />
            </g>
          </svg>

          {/* START & FINISH Pins (y=350 centered; x=56 and x=1224) */}
          <div aria-hidden="true" className="aj-f-pin is-start">
            <span className="aj-f-pin-inner">
              <Flag className="aj-f-pin-icon" strokeWidth={2.2} />
              <span className="aj-f-pin-label">START</span>
            </span>
          </div>

          <div aria-hidden="true" className="aj-f-pin is-finish">
            <span className="aj-f-pin-inner">
              <GraduationCap className="aj-f-pin-icon" strokeWidth={2.2} />
              <span className="aj-f-pin-label">FINISH</span>
            </span>
          </div>

          {/* Stage Cards + Dashed Vertical Stems + Numbered Road Nodes */}
          <div
            role="tablist"
            aria-label="Admission journey steps"
            style={rowStyle}
            className="aj-f-row"
          >
            {ADMISSION_JOURNEY_STAGES.map((stage, index) => {
              const stepNumber = String(index + 1).padStart(2, "0");
              const iconStroke = stage.iconStrokeWidth ?? 2;
              const Icon = stage.icon;
              const isActive = index === safeIndex;
              const isDone = index < safeIndex;
              const stageStateClass = isActive ? "is-active" : isDone ? "is-done" : "is-upcoming";

              const colStyle = {
                "--aj-f-accent": stage.desktopAccent,
                "--aj-f-tint": stage.desktopTint,
                "--aj-f-border": stage.desktopBorder,
                "--aj-f-halo": `${stage.desktopAccent}33`,
                "--aj-f-node-shadow": `${stage.desktopAccent}40`,
                "--aj-f-active-shadow": `${stage.desktopAccent}2e`,
                "--aj-f-tile-shadow": `${stage.desktopAccent}30`,
                "--stagger-delay": `${500 + index * 110}ms`,
              } as CSSProperties;

              const media = stage.media;
              const isVideoErrored = videoErrorStep === stage.number;

              return (
                <div
                  key={stage.number}
                  role="presentation"
                  style={colStyle}
                  className={`aj-f-col ${stageStateClass}`}
                >
                  <button
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => jumpToStep(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`aj-f-card ${stageStateClass}`}
                  >
                    {isActive ? (
                      <>
                        <div className="aj-f-media-frame">
                          {isDesktopViewport && nearViewport && media?.kind === "video" && !isVideoErrored ? (
                            <video
                              ref={videoRef}
                              autoPlay
                              loop
                              muted
                              playsInline
                              preload="none"
                              poster={media.poster}
                              aria-hidden="true"
                              className="aj-f-video"
                              onError={() => setVideoErrorStep(stage.number)}
                            >
                              <source
                                src={media.src}
                                type="video/mp4"
                                onError={() => setVideoErrorStep(stage.number)}
                              />
                            </video>
                          ) : isDesktopViewport && nearViewport && media?.kind === "gif" ? (
                            /* Native <img> preserves animated WebP playback inside active card frame */
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              key={`${stage.number}-${restartNonce}`}
                              src={media.src}
                              alt={media.alt}
                              width={media.width}
                              height={media.height}
                              loading="lazy"
                              decoding="async"
                              className="aj-f-gif"
                            />
                          ) : (
                            <div className="aj-f-placeholder">
                              <span aria-hidden="true" className="aj-f-placeholder-tile">
                                <Icon
                                  className="aj-f-placeholder-icon"
                                  strokeWidth={stage.iconStrokeWidth ?? 1.9}
                                />
                              </span>
                            </div>
                          )}

                          <div aria-hidden="true" className="aj-f-progress-track">
                            <span ref={progressFillRef} className="aj-f-progress-fill" />
                          </div>
                        </div>

                        <span className="aj-f-active-title">{stage.title}</span>
                        <span className="aj-f-active-desc">{stage.description}</span>
                      </>
                    ) : (
                      <>
                        <span aria-hidden="true" className="aj-f-icon-tile">
                          {isDone ? (
                            <Check className="aj-f-icon" strokeWidth={2.6} />
                          ) : (
                            <Icon className="aj-f-icon" strokeWidth={iconStroke} />
                          )}
                        </span>

                        <span className="aj-f-card-title">{stage.title}</span>
                        <span aria-hidden="true" className="aj-f-card-bar" />
                        <span className="aj-f-card-desc">
                          {isDone ? "Completed" : stage.description}
                        </span>
                      </>
                    )}
                  </button>

                  <span aria-hidden="true" className="aj-f-stem" />

                  <button
                    type="button"
                    tabIndex={-1}
                    aria-hidden="true"
                    onClick={() => jumpToStep(index)}
                    className={`aj-f-node ${stageStateClass}`}
                  >
                    {stepNumber}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
