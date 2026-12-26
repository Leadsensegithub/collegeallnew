import { resolveUniversityMediaUrl } from "@/utils/media";

export interface UniversityMediaSet {
  readonly cover?: string;
  readonly logo?: string;
}

export interface UniversityMediaLookupInput {
  readonly slug?: string | null | undefined;
  readonly id?: string | null | undefined;
  readonly name?: string | null | undefined;
  readonly coverImageUrl?: string | null | undefined;
  readonly campusImage?: string | null | undefined;
  readonly logoUrl?: string | null | undefined;
  readonly logo?: string | null | undefined;
}

function normalizeUniversityKey(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

const UNIVERSITY_MEDIA_BY_SLUG: Readonly<Record<string, UniversityMediaSet>> = {
  "golden-gate-university": {
    cover: "/images/universities/golden-gate/campus.webp",
    logo: "/images/universities/ggu-logo.jpg",
  },
  "edgewood-university": {
    cover: "/images/universities/edgewood/campus.webp",
    logo: "/images/universities/edgewoo-logo.png",
  },
  esgci: {
    cover: "/images/universities/esgci/campus.jpg",
    logo: "/images/universities/esgci-logo.png",
  },
  "paris-school-of-business": {
    cover: "/images/universities/paris-school-of-business/campus.webp",
    logo: "/images/universities/psb-logo.png",
  },
  "london-school-of-management-and-technology": {
    cover: "/images/universities/lsmt/campus.jpg",
    logo: "/images/universities/lsmt-logo.jpg",
  },
  "hindustan-university": {
    cover: "/images/universities/hindustan-university/campus.webp",
    logo: "/images/universities/hindustan-logo.webp",
  },
  liba: {
    cover: "/images/universities/liba/campus.webp",
    logo: "/images/universities/liba.webp",
  },
  "bharathidasan-university": {
    cover: "/images/universities/bharathidasan-university/campus.webp",
    logo: "/images/universities/bdu.webp",
  },
  bharathidasan: {
    cover: "/images/universities/bharathidasan-university/campus.webp",
    logo: "/images/universities/bdu.webp",
  },
  "amrita-university": {
    cover: "/images/universities/amrita/campus.webp",
    logo: "/images/universities/amirta-fav.png",
  },
  "jain-university": {
    logo: "/images/universities/jain.webp",
  },
  "manipal-university": {
    logo: "/images/universities/manipal.webp",
  },
  "op-jindal-global-university": {
    logo: "/images/universities/op-jindal.webp",
  },
  "vivekananda-global-university": {
    logo: "/images/universities/vgu.webp",
  },
  "rushford-business-school": {
    cover: "/images/universities/rushford/campus.jpg",
    logo: "/images/universities/rbs-logo.png",
  },
};

const UNIVERSITY_MEDIA_BY_NORMALIZED_NAME: Readonly<Record<string, UniversityMediaSet>> = {
  goldengateuniversity: UNIVERSITY_MEDIA_BY_SLUG["golden-gate-university"]!,
  edgewooduniversity: UNIVERSITY_MEDIA_BY_SLUG["edgewood-university"]!,
  esgci: UNIVERSITY_MEDIA_BY_SLUG.esgci!,
  parisschoolofbusiness: UNIVERSITY_MEDIA_BY_SLUG["paris-school-of-business"]!,
  londonschoolofmanagementandtechnology:
    UNIVERSITY_MEDIA_BY_SLUG["london-school-of-management-and-technology"]!,
  hindustanuniversity: UNIVERSITY_MEDIA_BY_SLUG["hindustan-university"]!,
  hindustaninstituteoftechnologyandscience: UNIVERSITY_MEDIA_BY_SLUG["hindustan-university"]!,
  hindustaninstituteoftechnologyscience: UNIVERSITY_MEDIA_BY_SLUG["hindustan-university"]!,
  liba: UNIVERSITY_MEDIA_BY_SLUG.liba!,
  loyolainstituteofbusinessadministration: UNIVERSITY_MEDIA_BY_SLUG.liba!,
  loyolainstituteofbusinessadministrationliba: UNIVERSITY_MEDIA_BY_SLUG.liba!,
  bharathidasanuniversity: UNIVERSITY_MEDIA_BY_SLUG["bharathidasan-university"]!,
  amritauniversity: UNIVERSITY_MEDIA_BY_SLUG["amrita-university"]!,
  jainuniversity: UNIVERSITY_MEDIA_BY_SLUG["jain-university"]!,
  manipaluniversity: UNIVERSITY_MEDIA_BY_SLUG["manipal-university"]!,
  opjindalglobaluniversity: UNIVERSITY_MEDIA_BY_SLUG["op-jindal-global-university"]!,
  vivekanandaglobaluniversity: UNIVERSITY_MEDIA_BY_SLUG["vivekananda-global-university"]!,
  rushfordbusinessschool: UNIVERSITY_MEDIA_BY_SLUG["rushford-business-school"]!,
};

/**
 * Resolves cover photo and logo paths for a university.
 * Priority:
 * 1) Explicit API / record fields (`coverImageUrl` / `campusImage`, `logoUrl` / `logo`)
 * 2) Exact slug lookup in local project media map
 * 3) Normalized alphanumeric name fallback lookup
 */
export function getUniversityMedia(university: UniversityMediaLookupInput): UniversityMediaSet {
  const apiCover = resolveUniversityMediaUrl(university.coverImageUrl ?? university.campusImage);
  const apiLogo = resolveUniversityMediaUrl(university.logoUrl ?? university.logo);

  const slugMatch = university.slug
    ? UNIVERSITY_MEDIA_BY_SLUG[university.slug.trim().toLowerCase()]
    : undefined;
  const idMatch =
    !slugMatch && university.id
      ? UNIVERSITY_MEDIA_BY_SLUG[university.id.trim().toLowerCase()]
      : undefined;
  const normalizedNameMatch =
    !slugMatch && !idMatch && university.name
      ? UNIVERSITY_MEDIA_BY_NORMALIZED_NAME[normalizeUniversityKey(university.name)]
      : undefined;

  const fallbackMatch = slugMatch ?? idMatch ?? normalizedNameMatch;

  const cover = apiCover ?? fallbackMatch?.cover;
  const logo = apiLogo ?? fallbackMatch?.logo;

  return {
    ...(cover !== undefined ? { cover } : {}),
    ...(logo !== undefined ? { logo } : {}),
  };
}
