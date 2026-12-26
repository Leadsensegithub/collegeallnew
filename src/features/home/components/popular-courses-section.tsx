"use client";

import { ArrowRight, Clock, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  type KeyboardEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { cn } from "@/utils/cn";

import {
  DEFAULT_COURSE_GROUP_LEVEL,
  getVisibleGroupedCourseLevels,
  type CourseGroupIconKind,
  type CourseGroupLevelSlug,
  type GroupedCourseSummary,
} from "../data/homepage-sections-data";
import "./popular-courses-section.css";

interface PopularCoursesSectionProps {
  courses: readonly GroupedCourseSummary[];
}

const MAX_HOMEPAGE_COURSE_TILES = 7;

const INITIALS_BG_CYCLE: readonly string[] = [
  "var(--color-primary, #0755d9)",
  "#6b3fd4",
  "#0b8a6b",
  "#c4264d",
  "#b86e00",
  "var(--color-navy, #08245c)",
];

function getUniversityTwoLetterInitials(shortName: string, fullName: string): string {
  const source = (fullName || shortName).trim();
  const stopWords = new Set(["of", "and", "the", "for", "in", "on", "at"]);
  const words = source
    .split(/[\s&/()-]+/)
    .map((word) => word.replace(/[^A-Za-z0-9]/g, ""))
    .filter((word) => word.length > 0 && !stopWords.has(word.toLowerCase()));

  if (words.length >= 2) {
    return `${words[0]![0]!}${words[1]![0]!}`.toUpperCase();
  }
  const single = (words[0] ?? source.replace(/[^A-Za-z0-9]/g, "")).toUpperCase();
  if (single.length >= 2) {
    return single.slice(0, 2);
  }
  return single.padEnd(2, "U");
}

function subscribeReducedMotion(onChange: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => { };
  }
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getInstantVisibleSnapshot(): boolean {
  const reducedMotion =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return reducedMotion || typeof IntersectionObserver === "undefined";
}

function getServerFalse(): boolean {
  return false;
}

function CourseTypeIcon({ kind }: { kind: CourseGroupIconKind }) {
  switch (kind) {
    case "laptop":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="tc-type-icon">
          <rect x="4" y="4.5" width="16" height="12" rx="1.8" fill="#6b3fd4" />
          <rect x="5.6" y="6.1" width="12.8" height="8.8" rx="0.8" fill="#ece5ff" />
          <path
            d="M10 8.8 8 10.5l2 1.7M14 8.8l2 1.7-2 1.7"
            stroke="#6b3fd4"
            strokeWidth={1.5}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M2 18h20l-1.7 2.2H3.7z" fill="#a98ae8" />
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="tc-type-icon">
          <rect x="3.5" y="12" width="4.2" height="8" rx="1.2" fill="#5fcfae" />
          <rect x="9.9" y="4" width="4.2" height="16" rx="1.2" fill="#0b8a6b" />
          <rect x="16.3" y="8.5" width="4.2" height="11.5" rx="1.2" fill="#2fb48f" />
          <path d="M2.5 20.8h19" stroke="#0b8a6b" strokeWidth={1.4} strokeLinecap="round" />
        </svg>
      );
    case "book":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="tc-type-icon">
          <path d="M12 6.5C10.3 5 7.5 4.5 3 4.8v13.7c4.5-.3 7.3.2 9 1.7z" fill="#b86e00" />
          <path d="M12 6.5c1.7-1.5 4.5-2 9-1.7v13.7c-4.5-.3-7.3.2-9 1.7z" fill="#f0b24d" />
          <path d="M12 6.5v13.7" stroke="#fff3d6" strokeWidth={1.2} />
          <path
            d="M14.6 9.2c1.4-.4 2.7-.5 4-.4M14.6 12c1.4-.4 2.7-.5 4-.4"
            stroke="#fff3d6"
            strokeWidth={1.1}
            strokeLinecap="round"
          />
        </svg>
      );
    case "briefcase":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="tc-type-icon">
          <path
            d="M9 8V6.2C9 5.5 9.5 5 10.2 5h3.6c.7 0 1.2.5 1.2 1.2V8"
            stroke="#c4264d"
            strokeWidth={1.7}
            fill="none"
          />
          <rect x="2.8" y="7.8" width="18.4" height="12.4" rx="2.4" fill="#c4264d" />
          <path
            d="M2.8 13c3 1.6 6 2.4 9.2 2.4s6.2-.8 9.2-2.4v-2.8a2.4 2.4 0 0 0-2.4-2.4H5.2a2.4 2.4 0 0 0-2.4 2.4z"
            fill="#e8647f"
          />
          <rect x="10.3" y="12.6" width="3.4" height="3.4" rx="0.8" fill="#fbbf24" />
        </svg>
      );
    case "cap":
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="tc-type-icon">
          <path d="M12 3 1.5 8.5 12 14l10.5-5.5z" fill="#0755d9" />
          <path d="M6 12.2v4.3c0 1.6 2.7 3.2 6 3.2s6-1.6 6-3.2v-4.3L12 15.6z" fill="#7fa8f0" />
          <path d="M21 9.2v6" stroke="#fbbf24" strokeWidth={1.6} strokeLinecap="round" />
          <circle cx="21" cy="16.6" r="1.3" fill="#fbbf24" />
        </svg>
      );
  }
}

