import {
  PROGRAMS_CATALOG,
  SPECIALIZATIONS_CATALOG,
  UNIVERSITIES_CATALOG,
  type DeliveryMode,
  type ProgramRecord,
} from "@/features/universities/client";
import { resolveProgrammeImage } from "@/lib/programme-media";
import { resolveUniversityMediaUrl } from "@/utils/media";

import {
  COURSES_DIRECTORY,
  INITIAL_COURSE_FILTERS,
  filterAndSortCourses,
  type CourseDirectoryItem,
} from "./courses-catalog-data";

export type CourseGroupLevelSlug = "pg" | "executive" | "doctorate" | "ug";

export type CourseGroupIconKind = "cap" | "laptop" | "chart" | "book" | "briefcase" | "default";

export type CourseTintCategory = "management" | "tech" | "commerce" | "arts" | "executive";

export interface CourseGroupLevelConfig {
  readonly slug: CourseGroupLevelSlug;
  readonly name: string;
  readonly subLabel: string;
}

export interface GroupedCourseUniversity {
  readonly id: string;
  readonly name: string;
  readonly shortName: string;
  readonly logo?: string | undefined;
}

/** Editable homepage & grouped-course level order and labels. */
export const COURSE_GROUP_LEVELS: readonly CourseGroupLevelConfig[] = [
  { slug: "pg", name: "PG Courses", subLabel: "After Graduation" },
  { slug: "ug", name: "UG Courses", subLabel: "After 12th" },
  { slug: "doctorate", name: "Doctorate", subLabel: "Doctoral programmes" },
  { slug: "executive", name: "Executive & Certification", subLabel: "Working professionals" },
];

export const DEFAULT_COURSE_GROUP_LEVEL: CourseGroupLevelSlug = "pg";

export interface GroupedCourseProgramme {
  readonly id: string;
  readonly href: string;
  readonly programName: string;
  readonly programShortCode: string;
  readonly universityId: string;
  readonly universityName: string;
  readonly universityShortName: string;
  readonly universityImage?: string | undefined;
  readonly programmeImage?: string | undefined;
  readonly country?: string | null | undefined;
  readonly duration: string;
  readonly semesterCount?: number | undefined;
  readonly termLabelUnit?: string | undefined;
  readonly verifiedTotalTuition?: number | undefined;
  readonly tuitionSummaryText: string;
  readonly verifiedPerSemesterTuition?: number | undefined;
  readonly hasTracks: boolean;
  readonly specializations?: readonly string[] | undefined;
  readonly mode?: DeliveryMode | string | undefined;
  readonly isDoctorate: boolean;
  readonly relevanceScore: number;
}

export interface GroupedCourseSummary {
  readonly slug: string;
  readonly href: string;
  readonly levelSlug: CourseGroupLevelSlug;
  readonly levelName: string;
  readonly shortName: string;
  readonly fullName?: string | undefined;
  readonly highlight?: string | undefined;
  readonly tintCategory: CourseTintCategory;
  readonly iconKind: CourseGroupIconKind;
  readonly duration?: string | undefined;
  readonly universities: readonly GroupedCourseUniversity[];
  readonly universityCount: number;
  readonly singleUniversityShortName?: string | undefined;
  readonly programmes: readonly GroupedCourseProgramme[];
  readonly topRelevanceScore: number;
}

interface CourseDescriptor {
  readonly slug: string;
  readonly levelSlug: CourseGroupLevelSlug;
  readonly shortName: string;
  readonly fullName: string;
  readonly iconKind: CourseGroupIconKind;
}

const LEVEL_NAME_BY_SLUG: Record<CourseGroupLevelSlug, string> = {
  pg: "PG Courses",
  executive: "Executive & Certification",
  doctorate: "Doctorate",
  ug: "UG Courses",
};

function hasWord(text: string, word: string): boolean {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(text);
}

function normalizeShortDuration(rawDuration: string): string {
  const withoutParens = rawDuration.split("(")[0] ?? rawDuration;
  const withoutSlash = withoutParens.split("/")[0] ?? withoutParens;
  return withoutSlash.trim();
}

