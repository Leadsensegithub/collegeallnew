import { ArrowRight, Calendar, Clock, Globe, GraduationCap } from "lucide-react";
import Link from "next/link";

import { UniversityCampusMedia, UniversityLogoImage } from "@/components/ui/university-campus-media";
import { formatInr } from "@/features/universities/client";
import { getUniversityMedia } from "@/lib/university-media";
import { cn } from "@/utils/cn";

import type { GroupedCourseProgramme, GroupedCourseSummary } from "../data/grouped-courses-data";
import { CourseCounsellorButton, CourseGroupToolbar } from "./course-group-controls";
import "./course-group-view.css";
import { OnlineMbaView } from "./online-mba-view";

interface CourseGroupViewProps {
  course: GroupedCourseSummary;
}

function parseDurationMonths(duration: string): number {
  const match = duration.match(/(\d+(?:\.\d+)?)\s*(year|month)/i);
  if (!match) return Number.MAX_SAFE_INTEGER;
  const num = Number(match[1]);
  if (!Number.isFinite(num)) return Number.MAX_SAFE_INTEGER;
  return match[2]?.toLowerCase().startsWith("year") ? Math.round(num * 12) : Math.round(num);
}

function formatModeLabel(mode?: string): string {
  if (!mode) return "Online";
  if (/online/i.test(mode)) return "Online";
  return mode;
}

function resolveModeCategory(modeLabel: string): "online" | "on-campus" {
  return /online/i.test(modeLabel) ? "online" : "on-campus";
}

function renderHeroTitleParts(shortName: string) {
  const trimmed = shortName.trim();
  if (trimmed.length <= 6 && trimmed.length >= 2) {
    return (
      <>
        <span>{trimmed.slice(0, -2)}</span>
        <span className="uc-hero-accent">{trimmed.slice(-2)}</span>
      </>
    );
  }
  const lastSpaceIdx = trimmed.lastIndexOf(" ");
  if (lastSpaceIdx > 0) {
    return (
      <>
        <span>{trimmed.slice(0, lastSpaceIdx + 1)}</span>
        <span className="uc-hero-accent">{trimmed.slice(lastSpaceIdx + 1)}</span>
      </>
    );
  }
  return <span>{trimmed}</span>;
}

/**
 * Server-rendered Course Comparison View (/courses/[courseSlug]/).
 * Renders compact navy hero banner + mode/sort toolbar + SSR university cards
 * sorted server-side by lowest verified total fee ascending.
 */
