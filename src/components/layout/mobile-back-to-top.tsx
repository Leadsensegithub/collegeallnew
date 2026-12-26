"use client";

import { ArrowUp } from "lucide-react";

export function MobileBackToTopButton() {
  function handleScrollTop() {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="Back to top"
      className="m-footer-top-btn"
    >
      <ArrowUp aria-hidden="true" className="size-4.5" />
    </button>
  );
}