function normalizeFallbackDescriptor(
  course: CourseDirectoryItem,
  levelSlug: CourseGroupLevelSlug,
): CourseDescriptor {
  const uniEscaped = course.universityName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const stripped = course.fullTitle
    .replace(new RegExp(uniEscaped, "gi"), "")
    .replace(/\b(online|full[- ]time)\b/gi, "")
    .replace(/\s*[-—]+\s*/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const slug = (stripped || course.slug)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return {
    slug,
    levelSlug,
    shortName: course.shortName || stripped || course.fullTitle,
    fullName: stripped || course.fullTitle,
    iconKind: "default",
  };
}

function deriveCourseGroupDescriptor(
  course: CourseDirectoryItem,
  program: ProgramRecord | undefined,
): CourseDescriptor {
  const primaryText = `${course.shortName} ${course.slug} ${course.fullTitle}`.toLowerCase();
  const combinedText = `${primaryText} ${(program?.degreeType ?? "").toLowerCase()}`;

  const isExecutive =
    program?.programmeCategory === "Executive Diploma" ||
    primaryText.includes("executive diploma") ||
    (hasWord(primaryText, "pgp") && !hasWord(primaryText, "pgdm"));

  const levelSlug: CourseGroupLevelSlug =
    course.level === "Doctorate"
      ? "doctorate"
      : isExecutive
        ? "executive"
        : course.level === "UG"
          ? "ug"
          : "pg";

  // Executive & Certification
  if (levelSlug === "executive") {
    if (
      program?.programmeCategory === "Executive Diploma" ||
      primaryText.includes("executive diploma")
    ) {
      return {
        slug: "executive-diploma",
        levelSlug,
        shortName: "Executive Diploma",
        fullName: "Executive Diploma Programme",
        iconKind: "briefcase",
      };
    }
    if (hasWord(primaryText, "pgp")) {
      return {
        slug: "pgp",
        levelSlug,
        shortName: "PGP",
        fullName: "Post Graduate Programme",
        iconKind: "briefcase",
      };
    }
  }

  // Doctorate
  if (levelSlug === "doctorate" || hasWord(combinedText, "dba")) {
    return {
      slug: "online-dba",
      levelSlug: "doctorate",
      shortName: "Online DBA",
      fullName: "Doctor of Business Administration",
      iconKind: "briefcase",
    };
  }

  // PG Courses
  if (hasWord(combinedText, "pgdm")) {
    return {
      slug: "pgdm",
      levelSlug: "pg",
      shortName: "PGDM",
      fullName: "Post Graduate Diploma in Management",
      iconKind: "cap",
    };
  }
  if (hasWord(combinedText, "mba")) {
    const isFlexibleMba = /2\s*[-–]\s*4\s*years?/i.test(primaryText);
    return isFlexibleMba
      ? {
        slug: "online-mba-flexible",
        levelSlug: "pg",
        shortName: "Online MBA (2-4 Years)",
        fullName: "Master of Business Administration",
        iconKind: "cap",
      }
      : {
        slug: "online-mba",
        levelSlug: "pg",
        shortName: "Online MBA",
        fullName: "Master of Business Administration",
        iconKind: "cap",
      };
  }
  if (hasWord(combinedText, "mca")) {
    return {
      slug: "online-mca",
      levelSlug: "pg",
      shortName: "Online MCA",
      fullName: "Master of Computer Applications",
      iconKind: "laptop",
    };
  }
  if (combinedText.includes("m.com") || hasWord(combinedText, "mcom")) {
    return {
      slug: "online-mcom",
      levelSlug: "pg",
      shortName: "Online M.Com",
      fullName: "Master of Commerce",
      iconKind: "chart",
    };
  }
  if (combinedText.includes("m.sc") || hasWord(combinedText, "msc")) {
    return {
      slug: "online-msc",
      levelSlug: "pg",
      shortName: "Online M.Sc",
      fullName: "Master of Science",
      iconKind: "laptop",
    };
  }
  if (levelSlug === "pg" && hasWord(combinedText, "ma")) {
    return {
      slug: "online-ma",
      levelSlug: "pg",
      shortName: "Online MA",
      fullName: "Master of Arts",
      iconKind: "book",
    };
  }

  // UG Courses
  if (hasWord(combinedText, "bba")) {
    return {
      slug: "online-bba",
      levelSlug: "ug",
      shortName: "Online BBA",
      fullName: "Bachelor of Business Administration",
      iconKind: "chart",
    };
  }
  if (hasWord(combinedText, "bca")) {
    return {
      slug: "online-bca",
      levelSlug: "ug",
      shortName: "Online BCA",
      fullName: "Bachelor of Computer Applications",
      iconKind: "laptop",
    };
  }
  if (combinedText.includes("b.com") || hasWord(combinedText, "bcom")) {
    return {
      slug: "online-bcom",
      levelSlug: "ug",
      shortName: "Online B.Com",
      fullName: "Bachelor of Commerce",
      iconKind: "chart",
    };
  }
  if (levelSlug === "ug" && hasWord(combinedText, "ba")) {
    return {
      slug: "online-ba",
      levelSlug: "ug",
      shortName: "Online BA",
      fullName: "Bachelor of Arts",
      iconKind: "book",
    };
  }

  return normalizeFallbackDescriptor(course, levelSlug);
}

function resolveTintCategory(descriptor: CourseDescriptor): CourseTintCategory {
  if (
    descriptor.levelSlug === "executive" ||
    descriptor.levelSlug === "doctorate" ||
    descriptor.iconKind === "briefcase"
  ) {
    return "executive";
  }
  if (descriptor.iconKind === "book") return "arts";
  if (descriptor.iconKind === "chart") return "commerce";
  if (descriptor.iconKind === "laptop") return "tech";
  return "management";
}

function buildGroupedCourses(): readonly GroupedCourseSummary[] {
  const sortedCourses = filterAndSortCourses(
    COURSES_DIRECTORY,
    INITIAL_COURSE_FILTERS,
    "relevance",
  );
  const programById = new Map(PROGRAMS_CATALOG.map((p) => [p.id, p]));
  const universityById = new Map(UNIVERSITIES_CATALOG.map((u) => [u.id, u]));
  const specializationsByProgramId = new Map<string, string[]>();
  const seenSpecsByProgramId = new Map<string, Set<string>>();

  for (const spec of SPECIALIZATIONS_CATALOG) {
    const trimmed = spec.name.trim();
    if (!trimmed) continue;
    const dedupeKey = trimmed.toLowerCase();
    const seen = seenSpecsByProgramId.get(spec.programId) ?? new Set<string>();
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    seenSpecsByProgramId.set(spec.programId, seen);

    const list = specializationsByProgramId.get(spec.programId) ?? [];
    list.push(trimmed);
    specializationsByProgramId.set(spec.programId, list);
  }

  const groups = new Map<
    string,
    {
      descriptor: CourseDescriptor;
      programmes: GroupedCourseProgramme[];
    }
  >();

  for (const course of sortedCourses) {
    const program = programById.get(course.id);
    const university = universityById.get(course.universityId);
    const descriptor = deriveCourseGroupDescriptor(course, program);
    const shortDuration = normalizeShortDuration(course.duration);

    const resolvedCover = resolveUniversityMediaUrl(
      university?.coverImageUrl ?? university?.campusImage,
    );
    const resolvedProgrammeImage = program
      ? resolveProgrammeImage(program, resolvedCover)
      : course.thumbnail;
    const programSpecializations = specializationsByProgramId.get(course.id);

    const item: GroupedCourseProgramme = {
      id: course.id,
      href: course.href,
      programName: course.fullTitle,
      programShortCode: course.shortName,
      universityId: course.universityId,
      universityName: course.universityName,
      universityShortName: course.universityShortName,
      ...(resolvedCover ? { universityImage: resolvedCover } : {}),
      ...(resolvedProgrammeImage ? { programmeImage: resolvedProgrammeImage } : {}),
      ...(university?.country !== undefined ? { country: university.country } : {}),
      duration: shortDuration,
      ...(program?.semesterCount !== undefined ? { semesterCount: program.semesterCount } : {}),
      ...(program?.termLabelUnit ? { termLabelUnit: program.termLabelUnit } : {}),
      ...(program?.verifiedTotalTuition !== undefined
        ? { verifiedTotalTuition: program.verifiedTotalTuition }
        : {}),
      tuitionSummaryText: program?.tuitionSummaryText ?? "",
      ...(program?.verifiedPerSemesterTuition !== undefined
        ? { verifiedPerSemesterTuition: program.verifiedPerSemesterTuition }
        : {}),
      hasTracks: Boolean(program?.tracks && program.tracks.length > 0),
      ...(programSpecializations && programSpecializations.length > 0
        ? { specializations: programSpecializations }
        : {}),
      ...(program?.mode
        ? { mode: program.mode }
        : program?.deliveryFormat
          ? { mode: program.deliveryFormat }
          : {}),
      isDoctorate: course.level === "Doctorate",
      relevanceScore: course.relevanceScore,
    };

    const existing = groups.get(descriptor.slug);
    if (existing) {
      existing.programmes.push(item);
    } else {
      groups.set(descriptor.slug, {
        descriptor,
        programmes: [item],
      });
    }
  }

  return Array.from(groups.values()).map(({ descriptor, programmes }) => {
    const distinctUniversitiesMap = new Map<string, GroupedCourseUniversity>();
    for (const programme of programmes) {
      if (distinctUniversitiesMap.has(programme.universityId)) continue;
      const university = universityById.get(programme.universityId);
      const resolvedLogo = resolveUniversityMediaUrl(university?.logoUrl ?? university?.logo);
      distinctUniversitiesMap.set(programme.universityId, {
        id: programme.universityId,
        name: programme.universityName,
        shortName: programme.universityShortName,
        ...(resolvedLogo ? { logo: resolvedLogo } : {}),
      });
    }
    const universities = Array.from(distinctUniversitiesMap.values());
    const universityCount = universities.length;
    const distinctDurations = Array.from(
      new Set(programmes.map((p) => p.duration).filter(Boolean)),
    );
    const commonDuration = distinctDurations.length === 1 ? distinctDurations[0] : undefined;
    const singleProgramme = programmes.length === 1 ? programmes[0] : undefined;
    const topRelevanceScore = programmes.reduce(
      (max, p) => (p.relevanceScore > max ? p.relevanceScore : max),
      0,
    );

    return {
      slug: descriptor.slug,
      href: singleProgramme ? singleProgramme.href : `/courses/${descriptor.slug}/`,
      levelSlug: descriptor.levelSlug,
      levelName: LEVEL_NAME_BY_SLUG[descriptor.levelSlug],
      shortName: descriptor.shortName,
      fullName: descriptor.fullName,
      tintCategory: resolveTintCategory(descriptor),
      iconKind: descriptor.iconKind,
      ...(commonDuration ? { duration: commonDuration } : {}),
      universities,
      universityCount,
      ...(universityCount === 1 && universities[0]?.shortName
        ? { singleUniversityShortName: universities[0].shortName }
        : {}),
      programmes,
      topRelevanceScore,
    };
  });
}

export const GROUPED_COURSES: readonly GroupedCourseSummary[] = buildGroupedCourses();

export function getGroupedCourseBySlug(slug: string): GroupedCourseSummary | undefined {
  return GROUPED_COURSES.find((course) => course.slug === slug);
}

export function getAllGroupedCourseStaticParams(): { courseSlug: string }[] {
  return GROUPED_COURSES.filter((course) => course.programmes.length > 1).map((course) => ({
    courseSlug: course.slug,
  }));
}

export function getVisibleGroupedCourseLevels(): readonly CourseGroupLevelConfig[] {
  return COURSE_GROUP_LEVELS.filter((level) =>
    GROUPED_COURSES.some((course) => course.levelSlug === level.slug),
  );
}

const MAX_HOMEPAGE_COURSE_TILES = 7;

export function filterGroupedCoursesByLevel(levelSlug: CourseGroupLevelSlug): {
  readonly visibleCourses: readonly GroupedCourseSummary[];
  readonly totalProgrammesCount: number;
  readonly viewAllHref: string;
} {
  const matching = GROUPED_COURSES.filter((course) => course.levelSlug === levelSlug);
  const totalProgrammesCount = matching.reduce((sum, group) => sum + group.programmes.length, 0);

  return {
    visibleCourses: matching.slice(0, MAX_HOMEPAGE_COURSE_TILES),
    totalProgrammesCount,
    viewAllHref: `/courses/?level=${levelSlug}`,
  };
}
