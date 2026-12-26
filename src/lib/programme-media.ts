import { getUniversityMedia } from "@/lib/university-media";
import { resolveUniversityMediaUrl } from "@/utils/media";

export interface ProgrammeImageLookupInput {
  readonly id?: string | null | undefined;
  readonly universityId?: string | null | undefined;
  readonly slug?: string | null | undefined;
  readonly heroImage?: string | null | undefined;
}

const DEFAULT_FALLBACK_CAMPUS_IMAGE = "/images/universities/campus.webp";

/**
 * Dynamically resolves a course card / hero image from its parent university's
 * structured campus asset (`public/images/universities/<university>/campus.*`)
 * so every programme belonging to a university displays that university's campus
 * photo consistently without hardcoding images per course.
 */
export function resolveProgrammeImage(
  program: ProgrammeImageLookupInput,
  fallbackCampusImage?: string | null,
): string {
  const explicitHero = resolveUniversityMediaUrl(program.heroImage);
  if (explicitHero) return explicitHero;

  const universityMedia = getUniversityMedia({
    id: program.universityId,
    slug: program.universityId,
    campusImage: fallbackCampusImage,
  });

  return universityMedia.cover ?? DEFAULT_FALLBACK_CAMPUS_IMAGE;
}
