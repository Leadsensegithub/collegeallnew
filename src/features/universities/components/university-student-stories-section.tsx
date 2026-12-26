import type { UniversityProfile } from "../types";
import { UniversityStudentStoriesCarousel } from "./university-student-stories-carousel";
import "./university-student-stories-section.css";

interface UniversityStudentStoriesSectionProps {
  profile: UniversityProfile;
  headingId?: string | undefined;
}

export function UniversityStudentStoriesSection({
  profile,
  headingId = "university-student-stories-heading",
}: UniversityStudentStoriesSectionProps) {
  const stories = (profile.studentStories ?? []).filter(
    (story) =>
      story.name.trim().length > 0 &&
      story.programme.trim().length > 0 &&
      story.quote.trim().length > 0,
  );

  if (stories.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby={headingId} className="uss-section">
      <div className="container-site uss-container">
        <UniversityStudentStoriesCarousel
          stories={stories}
          headerCopy={
            <header className="uss-header-copy">
              <span className="uss-pill">STUDENT STORIES</span>
              <h2 id={headingId} className="uss-title">
                Real people. Real careers.
              </h2>
            </header>
          }
        />
      </div>
    </section>
  );
}
