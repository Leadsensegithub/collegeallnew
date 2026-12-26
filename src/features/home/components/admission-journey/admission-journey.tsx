"use client";

import { AdmissionJourneyDesktop } from "./admission-journey-desktop";
import { AdmissionJourneyMobile } from "./admission-journey-mobile";
import "./admission-journey.css";

/**
 * Responsive Admission Journey section:
 * - >= 1024px: scaled 1280x636 auto-advancing road map with first-scroll reveal.
 * - <= 1023px: non-pinned vertical timeline revealing step-by-step at the viewport middle.
 */
export function AdmissionJourney() {
  return (
    <section
      id="admission-journey"
      aria-labelledby="admission-journey-title"
      className="aj-section"
    >
      <h2 id="admission-journey-title" className="sr-only">
        Admission Journey
      </h2>
      <AdmissionJourneyDesktop />
      <AdmissionJourneyMobile />
    </section>
  );
}
