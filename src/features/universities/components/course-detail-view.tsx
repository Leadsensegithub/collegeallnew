import { resolveProgrammeImage } from "@/lib/programme-media";
import { getUniversityMedia } from "@/lib/university-media";

import type { ResolvedCourseBundle } from "../types";
import { CourseBentoBody, CourseBentoStickyBar } from "./course-bento-body";
import { CourseDetailHero } from "./course-detail-hero";
import { CourseSupplementaryCards } from "./course-supplementary-cards";

function resolveCourseHeroImage(
  bundle: ResolvedCourseBundle,
  fallbackCampusImage?: string,
): string {
  const { university, profile, program } = bundle;
  return resolveProgrammeImage(
    program,
    profile.heroImage?.trim() ||
      university.heroImage?.trim() ||
      fallbackCampusImage?.trim(),
  );
}

interface CourseDetailViewProps {
  bundle: ResolvedCourseBundle;
}

export function CourseDetailView({ bundle }: CourseDetailViewProps) {
  const media = getUniversityMedia(bundle.university);
  const heroImage = resolveCourseHeroImage(bundle, media.cover);

  return (
    <div className="bg-white">
      <CourseDetailHero bundle={bundle} heroImage={heroImage} />

      <CourseBentoBody
        bundle={bundle}
        admissionSection={<CourseSupplementaryCards bundle={bundle} section="admission" />}
        faqSection={<CourseSupplementaryCards bundle={bundle} section="faqs" />}
      />
      <CourseBentoStickyBar bundle={bundle} />
    </div>
  );
}
