/**
 * Reusable display-only presentation overrides for university logos across the
 * navbar and hero surfaces. Original assets in `public/images/universities/`
 * remain untouched for SEO metadata and structured data; entries with excessive
 * transparent/white whitespace reference losslessly trimmed copies in
 * `public/brand/university-logos/`.
 */

export interface LogoBoxAdjustment {
  /** Container padding (CSS length, e.g. "6px"). */
  readonly padding?: string;
  /** Maximum image width inside the container (CSS length/percent). */
  readonly maxWidth?: string;
  /** Maximum image height inside the container (CSS length/percent). */
  readonly maxHeight?: string;
}

export interface UniversityLogoPresentation {
  /** Optional trimmed/dedicated asset for the navbar variant. */
  readonly navbarSrc?: string;
  /** Optional trimmed/dedicated asset for the hero / badge variants. */
  readonly heroSrc?: string;
  readonly navbar?: LogoBoxAdjustment;
  readonly hero?: LogoBoxAdjustment;
}

export const UNIVERSITY_LOGO_PRESENTATION: Readonly<Record<string, UniversityLogoPresentation>> = {
  liba: {
    navbarSrc: "/images/universities/header-logos/liba.webp",
    heroSrc: "/brand/university-logos/liba-trimmed.webp",
    navbar: { padding: "2px", maxWidth: "100%", maxHeight: "100%" },
    hero: { padding: "8px", maxWidth: "100%", maxHeight: "100%" },
  },
  "bharathidasan-university": {
    navbarSrc: "/images/universities/header-logos/bharathidasan.webp",
    heroSrc: "/brand/university-logos/bdu-trimmed.webp",
    navbar: { padding: "2px", maxWidth: "100%", maxHeight: "100%" },
    hero: { padding: "8px", maxWidth: "100%", maxHeight: "100%" },
  },
  "amrita-university": {
    navbarSrc: "/brand/university-logos/amrita-header-trimmed.webp",
    heroSrc: "/brand/university-logos/amrita-trimmed.png",
    navbar: { padding: "2px", maxWidth: "100%", maxHeight: "100%" },
    hero: { padding: "8px", maxWidth: "100%", maxHeight: "100%" },
  },
  "hindustan-university": {
    navbarSrc: "/brand/university-logos/hindustan-header-trimmed.webp",
    heroSrc: "/brand/university-logos/hindustan-trimmed.webp",
    navbar: { padding: "2px", maxWidth: "100%", maxHeight: "100%" },
    hero: { padding: "8px", maxWidth: "100%", maxHeight: "100%" },
  },
  "golden-gate-university": {
    navbar: { padding: "1px", maxWidth: "100%", maxHeight: "100%" },
    hero: { padding: "7px", maxWidth: "100%", maxHeight: "100%" },
  },
  "rushford-business-school": {
    navbarSrc: "/brand/university-logos/rbs-trimmed.png",
    heroSrc: "/brand/university-logos/rbs-trimmed.png",
    navbar: { padding: "2px", maxWidth: "100%", maxHeight: "100%" },
    hero: { padding: "8px", maxWidth: "100%", maxHeight: "100%" },
  },
  "edgewood-university": {
    navbarSrc: "/brand/university-logos/edgewood-trimmed.png",
    heroSrc: "/brand/university-logos/edgewood-trimmed.png",
    navbar: { padding: "2px", maxWidth: "100%", maxHeight: "100%" },
    hero: { padding: "8px", maxWidth: "100%", maxHeight: "100%" },
  },
  esgci: {
    navbarSrc: "/brand/university-logos/esgci-trimmed.png",
    heroSrc: "/brand/university-logos/esgci-trimmed.png",
    navbar: { padding: "4px", maxWidth: "140px", maxHeight: "100%" },
    hero: { padding: "10px", maxWidth: "100%", maxHeight: "100%" },
  },
  "paris-school-of-business": {
    navbar: { padding: "3px", maxWidth: "100%", maxHeight: "100%" },
    hero: { padding: "9px", maxWidth: "100%", maxHeight: "100%" },
  },
  "london-school-of-management-and-technology": {
    navbarSrc: "/brand/university-logos/lsmt-trimmed.jpg",
    heroSrc: "/brand/university-logos/lsmt-trimmed.jpg",
    navbar: { padding: "1px", maxWidth: "100%", maxHeight: "100%" },
    hero: { padding: "8px", maxWidth: "100%", maxHeight: "100%" },
  },
};

export function getUniversityLogoPresentation(
  slug: string | null | undefined,
): UniversityLogoPresentation | undefined {
  if (!slug) return undefined;
  return UNIVERSITY_LOGO_PRESENTATION[slug.trim().toLowerCase()];
}
