"use client";

import { useEffect, useMemo, useRef, useState } from "react";

interface ParsedStat {
  readonly prefix: string;
  readonly target: number;
  readonly suffix: string;
  readonly useGrouping: boolean;
}

function parseStatValue(raw: string): ParsedStat | null {
  const match = raw.trim().match(/^([^0-9]*)([\d,]+)(.*)$/);
  if (!match) return null;
  const [, prefix = "", digits = "", suffix = ""] = match;
  const numeric = Number(digits.replaceAll(",", ""));
  if (!Number.isFinite(numeric)) return null;
  return {
    prefix,
    target: numeric,
    suffix,
    useGrouping: digits.includes(","),
  };
}

interface AnimatedStatValueProps {
  value: string;
}

/**
 * Counts numeric hero trust metrics smoothly from 0 to their target once visible,
 * preserving exact SSR text and respecting `prefers-reduced-motion`.
 */
export function AnimatedStatValue({ value }: AnimatedStatValueProps) {
  const parsed = useMemo(() => parseStatValue(value), [value]);
  const [displayValue, setDisplayValue] = useState(value);
  const elementRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!parsed) return;
    const node = elementRef.current;
    if (!node) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let rafId = 0;

    const runCountAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const durationMs = 1400;
      let startTime: number | null = null;

      const step = (timestamp: number) => {
        if (startTime === null) {
          startTime = timestamp;
        }
        const elapsed = timestamp - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(parsed.target * eased);
        const formattedNumber = parsed.useGrouping
          ? current.toLocaleString("en-US")
          : String(current);

        setDisplayValue(
          progress >= 1 ? value : `${parsed.prefix}${formattedNumber}${parsed.suffix}`,
        );

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          runCountAnimation();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [parsed, value]);

  return (
    <span ref={elementRef} className={parsed ? "tabular-nums" : undefined}>
      {displayValue}
    </span>
  );
}