export function CourseGroupView({ course }: CourseGroupViewProps) {
  if (course.slug === "online-mba") {
    return <OnlineMbaView course={course} />;
  }

  const gridId = `uc-grid-${course.slug}`;
  const logoByUniversityId = new Map(course.universities.map((u) => [u.id, u.logo]));

  const relevanceIndexMap = new Map<string, number>();
  course.programmes.forEach((programme, index) => {
    relevanceIndexMap.set(programme.id, index);
  });

  // Server-side default ordering: lowest total fee ascending (ties keep relevance order).
  const sortedProgrammes: readonly GroupedCourseProgramme[] = [...course.programmes].sort(
    (a, b) => {
      const feeA = a.verifiedTotalTuition ?? Number.MAX_SAFE_INTEGER;
      const feeB = b.verifiedTotalTuition ?? Number.MAX_SAFE_INTEGER;
      if (feeA !== feeB) return feeA - feeB;
      return (relevanceIndexMap.get(a.id) ?? 0) - (relevanceIndexMap.get(b.id) ?? 0);
    },
  );

  const numericFees = sortedProgrammes
    .map((p) => p.verifiedTotalTuition)
    .filter((fee): fee is number => typeof fee === "number" && Number.isFinite(fee));
  const minFee = numericFees.length > 0 ? Math.min(...numericFees) : undefined;

  const programmeCountLabel = course.programmes.length === 1 ? "Programme" : "Programmes";
  const universityCountLabel = course.universityCount === 1 ? "University" : "Universities";
  const subtitleFullName = course.fullName || course.shortName;
  const isSingleUniversityList = course.universityCount === 1;

  return (
    <section aria-labelledby="course-group-heading" className="uc-section">
      <div className="uc-container">
        <header className="uc-hero-banner">
          <span aria-hidden="true" className="uc-hero-circle uc-hero-circle-lg" />
          <span aria-hidden="true" className="uc-hero-circle uc-hero-circle-sm" />
          <span aria-hidden="true" className="uc-hero-dots" />

          <div className="uc-hero-content">
            <div className="uc-hero-left">
              <nav aria-label="Breadcrumb" className="uc-breadcrumb">
                <ol>
                  <li>
                    <Link href="/" className="uc-breadcrumb-link">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true" className="uc-breadcrumb-sep">
                    ›
                  </li>
                  <li>
                    <Link href="/courses/" className="uc-breadcrumb-link">
                      Courses
                    </Link>
                  </li>
                  <li aria-hidden="true" className="uc-breadcrumb-sep">
                    ›
                  </li>
                  <li aria-current="page" className="uc-breadcrumb-current">
                    {course.shortName}
                  </li>
                </ol>
              </nav>

              <div className="uc-hero-title-row">
                <h1 id="course-group-heading" className="uc-heading">
                  {renderHeroTitleParts(course.shortName)}
                </h1>
                <span className="uc-compare-badge">
                  <GraduationCap aria-hidden="true" className="uc-compare-badge-icon" />
                  <span className="uc-compare-label-desktop">Compare programmes</span>
                  <span aria-hidden="true" className="uc-compare-label-mobile">
                    Compare
                  </span>
                </span>
              </div>

              <p className="uc-hero-subtitle">
                {subtitleFullName}
                <span className="uc-hero-subtitle-suffix">
                  . Compare fee, duration and mode.
                </span>
              </p>
            </div>

            <div className={cn("uc-hero-stats", minFee === undefined && "is-two")}>
              <div className="uc-hero-stat">
                <span className="uc-hero-stat-value">{course.programmes.length}</span>
                <span className="uc-hero-stat-label">{programmeCountLabel}</span>
              </div>
              <div className="uc-hero-stat">
                <span className="uc-hero-stat-value">{course.universityCount}</span>
                <span className="uc-hero-stat-label">{universityCountLabel}</span>
              </div>
              {minFee !== undefined ? (
                <div className="uc-hero-stat">
                  <span className="uc-hero-stat-value is-fee">{formatInr(minFee)}</span>
                  <span className="uc-hero-stat-label">Fees from</span>
                </div>
              ) : null}
            </div>
          </div>
        </header>

        <CourseGroupToolbar
          gridId={gridId}
          courseName={course.shortName}
          showSort={sortedProgrammes.length > 1}
        />

        <div id={gridId} className="uc-grid">
          {sortedProgrammes.map((programme, defaultIndex) => {
            const media = getUniversityMedia({
              id: programme.universityId,
              slug: programme.universityId,
              name: programme.universityName,
              campusImage: programme.universityImage,
              logo: logoByUniversityId.get(programme.universityId),
            });
            const rawSemesters =
              programme.semesterCount !== undefined ? String(programme.semesterCount).trim() : "";
            const hasSemesterCount =
              rawSemesters.length > 0 && rawSemesters !== "—" && rawSemesters !== "-";
            const semesterValue = hasSemesterCount ? rawSemesters : "NA";
            const modeValue = formatModeLabel(programme.mode);
            const modeCategory = resolveModeCategory(modeValue);

            if (isSingleUniversityList) {
              return (
                <article
                  key={programme.id}
                  data-mode={modeCategory}
                  data-fee={programme.verifiedTotalTuition ?? Number.MAX_SAFE_INTEGER}
                  data-duration-months={parseDurationMonths(programme.duration)}
                  data-relevance-index={relevanceIndexMap.get(programme.id) ?? defaultIndex}
                  data-default-index={defaultIndex}
                  className="uc-prog-card"
                >
                  <div className="uc-prog-hero">
                    <div className="uc-prog-photo">
                      {(programme.programmeImage ?? media.cover) ? (
                        <UniversityCampusMedia
                          src={programme.programmeImage ?? media.cover!}
                          universityName={programme.universityName}
                          universityShortName={programme.universityShortName}
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                          priority={defaultIndex === 0}
                          showBottomOverlay={false}
                          imageClassName="object-center"
                        />
                      ) : null}
                    </div>

                    <div aria-hidden="true" className="uc-prog-overlay" />

                    <div className="uc-prog-uni-badge">
                      <div className="uc-prog-logo-wrap">
                        <UniversityLogoImage
                          src={media.logo}
                          universityName={programme.universityName}
                          width={36}
                          height={36}
                          imageClassName="uc-prog-logo-img"
                        />
                      </div>
                      <span className="uc-prog-uni-name">{programme.universityName}</span>
                    </div>

                    <div className="uc-prog-overlay-bottom">
                      <h3 className="uc-prog-title">{programme.programName}</h3>

                      <div className="uc-prog-pills">
                        <span className="uc-prog-pill">
                          <Clock aria-hidden="true" size={14} className="uc-prog-pill-icon" />
                          <span className="uc-prog-pill-text">{programme.duration || "—"}</span>
                        </span>
                        <span className="uc-prog-pill">
                          <Globe aria-hidden="true" size={14} className="uc-prog-pill-icon" />
                          <span className="uc-prog-pill-text">{modeValue}</span>
                        </span>
                        {hasSemesterCount ? (
                          <span className="uc-prog-pill is-semesters">
                            <Calendar aria-hidden="true" size={14} className="uc-prog-pill-icon" />
                            <span className="uc-prog-pill-text">{`${rawSemesters} Sem`}</span>
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <div className="uc-prog-bottom">
                    <Link href={programme.href} className="uc-view-btn uc-prog-view-btn">
                      <span>View details</span>
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>

                    <CourseCounsellorButton
                      universityId={programme.universityId}
                      universityName={programme.universityName}
                      courseId={programme.id}
                      courseName={programme.programName || course.shortName}
                    />
                  </div>
                </article>
              );
            }

            return (
              <article
                key={programme.id}
                data-mode={modeCategory}
                data-fee={programme.verifiedTotalTuition ?? Number.MAX_SAFE_INTEGER}
                data-duration-months={parseDurationMonths(programme.duration)}
                data-relevance-index={relevanceIndexMap.get(programme.id) ?? defaultIndex}
                data-default-index={defaultIndex}
                className="uc-card"
              >
                <div className="uc-media-wrap">
                  <div className="uc-card-media">
                    <UniversityCampusMedia
                      src={programme.programmeImage ?? media.cover}
                      universityName={programme.universityName}
                      universityShortName={programme.universityShortName}
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      priority={defaultIndex === 0}
                      showBottomOverlay={false}
                      imageClassName="object-center"
                    />
                    <div aria-hidden="true" className="uc-media-scrim" />
                  </div>

                  {modeCategory === "online" ? (
                    <span className="uc-online-chip">
                      <Globe aria-hidden="true" size={13} className="uc-online-chip-icon" />
                      <span>Online</span>
                    </span>
                  ) : null}

                  <div className="uc-logo-tile">
                    <UniversityLogoImage
                      src={media.logo}
                      universityName={programme.universityName}
                      width={50}
                      height={50}
                      imageClassName="uc-logo-img"
                    />
                  </div>
                </div>

                <div className="uc-card-body">
                  <h3 className="uc-uni-name">{programme.universityName}</h3>
                  <p className="uc-course-name line-clamp-2">
                    {course.programmes.length > course.universityCount
                      ? programme.programName
                      : course.shortName}
                  </p>

                  <div className="uc-stats-strip">
                    <div className="uc-stat-tile">
                      <span aria-hidden="true" className="uc-stat-icon-box">
                        <Clock size={16} strokeWidth={2} />
                      </span>
                      <span className="uc-stat-label">DURATION</span>
                      <span className="uc-stat-value">{programme.duration || "—"}</span>
                    </div>
                    <div className="uc-stat-tile">
                      <span aria-hidden="true" className="uc-stat-icon-box">
                        <Globe size={16} strokeWidth={2} />
                      </span>
                      <span className="uc-stat-label">MODE</span>
                      <span className="uc-stat-value">{modeValue}</span>
                    </div>
                    <div className="uc-stat-tile">
                      <span aria-hidden="true" className="uc-stat-icon-box">
                        <Calendar size={16} strokeWidth={2} />
                      </span>
                      <span className="uc-stat-label">SEMESTERS</span>
                      <span className={cn("uc-stat-value", !hasSemesterCount && "is-muted")}>
                        {semesterValue}
                      </span>
                    </div>
                  </div>

                  <div className="uc-actions-row">
                    <Link href={programme.href} className="uc-view-btn">
                      <span>View details</span>
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>

                    <CourseCounsellorButton
                      universityId={programme.universityId}
                      universityName={programme.universityName}
                      courseId={programme.id}
                      courseName={programme.programName || course.shortName}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
