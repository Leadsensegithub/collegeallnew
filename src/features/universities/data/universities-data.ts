import { getUniversityMedia } from "@/lib/university-media";

import type { UniversityEntry, UniversityTypeOption } from "../types";
import { DOCTORATE_PROGRAMS } from "./doctorate-programs";

export const UNIVERSITY_TYPE_OPTIONS: readonly UniversityTypeOption[] = [
  "Government",
  "Private",
  "Deemed University",
];

/**
 * Returns the verified legal classification display label for an institution
 * without mutating the underlying filter enum (`UniversityTypeOption`).
 */
export function getUniversityClassificationLabel(
  university: Pick<UniversityEntry, "slug" | "universityType">,
): string | undefined {
  switch (university.slug) {
    case "liba":
      return "Autonomous Business School";
    case "bharathidasan-university":
      return "State Public University";
    case "amrita-university":
    case "hindustan-university":
      return "Deemed-to-be University";
    default:
      return university.universityType;
  }
}

interface DoctorateUniversityMetadata {
  readonly city: string;
  readonly state: string;
  readonly universityType: UniversityTypeOption;
  readonly courseCategory: string;
  readonly overview: string;
  readonly highlights: readonly string[];
}

const DOCTORATE_UNIVERSITY_METADATA: Readonly<Record<string, DoctorateUniversityMetadata>> = {
  "golden-gate-university": {
    city: "San Francisco",
    state: "",
    universityType: "Private",
    courseCategory: "Business & Leadership",
    overview:
      "Private non-profit university in San Francisco offering applied online doctoral education in business administration, analytics, finance, and technology.",
    highlights: ["WASC Accredited US University", "AACSB & WES Recognized", "San Francisco, US"],
  },
  "rushford-business-school": {
    city: "Lucerne, Switzerland",
    state: "",
    universityType: "Private",
    courseCategory: "Business & Management",
    overview:
      "Swiss private business school delivering flexible online doctoral programmes for senior professionals, managers, and global executives.",
    highlights: ["EduQua Certified Institution", "IACBE & ACBSP Member", "10+ DBA Specialisations"],
  },
  "edgewood-university": {
    city: "Madison",
    state: "",
    universityType: "Private",
    courseCategory: "Business & Leadership",
    overview:
      "Private university in Madison accredited by the Higher Learning Commission, offering an accelerated online DBA focused on leadership and finance.",
    highlights: ["HLC Accredited University", "ACBSP Business Accredited", "Madison, US"],
  },
  esgci: {
    city: "Paris",
    state: "",
    universityType: "Private",
    courseCategory: "Management & Strategy",
    overview:
      "Paris-based private business school recognised by the French Ministry of Higher Education, offering an applied online DBA in leadership and AI strategy.",
    highlights: ["French State Recognition", "Qualiopi & RNCP Certified", "Paris, France"],
  },
  "paris-school-of-business": {
    city: "Paris",
    state: "",
    universityType: "Private",
    courseCategory: "Management & Research",
    overview:
      "Triple Crown accredited private Grande École business school in Paris offering a Global DBA with research foundations certification from IIM Lucknow.",
    highlights: ["Triple Crown Accredited", "AACSB · AMBA · EQUIS", "Paris, France"],
  },
  "london-school-of-management-and-technology": {
    city: "London",
    state: "",
    universityType: "Private",
    courseCategory: "Management & Leadership",
    overview:
      "London-based private management institute offering a 100% online applied DBA tailored to senior executives, consultants, and entrepreneurs.",
    highlights: ["100% Online DBA", "QAHE & ACBSP Listed", "London, UK"],
  },
};

const DOCTORATE_UNIVERSITIES: readonly UniversityEntry[] = DOCTORATE_PROGRAMS.map((entry) => {
  const media = getUniversityMedia({
    slug: entry.slug,
    name: entry.university,
    coverImageUrl: entry.coverImageUrl,
    logoUrl: entry.logoUrl,
  });
  const meta = DOCTORATE_UNIVERSITY_METADATA[entry.slug];

  return {
    id: entry.slug,
    slug: entry.slug,
    name: entry.university,
    shortName: entry.university,
    city: meta?.city ?? "",
    state: meta?.state ?? "",
    country: entry.country,
    courseCategory: meta?.courseCategory ?? "Business & Management",
    courseTypes: ["Doctorate", "Online Courses"],
    ...(meta?.universityType ? { universityType: meta.universityType } : {}),
    ...(media.logo ? { logo: media.logo } : {}),
    logoUrl: media.logo ?? null,
    ...(media.cover ? { campusImage: media.cover } : {}),
    coverImageUrl: media.cover ?? null,
    overview: meta?.overview ?? "",
    highlights: meta?.highlights ?? [],
    accreditation: entry.accreditation,
    ...(entry.note !== undefined ? { note: entry.note } : {}),
  };
});

