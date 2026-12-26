"use client";

import { ChevronRight, GraduationCap, Timer, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { getCourseBundleBySlugs, getUniversityBundleBySlug } from "@/features/universities/client";

import {
  buildScholarshipProgrammeContext,
  GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT,
} from "../programme-context";
import type { ScholarshipProgrammeContext } from "../schemas";
import { ScholarshipEligibilityModal } from "./scholarship-eligibility-modal";
import "./scholarship-floating-widget.css";

const SCHOLARSHIP_DONE_STORAGE_KEY = "ca_scholarship_done";
const SCHOLARSHIP_DEADLINE_STORAGE_KEY = "ca_scholarship_deadline_ts";
const SCHOLARSHIP_DONE_EVENT = "ca:scholarship-done";
const SCHOLARSHIP_OPEN_EVENT = "ca:scholarship-open";
const SCHOLARSHIP_DONE_TTL_MS = 24 * 60 * 60 * 1000;
const SCHOLARSHIP_COUNTDOWN_MS = 12 * 60 * 60 * 1000;
const SCHOLARSHIP_COUNTDOWN_MAX_SECONDS = 12 * 60 * 60;
const AUTO_OPEN_DELAY_MS = 1200;

/** Opens the shared global ScholarshipEligibilityModal mounted in RootLayout. */
export function openScholarshipEligibilityModal(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(SCHOLARSHIP_OPEN_EVENT));
}

/**
 * Tiny isolated 24-hour submission cooldown check; remove cleanly if auto-open
 * should run even after a previous submission.
 */
function hasSubmittedInLast24Hours(): boolean {
  try {
    const raw = window.localStorage.getItem(SCHOLARSHIP_DONE_STORAGE_KEY);
    if (!raw) return false;
    const submittedAt = Number(raw);
    if (!Number.isFinite(submittedAt)) return false;
    return Date.now() - submittedAt < SCHOLARSHIP_DONE_TTL_MS;
  } catch {
    return false;
  }
}

/**
 * Resolves or initializes the 12-hour expiry timestamp in localStorage so
 * page refreshes continue the active countdown instead of restarting it.
 */
function getOrInitExpiryTimestampMs(explicitDeadlineIso?: string): number {
  const now = Date.now();

  if (explicitDeadlineIso?.trim()) {
    const parsed = Date.parse(explicitDeadlineIso.trim());
    if (!Number.isFinite(parsed)) return Number.NaN;
    return Math.min(parsed, now + SCHOLARSHIP_COUNTDOWN_MS);
  }

  if (typeof window === "undefined") {
    return now + SCHOLARSHIP_COUNTDOWN_MS;
  }

  try {
    const raw = window.localStorage.getItem(SCHOLARSHIP_DEADLINE_STORAGE_KEY);
    if (raw) {
      const stored = Number(raw);
      if (Number.isFinite(stored) && stored > 0) {
        const clamped = Math.min(stored, now + SCHOLARSHIP_COUNTDOWN_MS);
        if (clamped !== stored) {
          window.localStorage.setItem(SCHOLARSHIP_DEADLINE_STORAGE_KEY, String(clamped));
        }
        return clamped;
      }
    }

    const expiry = now + SCHOLARSHIP_COUNTDOWN_MS;
    window.localStorage.setItem(SCHOLARSHIP_DEADLINE_STORAGE_KEY, String(expiry));
    return expiry;
  } catch {
    return now + SCHOLARSHIP_COUNTDOWN_MS;
  }
}

function computeRemainingSeconds(expiryMs: number, nowMs: number): number | null {
  if (!Number.isFinite(expiryMs)) return null;
  const diffMs = expiryMs - nowMs;
  if (diffMs <= 0) return null;
  const totalSeconds = Math.floor(diffMs / 1000);
  if (totalSeconds <= 0) return null;
  return Math.min(totalSeconds, SCHOLARSHIP_COUNTDOWN_MAX_SECONDS);
}

