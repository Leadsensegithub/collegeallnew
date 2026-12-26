"use client";

import { type CSSProperties, useEffect, useRef } from "react";

import { ADMISSION_JOURNEY_ENDPOINTS, ADMISSION_JOURNEY_STAGES } from "./admission-journey-data";
import { AdmissionStepMedia, JourneyEndpointBadge } from "./admission-journey-step";

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Vertical Admission Journey timeline for mobile and tablet (<= 1023px).
 * Scrubs each item's `--m` in [0, 1] as it crosses the viewport middle
 * (remaining hidden below the viewport middle until scrolled to) and fills
 * the vertical blue dashed rail downward in sync with scroll.
 * Progressive enhancement: hidden states only apply after mount (`data-js="true"`).
 */
export function AdmissionJourneyMobile() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const startRef = useRef<HTMLDivElement | null>(null);
  const finishRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const wrapperEl = wrapperRef.current;
    const railEl = railRef.current;
    if (!wrapperEl || !railEl) return;

    const mqReduced =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    const mqDesktop =
      typeof window.matchMedia === "function" ? window.matchMedia("(min-width: 1024px)") : null;

    if (mqReduced?.matches) {
      wrapperEl.removeAttribute("data-js");
      return;
    }

    wrapperEl.setAttribute("data-js", "true");

    const targets: (HTMLElement | null)[] = [
      startRef.current,
      ...itemRefs.current,
      finishRef.current,
    ];
    const maxItemProgress = targets.map(() => 0);
    let maxLineProgress = 0;
    let allRevealed = false;
    let rafId = 0;

    const updateMobileScroll = () => {
      rafId = 0;
      if (mqReduced?.matches) {
        wrapperEl.removeAttribute("data-js");
        return;
      }
      if (mqDesktop?.matches || allRevealed) return;

      const vh = window.innerHeight || 800;
      const enterY = vh * 0.72;
      const midY = vh * 0.48;
      const range = Math.max(1, enterY - midY);

      let everyItemFull = true;
      for (let i = 0; i < targets.length; i += 1) {
        const el = targets[i];
        if (!el) continue;
        const prevM = maxItemProgress[i] ?? 0;
        if (prevM >= 1) continue;

        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const nextM = Math.max(prevM, clamp((enterY - centerY) / range, 0, 1));
        maxItemProgress[i] = nextM;
        el.style.setProperty("--m", nextM.toFixed(4));
        if (nextM < 1) {
          everyItemFull = false;
        }
      }

      if (maxLineProgress < 1) {
        const railRect = railEl.getBoundingClientRect();
        const railMiddleTrigger = vh * 0.54;
        const nextLine =
          railRect.height > 0
            ? clamp((railMiddleTrigger - railRect.top) / railRect.height, 0, 1)
            : 0;
        maxLineProgress = Math.max(maxLineProgress, nextLine);
        wrapperEl.style.setProperty("--line-p", maxLineProgress.toFixed(4));
      }

      if (everyItemFull && maxLineProgress >= 1) {
        allRevealed = true;
      }
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateMobileScroll);
    };

    updateMobileScroll();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    mqDesktop?.addEventListener("change", updateMobileScroll);

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      mqDesktop?.removeEventListener("change", updateMobileScroll);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="aj-mobile">
      <div className="aj-container">
        <div className="aj-mobile-timeline">
          <div ref={railRef} aria-hidden="true" className="aj-mobile-rail">
            <div className="aj-mobile-rail-fill">
              <span className="aj-mobile-rail-dash" />
            </div>
          </div>

          <div ref={startRef} className="aj-mobile-endpoint">
            <JourneyEndpointBadge kind="start" />
            <p className="aj-mobile-endpoint-text">
              {ADMISSION_JOURNEY_ENDPOINTS.start.mobileLabel}
            </p>
          </div>

          <ol
            aria-label={`${ADMISSION_JOURNEY_STAGES.length} admission stages`}
            className="aj-mobile-list"
          >
            {ADMISSION_JOURNEY_STAGES.map((stage, index) => {
              const Icon = stage.icon;
              const stepNumber = String(index + 1).padStart(2, "0");
              const itemStyle = {
                "--aj-accent": stage.accent,
                "--aj-tint": stage.tint,
                "--aj-border": stage.border,
                "--aj-pill-shadow": stage.pillShadow,
                "--aj-ring": stage.ringColor,
              } as CSSProperties;

              return (
                <li
                  key={stage.number}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  style={itemStyle}
                  className="aj-mobile-item"
                >
                  <span aria-hidden="true" className="aj-mobile-dot" />
                  <article
                    className={stage.media ? "aj-mobile-card aj-card-has-media" : "aj-mobile-card"}
                  >
                    <span className="aj-mobile-pill">{stepNumber}</span>
                    {stage.media ? (
                      <AdmissionStepMedia media={stage.media} />
                    ) : (
                      <span aria-hidden="true" className="aj-mobile-icon-tile">
                        <Icon
                          className="aj-mobile-icon-svg"
                          strokeWidth={stage.iconStrokeWidth ?? 2}
                        />
                      </span>
                    )}
                    <div className="aj-mobile-text">
                      <h3 className="aj-mobile-title">{stage.title}</h3>
                      <p className="aj-mobile-desc">{stage.description}</p>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>

          <div ref={finishRef} className="aj-mobile-endpoint">
            <JourneyEndpointBadge kind="finish" />
            <p className="aj-mobile-endpoint-text">
              {ADMISSION_JOURNEY_ENDPOINTS.finish.mobileLabel}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
