import { Award, Download, Globe, ShieldCheck } from "lucide-react";

import type {
  UniversityEntry,
  UniversityProfile,
  UniversitySampleCertificatePoint,
} from "../types";
import { UniversitySampleCertificatePreview } from "./university-sample-certificate-preview";
import "./university-sample-certificate-section.css";

interface UniversitySampleCertificateSectionProps {
  university: UniversityEntry;
  profile: UniversityProfile;
  headingId?: string | undefined;
}

const DEFAULT_TITLE = "A degree that opens doors, globally recognized.";

function splitTitleAtComma(title: string): {
  readonly firstLine: string;
  readonly secondLine?: string | undefined;
} {
  const commaIndex = title.indexOf(",");
  if (commaIndex === -1) {
    return { firstLine: title };
  }

  const firstLine = title.slice(0, commaIndex + 1).trim();
  const secondLine = title.slice(commaIndex + 1).trim();
  if (!secondLine) {
    return { firstLine: title };
  }

  return { firstLine, secondLine };
}

function isSameOriginPath(url: string): boolean {
  return url.startsWith("/") && !url.startsWith("//");
}

function renderPointIcon(icon: UniversitySampleCertificatePoint["icon"]) {
  switch (icon) {
    case "globe":
      return <Globe aria-hidden="true" className="usc-point-svg" strokeWidth={2.1} />;
    case "shield":
      return <ShieldCheck aria-hidden="true" className="usc-point-svg" strokeWidth={2.1} />;
    case "badge":
    default:
      return <Award aria-hidden="true" className="usc-point-svg" strokeWidth={2.1} />;
  }
}

function getPointIconToneClass(icon: UniversitySampleCertificatePoint["icon"]): string {
  switch (icon) {
    case "globe":
      return "is-globe";
    case "shield":
      return "is-shield";
    case "badge":
    default:
      return "is-badge";
  }
}

export function UniversitySampleCertificateSection({
  university,
  profile,
  headingId = "university-sample-certificate-heading",
}: UniversitySampleCertificateSectionProps) {
  const certificate = profile.sampleCertificate;
  const imageSrc = certificate?.image.trim();

  if (!certificate || !imageSrc) {
    return null;
  }

  const resolvedTitle = certificate.title?.trim() || DEFAULT_TITLE;
  const resolvedDescription =
    certificate.description?.trim() ||
    `Every ${university.shortName} Online graduate receives a degree certificate valid for higher education, government jobs and corporate careers.`;
  const resolvedDownloadUrl = certificate.downloadUrl?.trim() || imageSrc;
  const points = (certificate.points ?? []).filter(
    (point) => point.title.trim().length > 0 && point.text.trim().length > 0,
  );
  const { firstLine, secondLine } = splitTitleAtComma(resolvedTitle);
  const imageAlt = `Sample degree certificate of ${university.shortName}`;
  const isLocalDownload = isSameOriginPath(resolvedDownloadUrl);

  return (
    <section aria-labelledby={headingId} className="usc-section">
      <div className="container-site usc-container">
        <div className="usc-grid">
          <div className="usc-intro">
            <span className="usc-pill">SAMPLE CERTIFICATE</span>
            <h2 id={headingId} className="usc-title">
              {firstLine}
              {secondLine ? <span className="usc-title-highlight">{secondLine}</span> : null}
            </h2>
            <p className="usc-desc">{resolvedDescription}</p>
          </div>

          <div className="usc-media">
            <UniversitySampleCertificatePreview image={imageSrc} alt={imageAlt} />
          </div>

          <div className="usc-details">
            {points.length > 0 ? (
              <ul className="usc-points">
                {points.map((point) => (
                  <li key={point.title} className="usc-point-row">
                    <span
                      aria-hidden="true"
                      className={`usc-point-tile ${getPointIconToneClass(point.icon)}`}
                    >
                      {renderPointIcon(point.icon)}
                    </span>
                    <div className="usc-point-copy">
                      <h3 className="usc-point-title">{point.title}</h3>
                      <p className="usc-point-text">{point.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : null}

            <a
              href={resolvedDownloadUrl}
              {...(isLocalDownload
                ? { download: true }
                : { target: "_blank", rel: "noopener noreferrer" })}
              className="usc-download-btn"
            >
              <Download aria-hidden="true" size={18} strokeWidth={2.2} />
              <span>Download sample certificate</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