function formatCountdown(totalSeconds: number): string {
  const clamped = Math.min(Math.max(0, totalSeconds), SCHOLARSHIP_COUNTDOWN_MAX_SECONDS);
  const hours = Math.floor(clamped / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(hours)}h : ${pad(minutes)}m : ${pad(seconds)}s`;
}

function resolveProgrammeFromPathname(pathname: string | null): ScholarshipProgrammeContext {
  if (!pathname) return GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT;
  const segments = pathname
    .split("/")
    .map((part) => part.trim())
    .filter((part) => part.length > 0);

  if (segments[0] !== "universities" || !segments[1]) {
    return GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT;
  }

  const uniSlug = segments[1];
  const courseSlug = segments[2];

  if (courseSlug) {
    const bundle = getCourseBundleBySlugs(uniSlug, courseSlug);
    if (bundle) return buildScholarshipProgrammeContext(bundle);
  }

  const uniBundle = getUniversityBundleBySlug(uniSlug);
  if (uniBundle) {
    if (uniBundle.programs.length === 1) {
      const singleBundle = getCourseBundleBySlugs(
        uniBundle.university.slug,
        uniBundle.programs[0]!.slug,
      );
      if (singleBundle) return buildScholarshipProgrammeContext(singleBundle);
    }
    return {
      ...GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT,
      universityId: uniBundle.university.id,
      universitySlug: uniBundle.university.slug,
      universityName: uniBundle.university.name,
      programmeUrl: `/universities/${uniBundle.university.slug}/`,
    };
  }

  return GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT;
}

function ScholarshipCapEmblem() {
  return (
    <svg aria-hidden="true" viewBox="0 0 92 56" fill="none" className="ca-sch-emblem-svg">
      {/* Left golden laurel leaves */}
      <g fill="#FFC629">
        <ellipse cx="20" cy="41" rx="4.2" ry="2.1" transform="rotate(-35 20 41)" />
        <ellipse cx="16.5" cy="34.5" rx="4.2" ry="2.1" transform="rotate(-22 16.5 34.5)" />
        <ellipse cx="16" cy="27.5" rx="4.1" ry="2.1" transform="rotate(-5 16 27.5)" />
        <ellipse cx="18" cy="20.5" rx="3.9" ry="2" transform="rotate(14 18 20.5)" />
        <ellipse cx="22.5" cy="14.8" rx="3.5" ry="1.8" transform="rotate(34 22.5 14.8)" />
        <ellipse cx="24" cy="36.5" rx="3.8" ry="1.9" transform="rotate(-58 24 36.5)" />
        <ellipse cx="22" cy="29.8" rx="3.8" ry="1.9" transform="rotate(-48 22 29.8)" />
        <ellipse cx="23.2" cy="23.2" rx="3.6" ry="1.8" transform="rotate(-32 23.2 23.2)" />
      </g>

      {/* Right golden laurel leaves */}
      <g fill="#FFC629">
        <ellipse cx="72" cy="41" rx="4.2" ry="2.1" transform="rotate(35 72 41)" />
        <ellipse cx="75.5" cy="34.5" rx="4.2" ry="2.1" transform="rotate(22 75.5 34.5)" />
        <ellipse cx="76" cy="27.5" rx="4.1" ry="2.1" transform="rotate(5 76 27.5)" />
        <ellipse cx="74" cy="20.5" rx="3.9" ry="2" transform="rotate(-14 74 20.5)" />
        <ellipse cx="69.5" cy="14.8" rx="3.5" ry="1.8" transform="rotate(-34 69.5 14.8)" />
        <ellipse cx="68" cy="36.5" rx="3.8" ry="1.9" transform="rotate(58 68 36.5)" />
        <ellipse cx="70" cy="29.8" rx="3.8" ry="1.9" transform="rotate(48 70 29.8)" />
        <ellipse cx="68.8" cy="23.2" rx="3.6" ry="1.8" transform="rotate(32 68.8 23.2)" />
      </g>

      {/* Subtle gold highlight rays top-right */}
      <g stroke="#FFD24D" strokeWidth="2.1" strokeLinecap="round">
        <line x1="65" y1="9" x2="68" y2="5" />
        <line x1="70" y1="12" x2="75" y2="10" />
        <line x1="71" y1="17" x2="76" y2="17" />
      </g>

      {/* Graduation cap base crown */}
      <path
        d="M32 28.5V39.5C32 42.4 38.3 45 46 45C53.7 45 60 42.4 60 39.5V28.5H32Z"
        fill="#142C68"
        stroke="#DCEAFF"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Graduation cap mortarboard */}
      <path
        d="M46 13L24 22.5L46 32L68 22.5L46 13Z"
        fill="#1D3E8F"
        stroke="#EDF4FF"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Gold tassel */}
      <circle cx="46" cy="22.5" r="2.2" fill="#FFC629" />
      <path
        d="M46 22.5L60 26.2V37"
        stroke="#FFC629"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="58" y="36.5" width="4" height="5.5" rx="2" fill="#FFD24D" />
    </svg>
  );
}

export interface ScholarshipFloatingWidgetProps {
  /** Optional ISO-8601 deadline override (clamped to max 12 hours). */
  readonly deadlineIso?: string | undefined;
}

/**
 * Shared client-side scholarship trigger & modal host mounted once in RootLayout:
 * - Fixed at bottom-left, clear of mobile sticky bars and edge spacing.
 * - Shows a 12-hour live countdown persisted in localStorage across page reloads.
 * - Minimizes cleanly into a single circular graduation-cap icon; clicking it reopens
 *   the expanded Scholarship badge.
 */
export function ScholarshipFloatingWidget({ deadlineIso }: ScholarshipFloatingWidgetProps = {}) {
  const pathname = usePathname();
  const activeProgramme = resolveProgrammeFromPathname(pathname);
  const fabRef = useRef<HTMLButtonElement>(null);
  const miniBtnRef = useRef<HTMLButtonElement>(null);
  const autoOpenedInViewRef = useRef(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [fabReady, setFabReady] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [submittedInView, setSubmittedInView] = useState(false);
  const [expiryMs] = useState<number>(() => getOrInitExpiryTimestampMs(deadlineIso));
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const handleSubmitted = () => {
      setSubmittedInView(true);
    };

    const handleOpen = () => {
      setModalOpen(true);
    };

    window.addEventListener(SCHOLARSHIP_DONE_EVENT, handleSubmitted);
    window.addEventListener(SCHOLARSHIP_OPEN_EVENT, handleOpen);
    return () => {
      window.removeEventListener(SCHOLARSHIP_DONE_EVENT, handleSubmitted);
      window.removeEventListener(SCHOLARSHIP_OPEN_EVENT, handleOpen);
    };
  }, []);

  useEffect(() => {
    const isHome = pathname === "/";

    if (isHome && !autoOpenedInViewRef.current && !hasSubmittedInLast24Hours()) {
      const timer = window.setTimeout(() => {
        autoOpenedInViewRef.current = true;
        setFabReady(true);

        const otherDialogOpen = document.querySelector('[role="dialog"]') !== null;
        if (otherDialogOpen) {
          return;
        }

        setModalOpen(true);
      }, AUTO_OPEN_DELAY_MS);

      return () => window.clearTimeout(timer);
    }

    setFabReady(true);
  }, [pathname]);

  const showFloatingWidget = fabReady && !submittedInView && !modalOpen;

  useEffect(() => {
    if (!showFloatingWidget || minimized || !Number.isFinite(expiryMs)) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [expiryMs, minimized, showFloatingWidget]);

  const remainingSeconds = fabReady ? computeRemainingSeconds(expiryMs, nowMs) : null;
  const countdownText = remainingSeconds !== null ? formatCountdown(remainingSeconds) : null;

  function handleReturnFocus() {
    window.requestAnimationFrame(() => {
      (minimized ? miniBtnRef.current : fabRef.current)?.focus();
    });
  }

  return (
    <>
      {showFloatingWidget ? (
        <div className={minimized ? "ca-sch-fab-wrap is-minimized" : "ca-sch-fab-wrap is-expanded"}>
          {minimized ? (
            <button
              ref={miniBtnRef}
              type="button"
              aria-label="Open scholarship badge"
              onClick={() => setMinimized(false)}
              className="ca-sch-mini-circle"
            >
              <GraduationCap
                aria-hidden="true"
                size={21}
                strokeWidth={2.2}
                className="ca-sch-mini-icon"
              />
            </button>
          ) : (
            <>
              <button
                ref={fabRef}
                type="button"
                aria-label={
                  countdownText
                    ? `Scholarship — Apply Now (${countdownText} remaining)`
                    : "Scholarship — Apply Now"
                }
                onClick={() => setModalOpen(true)}
                className="ca-sch-widget-btn"
              >
                <span className="ca-sch-widget-shine" aria-hidden="true" />

                <span className="ca-sch-widget-graphic" aria-hidden="true">
                  <ScholarshipCapEmblem />
                </span>

                <span className="ca-sch-widget-title">Scholarship</span>
                <span className="ca-sch-widget-sub">Apply Now</span>

                {countdownText ? (
                  <span className="ca-sch-timer-pill" aria-hidden="true">
                    <Timer size={12} strokeWidth={2.3} className="ca-sch-timer-icon" />
                    <span className="ca-sch-timer-text">{countdownText}</span>
                  </span>
                ) : null}

                <span className="ca-sch-widget-chevron" aria-hidden="true">
                  <ChevronRight size={14} strokeWidth={2.6} />
                </span>
              </button>

              <button
                type="button"
                aria-label="Minimize scholarship widget"
                onClick={() => setMinimized(true)}
                className="ca-sch-close-btn"
              >
                <X aria-hidden="true" size={13} strokeWidth={2.5} />
              </button>
            </>
          )}
        </div>
      ) : null}

      <ScholarshipEligibilityModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        programme={activeProgramme}
        onReturnFocus={handleReturnFocus}
      />
    </>
  );
}