export const UNIVERSITIES_CATALOG: readonly UniversityEntry[] = [
  {
    id: "liba",
    slug: "liba",
    name: "Loyola Institute of Business Administration (LIBA)",
    shortName: "LIBA",
    city: "Chennai",
    state: "Tamil Nadu",
    courseCategory: "Business Management",
    courseTypes: ["PG Courses", "Online Courses"],
    universityType: "Private",
    campusImage: "/images/universities/liba/campus.webp",
    logo: "/images/universities/liba.webp",
    headerLogo: "/images/universities/header-logos/liba.webp",
    overview:
      "Chennai-based private autonomous Jesuit business school (est. 1979; not a university) offering AICTE-approved Online PGDM, PGP programmes, On-Campus Executive Diplomas, and Full-Time PGDM.",
    highlights: ["Autonomous Business School", "AICTE Approved PGDM", "NBA & SAQS Accredited"],
  },
  {
    id: "bharathidasan",
    slug: "bharathidasan-university",
    name: "Bharathidasan University",
    shortName: "BDU",
    city: "Tiruchirappalli",
    state: "Tamil Nadu",
    courseCategory: "Arts & Science",
    courseTypes: ["UG Courses", "PG Courses", "Distance Education", "Online Courses"],
    universityType: "Government",
    campusImage: "/images/universities/bharathidasan-university/campus.webp",
    logo: "/images/universities/bdu.webp",
    headerLogo: "/images/universities/header-logos/bharathidasan.webp",
    overview:
      "Public state university in Tiruchirappalli providing undergraduate, postgraduate, distance, and online degree tracks.",
    highlights: ["State Public University", "Arts, Science & Commerce", "Distance & Online Modes"],
  },
  {
    id: "amrita-university",
    slug: "amrita-university",
    name: "Amrita Vishwa Vidyapeetham",
    shortName: "AMRITA",
    city: "Coimbatore",
    state: "Tamil Nadu",
    courseCategory: "Engineering & Sciences",
    courseTypes: ["UG Courses", "PG Courses", "Online Courses"],
    universityType: "Deemed University",
    campusImage: "/images/universities/amrita/campus.webp",
    logo: "/images/universities/amirta-fav.png",
    headerLogo: "/images/universities/header-logos/amrita.webp",
    overview:
      "Multi-campus deemed-to-be university (UGC Act Section 3) providing engineering, sciences, business, and online degree options.",
    highlights: ["Deemed-to-be University", "Engineering & Sciences", "Kochi Campus"],
  },
  {
    id: "hindustan-university",
    slug: "hindustan-university",
    name: "Hindustan Institute of Technology and Science (HITS)",
    shortName: "HITS",
    city: "Chennai",
    state: "Tamil Nadu",
    courseCategory: "Engineering",
    courseTypes: ["UG Courses", "PG Courses", "Online Courses"],
    universityType: "Deemed University",
    campusImage: "/images/universities/hindustan-university/campus.webp",
    logo: "/images/universities/hindustan-logo.webp",
    headerLogo: "/images/universities/header-logos/hindustan.webp",
    overview:
      "Chennai-based deemed-to-be university (UGC Act Section 3) delivering undergraduate, postgraduate, and online programmes in engineering and management.",
    highlights: ["Deemed-to-be University", "Engineering & Aviation", "Chennai, Tamil Nadu"],
  },
  ...DOCTORATE_UNIVERSITIES,
];

export const COURSE_CATEGORY_OPTIONS: readonly string[] = Array.from(
  new Set(UNIVERSITIES_CATALOG.map((u) => u.courseCategory).filter(Boolean)),
);

export const STATE_OPTIONS: readonly string[] = Array.from(
  new Set(UNIVERSITIES_CATALOG.map((u) => u.state).filter(Boolean)),
);
