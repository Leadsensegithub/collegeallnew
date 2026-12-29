import { ArrowRight, Clock, Globe, GraduationCap } from "lucide-react";
import Link from "next/link";

import { UniversityCampusMedia, UniversityLogoImage } from "@/components/ui/university-campus-media";
import { getUniversityMedia } from "@/lib/university-media";

import type { GroupedCourseProgramme, GroupedCourseSummary } from "../data/grouped-courses-data";
import { CourseGroupToolbar } from "./course-group-controls";
import "./online-mba-view.css";

interface OnlineMbaViewProps {
  course: GroupedCourseSummary;
}

function formatModeLabel(mode?: string): string {
  if (!mode) return "Online";
  if (/online/i.test(mode)) return "Online";
  return mode;
}

function resolveModeCategory(modeLabel: string): "online" | "on-campus" {
  return /online/i.test(modeLabel) ? "online" : "on-campus";
}

function stripFeeMentions(text: string): string {
  return text
    .replace(/\bfees?\s*,?\s*/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function renderTitleParts(shortName: string) {
  const trimmed = shortName.trim();
  const lastSpaceIdx = trimmed.lastIndexOf(" ");
  if (lastSpaceIdx > 0) {
    return (
      <>
        <span>{trimmed.slice(0, lastSpaceIdx + 1)}</span>
        <span className="omba-title-accent">{trimmed.slice(lastSpaceIdx + 1)}</span>
      </>
    );
  }
  return <span>{trimmed}</span>;
}

/**
 * Minimal light-theme comparison view scoped exclusively to /courses/online-mba/.
 * Preserves existing dynamic data, links, mode filtering, and enquiry dialog
 * while omitting all fee displays and the "Sort by" control.
 */
export function OnlineMbaView({ course }: OnlineMbaViewProps) {
  const gridId = `uc-grid-${course.slug}`;
  const logoByUniversityId = new Map(course.universities.map((u) => [u.id, u.logo]));

  const programmes: readonly GroupedCourseProgramme[] = course.programmes;
  const programmeCount = programmes.length;
  const universityCount = course.universityCount;
  const durationLabel = course.duration?.trim() || "";

  const subtitleBase = stripFeeMentions(course.fullName || course.shortName);
  const subtitle = subtitleBase
    ? `${subtitleBase}. Compare universities, duration and mode.`
    : "Compare universities, duration and mode.";

  const facts: { key: string; value: string; label: string }[] = [];
  if (programmeCount > 0) {
    facts.push({
      key: "programmes",
      value: String(programmeCount),
      label: programmeCount === 1 ? "Programme" : "Programmes",
    });
  }
  if (universityCount > 0) {
    facts.push({
      key: "universities",
      value: String(universityCount),
      label: universityCount === 1 ? "University" : "Universities",
    });
  }
  if (durationLabel) {
    facts.push({
      key: "duration",
      value: durationLabel,
      label: "Duration",
    });
  }

  return (
    <section aria-labelledby="course-group-heading" className="omba-scope">
      <div className="omba-container">
        <header className="omba-hero">
          <div className="omba-hero-main">
            <nav aria-label="Breadcrumb" className="omba-breadcrumb">
              <ol>
                <li>
                  <Link href="/" className="omba-breadcrumb-link">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="omba-breadcrumb-sep">
                  ›
                </li>
                <li>
                  <Link href="/courses/" className="omba-breadcrumb-link">
                    Courses
                  </Link>
                </li>
                <li aria-hidden="true" className="omba-breadcrumb-sep">
                  ›
                </li>
                <li aria-current="page" className="omba-breadcrumb-current">
                  {course.shortName}
                </li>
              </ol>
            </nav>

            <div className="omba-title-wrap">
              <h1 id="course-group-heading" className="omba-title">
                {renderTitleParts(course.shortName)}
              </h1>
              <span aria-hidden="true" className="omba-title-bar" />
            </div>

            <p className="omba-subtitle">{subtitle}</p>

            {facts.length > 0 ? (
              <p className="omba-facts">
                {facts.map((fact, idx) => (
                  <span key={fact.key} className="inline-flex items-center gap-2.5">
                    {idx > 0 ? <span aria-hidden="true" className="omba-fact-dot" /> : null}
                    <span>
                      <strong>{fact.value}</strong> {fact.label}
                    </span>
                  </span>
                ))}
              </p>
            ) : null}
          </div>

          <div className="omba-hero-side">
            <div className="omba-offered-group">
              <p className="omba-offered-label">Offered by</p>
              <div className="omba-logo-stack" aria-label="Offering universities">
                {course.universities.map((uni) => {
                  const uniMedia = getUniversityMedia({
                    id: uni.id,
                    slug: uni.id,
                    name: uni.name,
                    logo: uni.logo,
                  });
                  return (
                    <span key={uni.id} className="omba-logo-circle" title={uni.name}>
                      <UniversityLogoImage
                        src={uniMedia.logo}
                        universityName={uni.name}
                        width={34}
                        height={34}
                        sizes="44px"
                        imageClassName="omba-logo-circle-img"
                      />
                    </span>
                  );
                })}
              </div>
            </div>

            <a href={`#${gridId}`} className="omba-compare-btn">
              <GraduationCap aria-hidden="true" className="omba-compare-icon" />
              <span>Compare programmes</span>
            </a>
          </div>
        </header>

        <CourseGroupToolbar gridId={gridId} courseName={course.shortName} showSort={false} />

        <div id={gridId} className="omba-grid">
          {programmes.map((programme, index) => {
            const media = getUniversityMedia({
              id: programme.universityId,
              slug: programme.universityId,
              name: programme.universityName,
              campusImage: programme.universityImage,
              logo: logoByUniversityId.get(programme.universityId),
            });
            const modeLabel = formatModeLabel(programme.mode);
            const modeCategory = resolveModeCategory(modeLabel);
            const programmeDuration = programme.duration?.trim() || "";
            const displayCourseName = course.shortName;

            return (
              <Link
                key={programme.id}
                href={programme.href}
                data-mode={modeCategory}
                data-default-index={index}
                aria-label={`${programme.universityName} — ${displayCourseName}`}
                className="omba-card"
              >
                <div className="omba-card-media">
                  <UniversityCampusMedia
                    src={programme.programmeImage ?? media.cover}
                    universityName={programme.universityName}
                    universityShortName={programme.universityShortName}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    priority={index === 0}
                    showBottomOverlay={false}
                    imageClassName="omba-card-photo"
                  />
                  <span className="omba-mode-tag">
                    <Globe aria-hidden="true" className="omba-mode-icon" />
                    <span>{modeLabel}</span>
                  </span>
                </div>

                <div className="omba-card-body">
                  <div className="omba-uni-row">
                    <div className="omba-logo-tile">
                      <UniversityLogoImage
                        src={media.logo}
                        universityName={programme.universityName}
                        width={30}
                        height={30}
                        sizes="40px"
                        imageClassName="omba-logo-img"
                      />
                    </div>
                    <h2 className="omba-uni-name">{programme.universityName}</h2>
                  </div>

                  <div className="omba-meta-row">
                    <span className="omba-meta-left">
                      {programmeDuration ? (
                        <>
                          <Clock aria-hidden="true" className="omba-meta-clock" />
                          <span className="omba-meta-text">{programmeDuration}</span>
                          <span aria-hidden="true" className="omba-meta-dot" />
                        </>
                      ) : null}
                      <span className="omba-meta-text">{displayCourseName}</span>
                    </span>

                    <span className="omba-view-cta">
                      <span>View</span>
                      <ArrowRight aria-hidden="true" className="omba-view-arrow" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
