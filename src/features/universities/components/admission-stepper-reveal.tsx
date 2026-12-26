"use client";

import { type ReactNode, useEffect, useRef } from "react";

interface AdmissionStepperRevealProps {
  children: ReactNode;
}

/**
 * Arms and triggers a one-time CSS reveal when the Admission Process card enters view.
 * Leaves SSR and no-JS renders completely visible.
 */
export function AdmissionStepperReveal({ children }: AdmissionStepperRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    // Already scrolled completely past on load: leave revealed with no replay.
    if (rect.bottom <= 0) {
      return;
    }

    el.classList.add("is-armed");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add("is-in");
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="cb-adm-stepper">
      {children}
    </div>
  );
}
