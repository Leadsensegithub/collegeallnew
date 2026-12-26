import type { UniversityProfile } from "../types";
import { UniversityFacultyCarousel } from "./university-faculty-carousel";
import "./university-faculty-section.css";
import { isLegacyFacultySectionUniversity } from "./university-showcase-sections";

interface UniversityFacultySectionProps {
  profile: UniversityProfile;
  headingId?: string | undefined;
}

export function UniversityFacultySection({
  profile,
  headingId = "university-faculty-heading",
}: UniversityFacultySectionProps) {
  if (!isLegacyFacultySectionUniversity(profile)) {
    return null;
  }

  const faculty = profile.faculty ?? [];
  if (faculty.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby={headingId} className="ufs-section">
      <header className="ufs-header">
        <span className="ufs-pill">OUR FACULTY</span>
        <h2 id={headingId} className="ufs-title">
          Learn from globally renowned experts
        </h2>
        <p className="ufs-sub-desktop">
          Faculty from leading institutions and industry bring academic depth and real-world
          experience to every programme.
        </p>
        <p className="ufs-sub-mobile">Academic depth and real-world experience.</p>
      </header>

      <UniversityFacultyCarousel faculty={faculty} />
    </section>
  );
}