function stripDurationFromName(name: string): string {
  return name.replace(/\s*\([^)]*(Years?|Months?)\)/i, "").trim();
}

export function PopularCoursesSection({ courses }: PopularCoursesSectionProps) {
  const visibleLevels = useMemo(() => {
    const allLevels = getVisibleGroupedCourseLevels();
    return allLevels.filter((lvl) => courses.some((c) => c.levelSlug === lvl.slug));
  }, [courses]);

  const fallbackLevelSlug: CourseGroupLevelSlug =
    visibleLevels.find((lvl) => lvl.slug === DEFAULT_COURSE_GROUP_LEVEL)?.slug ??
    visibleLevels[0]?.slug ??
    DEFAULT_COURSE_GROUP_LEVEL;

  const [activeLevel, setActiveLevel] = useState<CourseGroupLevelSlug>(fallbackLevelSlug);
  const [revealedKeys, setRevealedKeys] = useState<ReadonlySet<string>>(() => new Set());

  const instantVisible = useSyncExternalStore(
    subscribeReducedMotion,
    getInstantVisibleSnapshot,
    getServerFalse,
  );

  const gridRef = useRef<HTMLDivElement | null>(null);
  const levelBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Sync ?level= from URL on mount and browser back/forward navigation.
  useEffect(() => {
    const syncFromLocation = () => {
      const params = new URLSearchParams(window.location.search);
      const rawLevel = params.get("level");
      const matchedLevel =
        visibleLevels.find((lvl) => lvl.slug === rawLevel) ??
        visibleLevels.find((lvl) => lvl.slug === fallbackLevelSlug) ??
        visibleLevels[0];

      if (matchedLevel) {
        setActiveLevel(matchedLevel.slug);
      }
    };

    syncFromLocation();
    window.addEventListener("popstate", syncFromLocation);
    return () => window.removeEventListener("popstate", syncFromLocation);
  }, [fallbackLevelSlug, visibleLevels]);

  const currentLevel = visibleLevels.find((lvl) => lvl.slug === activeLevel) ??
    visibleLevels[0] ?? {
    slug: DEFAULT_COURSE_GROUP_LEVEL,
    name: "PG Courses",
    subLabel: "After Graduation",
  };

  const levelCourses = useMemo(
    () => courses.filter((course) => course.levelSlug === currentLevel.slug),
    [courses, currentLevel.slug],
  );
  const visibleCourses = useMemo(
    () => levelCourses.slice(0, MAX_HOMEPAGE_COURSE_TILES),
    [levelCourses],
  );
  const displayNameCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const course of visibleCourses) {
      const stripped = stripDurationFromName(course.shortName);
      counts.set(stripped, (counts.get(stripped) ?? 0) + 1);
    }
    return counts;
  }, [visibleCourses]);
  const totalProgrammesCount = useMemo(
    () => levelCourses.reduce((sum, group) => sum + group.programmes.length, 0),
    [levelCourses],
  );
  const viewAllHref = `/courses/?level=${currentLevel.slug}`;

  // Reveal tiles once via IntersectionObserver (opacity + translateY 12px, 0.4s, 40ms stagger).
  useEffect(() => {
    if (instantVisible) return;
    const gridEl = gridRef.current;
    if (!gridEl) return;

    const tileNodes = Array.from(gridEl.querySelectorAll<HTMLElement>("[data-tile-key]"));
    if (tileNodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const newlyRevealed: string[] = [];
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const key = entry.target.getAttribute("data-tile-key");
          if (key) {
            newlyRevealed.push(key);
          }
          observer.unobserve(entry.target);
        }
        if (newlyRevealed.length > 0) {
          setRevealedKeys((prev) => {
            const next = new Set(prev);
            let changed = false;
            for (const key of newlyRevealed) {
              if (!next.has(key)) {
                next.add(key);
                changed = true;
              }
            }
            return changed ? next : prev;
          });
        }
      },
      { threshold: 0.1 },
    );

    for (const node of tileNodes) {
      const key = node.getAttribute("data-tile-key");
      if (key && !revealedKeys.has(key)) {
        observer.observe(node);
      }
    }

    return () => observer.disconnect();
  }, [activeLevel, instantVisible, revealedKeys, visibleCourses]);

  function pushUrlLevel(nextLevel: CourseGroupLevelSlug) {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    params.set("level", nextLevel);
    params.delete("type");

    const qs = params.toString();
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentUrl) {
      window.history.pushState(null, "", nextUrl);
    }
  }

  function handleSelectLevel(slug: CourseGroupLevelSlug) {
    setActiveLevel(slug);
    pushUrlLevel(slug);
  }

  function handleLevelKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = visibleLevels.length;
    if (count === 0) return;

    let nextIndex = -1;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex >= 0) {
      event.preventDefault();
      levelBtnRefs.current[nextIndex]?.focus();
    }
  }

  const viewMoreTileKey = `${currentLevel.slug}--view-all`;
  const viewMoreRevealed = instantVisible || revealedKeys.has(viewMoreTileKey);

  return (
    <section id="top-courses" aria-labelledby="top-courses-heading" className="tc-section">
      <div className="tc-container">
        <header className="tc-header">
          <span className="tc-eyebrow">EXPLORE YOUR FUTURE</span>
          <h2 id="top-courses-heading" className="tc-heading">
            Top Courses from <span className="tc-heading-accent">Leading Universities</span>
          </h2>
          <p className="tc-subtitle">Pick a course, then compare the universities that offer it.</p>
        </header>

        <div className="tc-layout">
          <div role="group" aria-label="Course levels" className="tc-level-list">
            {visibleLevels.map((level, index) => {
              const isSelected = level.slug === currentLevel.slug;
              return (
                <button
                  key={level.slug}
                  ref={(el) => {
                    levelBtnRefs.current[index] = el;
                  }}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectLevel(level.slug)}
                  onKeyDown={(event) => handleLevelKeyDown(event, index)}
                  className={cn("tc-level-btn", isSelected && "is-selected")}
                >
                  <span className="tc-level-name">{level.name}</span>
                  <span className="tc-level-sublabel">{level.subLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="tc-content">
            <div ref={gridRef} aria-label={`${currentLevel.name} courses`} className="tc-tile-grid">
              {visibleCourses.map((course, index) => {
                const tileKey = `${currentLevel.slug}--${course.slug}`;
                const isRevealed = instantVisible || revealedKeys.has(tileKey);
                const universities = course.universities;
                const shownUniversities = universities.slice(0, 3);
                const extraUniversitiesCount = Math.max(
                  0,
                  universities.length - shownUniversities.length,
                );
                const universitiesLabel =
                  universities.length <= 3
                    ? universities.map((u) => u.shortName).join(" · ")
                    : `${universities
                      .slice(0, 2)
                      .map((u) => u.shortName)
                      .join(" · ")} + ${universities.length - 2} more`;

                const displayShortName = stripDurationFromName(course.shortName);
                const isDuplicateDisplayName = (displayNameCounts.get(displayShortName) ?? 0) > 1;
                const distinguishingSubLine =
                  isDuplicateDisplayName && displayShortName !== course.shortName
                    ? "Flexible duration"
                    : null;

                return (
                  <div
                    key={tileKey}
                    data-tile-key={tileKey}
                    style={instantVisible ? undefined : { transitionDelay: `${index * 40}ms` }}
                    className={cn(
                      "tc-tile-anim",
                      isRevealed && "is-revealed",
                      instantVisible && "is-reduced",
                    )}
                  >
                    <Link href={course.href} className="tc-card">
                      <div className={cn("tc-card-header", `is-${course.tintCategory}`)}>
                        <span aria-hidden="true" className="tc-header-circle tc-header-circle-tr" />
                        <span aria-hidden="true" className="tc-header-circle tc-header-circle-bl" />
                        <span aria-hidden="true" className="tc-icon-box">
                          <CourseTypeIcon kind={course.iconKind} />
                        </span>
                        {course.duration ? (
                          <span className="tc-duration-pill">
                            <Clock aria-hidden="true" className="tc-duration-clock" />
                            <span>{course.duration}</span>
                          </span>
                        ) : null}
                      </div>

                      <div className="tc-card-body">
                        {course.highlight ? (
                          <div className="tc-highlight-wrap">
                            <span className="tc-highlight-pill">
                              <Zap aria-hidden="true" className="tc-highlight-bolt" />
                              <span>{course.highlight}</span>
                            </span>
                          </div>
                        ) : null}

                        <div className="tc-title-block">
                          <h3 className="tc-short-name">{displayShortName}</h3>
                          {distinguishingSubLine ? (
                            <p className="tc-sub-note">{distinguishingSubLine}</p>
                          ) : null}
                          {course.fullName ? (
                            <p className="tc-full-name">{course.fullName}</p>
                          ) : null}
                        </div>

                        {universities.length > 0 ? (
                          <div className="tc-uni-block">
                            <span className="tc-offered-by">OFFERED BY</span>
                            <div className="tc-uni-avatars">
                              {shownUniversities.map((uni, uniIdx) => {
                                const bgColor =
                                  INITIALS_BG_CYCLE[uniIdx % INITIALS_BG_CYCLE.length] ??
                                  "var(--color-primary, #0755d9)";
                                return (
                                  <span
                                    key={uni.id}
                                    className={cn("tc-uni-avatar", uniIdx > 0 && "is-overlap")}
                                    style={!uni.logo ? { backgroundColor: bgColor } : undefined}
                                  >
                                    {uni.logo ? (
                                      <Image
                                        src={uni.logo}
                                        alt={uni.name}
                                        width={64}
                                        height={64}
                                        sizes="64px"
                                        className="tc-uni-logo-img"
                                      />
                                    ) : (
                                      <span aria-label={uni.name} className="tc-uni-initials">
                                        {getUniversityTwoLetterInitials(uni.shortName, uni.name)}
                                      </span>
                                    )}
                                  </span>
                                );
                              })}
                              {extraUniversitiesCount > 0 ? (
                                <span
                                  aria-label={`${extraUniversitiesCount} more universities`}
                                  className="tc-uni-avatar tc-uni-more-badge is-overlap"
                                >
                                  +{extraUniversitiesCount}
                                </span>
                              ) : null}
                            </div>
                            <p className="tc-uni-names">{universitiesLabel}</p>
                          </div>
                        ) : (
                          <div>
                            <span className="tc-coming-soon-pill">Universities coming soon</span>
                          </div>
                        )}

                        <div className="tc-card-footer">
                          <span className="tc-footer-label tc-footer-label-desktop">
                            View full details
                          </span>
                          <span
                            aria-hidden="true"
                            className="tc-footer-label tc-footer-label-mobile"
                          >
                            View details
                          </span>

                          <span aria-hidden="true" className="tc-arrow-circle">
                            <ArrowRight className="tc-arrow-svg" strokeWidth={2.4} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}

              <div
                key={viewMoreTileKey}
                data-tile-key={viewMoreTileKey}
                style={
                  instantVisible
                    ? undefined
                    : { transitionDelay: `${visibleCourses.length * 40}ms` }
                }
                className={cn(
                  "tc-tile-anim",
                  viewMoreRevealed && "is-revealed",
                  instantVisible && "is-reduced",
                )}
              >
                <Link href={viewAllHref} className="tc-view-more-tile">
                  <span>View all {totalProgrammesCount} courses</span>
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
