import { getUniversityLogoPresentation } from "./logo-presentation";
import { UNIVERSITIES_CATALOG } from "./universities-data";

export interface ResolvedNavbarBrand {
  readonly universityId: string;
  readonly slug: string;
  readonly name: string;
  readonly logoSrc: string;
  readonly alt: string;
  readonly href: string;
}

/**
 * Extracts the university slug only from exact `/universities/[universitySlug]/`
 * profile URLs without brittle substring matching.
 */
export function extractUniversitySlugFromPath(pathname: string | null | undefined): string | null {
  if (!pathname) return null;
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 2 && segments[0] === "universities" && segments[1]) {
    return segments[1];
  }
  return null;
}

/**
 * Resolves dedicated navbar header logo branding from `UNIVERSITIES_CATALOG` for a university slug.
 * Falls back to `university.logo` if `headerLogo` is absent, or returns `null` when the slug
 * is unknown or has no logo asset so callers fall back to the default CollegeAll brand logo.
 */
export function resolveUniversityBrandBySlug(
  universitySlug: string | null | undefined,
): ResolvedNavbarBrand | null {
  if (!universitySlug) return null;

  const university = UNIVERSITIES_CATALOG.find((entry) => entry.slug === universitySlug);
  const presentation = university ? getUniversityLogoPresentation(university.slug) : undefined;
  const logoSrc = presentation?.navbarSrc ?? university?.headerLogo ?? university?.logo;
  if (!university || !logoSrc) return null;

  return {
    universityId: university.id,
    slug: university.slug,
    name: university.name,
    logoSrc,
    alt: `${university.name} logo`,
    href: `/universities/${university.slug}/`,
  };
}

/**
 * Resolves university navbar branding from an explicit `universitySlug` or exact
 * `/universities/[universitySlug]/` route path.
 */
export function resolveUniversityBrand(options: {
  universitySlug?: string | null | undefined;
  currentPath?: string | null | undefined;
}): ResolvedNavbarBrand | null {
  const slug = options.universitySlug ?? extractUniversitySlugFromPath(options.currentPath);
  return resolveUniversityBrandBySlug(slug);
}
