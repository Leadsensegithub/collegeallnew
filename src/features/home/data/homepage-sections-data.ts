import {
  COURSE_GROUP_LEVELS,
  DEFAULT_COURSE_GROUP_LEVEL,
  GROUPED_COURSES,
  filterGroupedCoursesByLevel,
  getVisibleGroupedCourseLevels,
  type CourseGroupIconKind,
  type CourseGroupLevelConfig,
  type CourseGroupLevelSlug,
  type CourseTintCategory,
  type GroupedCourseSummary,
  type GroupedCourseUniversity,
} from "@/features/courses/data/grouped-courses-data";
import {
  UNIVERSITIES_CATALOG,
  resolveUniversityDestinationHref,
} from "@/features/universities/client";

export {
  COURSE_GROUP_LEVELS,
  DEFAULT_COURSE_GROUP_LEVEL,
  GROUPED_COURSES,
  filterGroupedCoursesByLevel,
  getVisibleGroupedCourseLevels,
  type CourseGroupIconKind,
  type CourseGroupLevelConfig,
  type CourseGroupLevelSlug,
  type CourseTintCategory,
  type GroupedCourseSummary,
  type GroupedCourseUniversity,
};

export function buildTopCourseCards(): readonly GroupedCourseSummary[] {
  return GROUPED_COURSES;
}

export interface HomepageTestimonialItem {
  readonly id: string;
  readonly name: string;
  readonly role?: string;
  readonly programme: string;
  readonly quote: string;
  readonly rating?: number;
  readonly sourceUrl: string;
  readonly sourceLabel: string;
}

export const HOMEPAGE_TESTIMONIALS: readonly HomepageTestimonialItem[] = [
  {
    id: "gayathri-v",
    name: "Gayathri V",
    role: "Digital Marketing Manager, Yogic Breathe",
    programme: "Online PGDM, LIBA",
    quote:
      "The faculty provided exceptional guidance, making virtual learning engaging and impactful.",
    sourceUrl:
      "https://libaonlinepgdm.jaroeducation.com/loyola-institute-of-business-administration/liba",
    sourceLabel: "LIBA Online PGDM",
  },
  {
    id: "nithya-sree",
    name: "Nithya Sree",
    role: "HR professional",
    programme: "Online MBA (HR), Amrita Online",
    quote: "I am proud of the decision I made.",
    sourceUrl: "https://onlineamrita.com/video/student-testimonials/nithya-sree-online-mba/",
    sourceLabel: "Amrita Online",
  },
  {
    id: "vishal-surendran",
    name: "Vishal Surendran",
    role: "Mechanical engineer, UAE",
    programme: "Online MBA (Operations), Amrita Online",
    quote: "I was really confused about what to do.",
    sourceUrl:
      "https://onlineamrita.com/video/student-testimonials/vishal-surendran-online-mba-operations/",
    sourceLabel: "Amrita Online",
  },
  {
    id: "barasima-tshilungu-guelord",
    name: "Barasima Tshilungu Guelord",
    programme: "MBA Healthcare, Hindustan CODE",
    quote: "Studying with CODE has been a remarkable experience.",
    sourceUrl: "https://admissions.hindustanuniv.ac.in/Hinduniversity/mca",
    sourceLabel: "Hindustan CODE",
  },
];

/** Deduplicates testimonial records by id and normalized student name + programme. */
export function getUniqueHomepageTestimonials(
  items: readonly HomepageTestimonialItem[] = HOMEPAGE_TESTIMONIALS,
): readonly HomepageTestimonialItem[] {
  const seenIds = new Set<string>();
  const seenSignatures = new Set<string>();
  const unique: HomepageTestimonialItem[] = [];

  for (const item of items) {
    const idKey = item.id.trim().toLowerCase();
    const signatureKey = `${item.name.trim().toLowerCase()}::${item.programme.trim().toLowerCase()}`;
    if (seenIds.has(idKey) || seenSignatures.has(signatureKey)) continue;
    seenIds.add(idKey);
    seenSignatures.add(signatureKey);
    unique.push(item);
  }

  return unique;
}

export interface TrustedUniversityLogoItem {
  readonly id: string;
  readonly name: string;
  readonly displayLabel: string;
  readonly logo: string;
  readonly href: string;
}

export function getTrustedUniversitiesForStrip(): readonly TrustedUniversityLogoItem[] {
  const byId = new Map(UNIVERSITIES_CATALOG.map((u) => [u.id, u]));

  const liba = byId.get("liba");
  const amrita = byId.get("amrita-university");
  const bdu = byId.get("bharathidasan");
  const hindustan = byId.get("hindustan-university");

  return [
    ...(liba && liba.logo
      ? [
          {
            id: liba.id,
            name: liba.name,
            displayLabel: "LIBA",
            logo: liba.logo,
            href: resolveUniversityDestinationHref(liba),
          },
        ]
      : []),
    ...(amrita && amrita.logo
      ? [
          {
            id: amrita.id,
            name: amrita.name,
            displayLabel: "AMRITA",
            logo: amrita.logo,
            href: resolveUniversityDestinationHref(amrita),
          },
        ]
      : []),
    ...(bdu && bdu.logo
      ? [
          {
            id: bdu.id,
            name: bdu.name,
            displayLabel: "BDU",
            logo: bdu.logo,
            href: resolveUniversityDestinationHref(bdu),
          },
        ]
      : []),
    ...(hindustan && hindustan.logo
      ? [
          {
            id: hindustan.id,
            name: hindustan.name,
            displayLabel: "HINDUSTAN",
            logo: hindustan.logo,
            href: resolveUniversityDestinationHref(hindustan),
          },
        ]
      : []),
  ];
}
