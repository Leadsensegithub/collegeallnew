import { OptimizedPicture } from "@/components/ui/optimized-picture";

import type { ResolvedCourseBundle } from "../types";
import "./course-detail-hero.css";

interface CourseDetailHeroProps {
  bundle: ResolvedCourseBundle;
  heroImage?: string | undefined;
}

function splitHeroHeading(text: string): { leading: string; highlight: string } {
  const parts = text.trim().split(/\s+/);
  if (parts.length <= 1) return { leading: "", highlight: text };
  const highlight = parts.pop()!;
  return { leading: `${parts.join(" ")} `, highlight };
}

export function CourseDetailHero({ bundle, heroImage }: CourseDetailHeroProps) {
  const { university, profile, program } = bundle;

  const heroSummary = (program.heroSummary ?? profile.heroSummary)?.trim() || "";

  const displayHeadline =
    program.level === "Doctorate" ||
    program.shortCode.toLowerCase() !== program.name.toLowerCase()
      ? program.shortCode || program.name
      : program.name;
  const { leading: headlineLeading, highlight: headlineAccent } =
    splitHeroHeading(displayHeadline);
  const resolvedHeroImage = heroImage?.trim() || "";

  return (
    <div className="cdh-shell">
      <section aria-labelledby="course-hero-title" className="cdh-hero">
        <div className="cdh-copy">
          <div className="cdh-eyebrow-row">
            <span className="cdh-eyebrow">{program.level.toUpperCase()}</span>
            <span aria-hidden="true" className="cdh-eyebrow-dash" />
          </div>

          <h1
            id="course-hero-title"
            className={displayHeadline.length > 16 ? "cdh-h1 is-compact" : "cdh-h1"}
          >
            {headlineLeading ? <span className="cdh-h1-lead">{headlineLeading}</span> : null}
            <span className="cdh-h1-accent">{headlineAccent}</span>
          </h1>

          <p className="cdh-university">from {university.name}</p>

          {heroSummary ? <p className="cdh-summary">{heroSummary}</p> : null}
        </div>

        {resolvedHeroImage ? <span aria-hidden="true" className="cdh-gold-stripe" /> : null}

        {resolvedHeroImage ? (
          <div className="cdh-photo-wrap">
            <OptimizedPicture
              src={resolvedHeroImage}
              alt={`${program.name} — ${university.name}`}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 720px, 100vw"
              className="cdh-photo-img"
            />
          </div>
        ) : null}
      </section>
    </div>
  );
}
