import {
  ELIGIBILITY_CATALOG,
  PROGRAMS_CATALOG,
  UNIVERSITIES_CATALOG,
  type DeliveryMode,
  type ProgramLevel,
  type ProgramRecord,
} from "@/features/universities/client";
import { resolveProgrammeImage } from "@/lib/programme-media";
import { getUniversityMedia } from "@/lib/university-media";

export const TOTAL_UNIVERSITIES_COUNT = UNIVERSITIES_CATALOG.length;

export type CourseArea =
  | "Management"
  | "Arts & Humanities"
  | "Science"
  | "Commerce"
  | "Computer Applications"
  | "More Areas";

export type CourseCategoryKey = "all" | "ug" | "pg" | "doctorate" | "online" | CourseArea;

export type CourseStudyMode = "Online" | "On-Campus" | "Flexible / Distance";

export type CourseLevelFilterOption = ProgramLevel | "Online";

export type CourseSortOption = "relevance" | "name-asc" | "name-desc";

export interface CourseDirectoryFilters {
  query: string;
  levels: readonly CourseLevelFilterOption[];
  areas: readonly CourseArea[];
  studyModes: readonly CourseStudyMode[];
}

export interface CourseDirectoryItem {
  readonly id: string;
  readonly slug: string;
  readonly href: string;
  readonly universityId: string;
  readonly universityName: string;
  readonly universityShortName: string;
  readonly universityLogo?: string | undefined;
  readonly country?: string | null | undefined;
  readonly shortName: string;
  readonly fullTitle: string;
  readonly level: ProgramLevel;
  readonly isOnline: boolean;
  readonly studyMode: CourseStudyMode;
  readonly mode?: DeliveryMode | undefined;
  readonly area: CourseArea;
  readonly duration: string;
  readonly qualification: string;
  readonly thumbnail: string;
  readonly badgeLabel: string;
  readonly accreditation?: readonly string[] | undefined;
  readonly relevanceScore: number;
  readonly searchText: string;
}

export interface CourseCategoryTab {
  readonly key: CourseCategoryKey;
  readonly label: string;
}

export const COURSE_CATEGORY_TABS: readonly CourseCategoryTab[] = [
  { key: "all", label: "All Courses" },
  { key: "ug", label: "UG Programmes" },
  { key: "pg", label: "PG Programmes" },
  { key: "doctorate", label: "Doctorate" },
  { key: "online", label: "Online Programmes" },
  { key: "Management", label: "Management" },
  { key: "Arts & Humanities", label: "Arts & Humanities" },
  { key: "Science", label: "Science" },
  { key: "Commerce", label: "Commerce" },
  { key: "Computer Applications", label: "Computer Applications" },
  { key: "More Areas", label: "More Areas" },
];

export const COURSE_AREA_OPTIONS: readonly {
  readonly value: CourseArea;
  readonly label: string;
}[] = [
  { value: "Management", label: "Management" },
  { value: "Arts & Humanities", label: "Arts & Humanities" },
  { value: "Science", label: "Science" },
  { value: "Commerce", label: "Commerce" },
  { value: "Computer Applications", label: "Computer Applications" },
  { value: "More Areas", label: "More Areas" },
];

export const COURSE_LEVEL_OPTIONS: readonly {
  readonly value: CourseLevelFilterOption;
  readonly label: string;
}[] = [
  { value: "UG", label: "UG" },
  { value: "PG", label: "PG" },
  { value: "Doctorate", label: "Doctorate" },
  { value: "Online", label: "Online" },
];

export const COURSE_STUDY_MODE_OPTIONS: readonly CourseStudyMode[] = [
  "Online",
  "On-Campus",
  "Flexible / Distance",
];

export const INITIAL_COURSE_FILTERS: CourseDirectoryFilters = {
  query: "",
  levels: [],
  areas: [],
  studyModes: [],
};

function resolveStudyMode(program: ProgramRecord): {
  studyMode: CourseStudyMode;
  isOnline: boolean;
} {
  const modeLower = program.learningMode.toLowerCase();
  if (program.deliveryFormat === "Online" || modeLower.includes("online")) {
    return { studyMode: "Online", isOnline: true };
  }
  if (program.deliveryFormat === "On-Campus" || modeLower.includes("on-campus")) {
    return { studyMode: "On-Campus", isOnline: false };
  }
  return { studyMode: "Flexible / Distance", isOnline: false };
}

function resolveCourseArea(program: ProgramRecord): CourseArea {
  const key =
    `${program.id} ${program.slug} ${program.name} ${program.department ?? ""}`.toLowerCase();

  if (
    key.includes("healthcare") ||
    key.includes("generative-ai") ||
    key.includes("ai-data-science") ||
    key.includes("algorithmic-trading") ||
    key.includes("investment-analysis")
  ) {
    return "More Areas";
  }
  if (key.includes("mca") || key.includes("bca") || key.includes("computer")) {
    return "Computer Applications";
  }
  if (
    key.includes("bcom") ||
    key.includes("b.com") ||
    key.includes("mcom") ||
    key.includes("m.com") ||
    key.includes("corporate-finance")
  ) {
    return "Commerce";
  }
  if (
    key.includes("english") ||
    key.includes("economics") ||
    key.includes("history") ||
    key.includes("political") ||
    key.includes("public-administration") ||
    program.shortCode === "MA"
  ) {
    return "Arts & Humanities";
  }
  if (key.includes("msc") || key.includes("m.sc") || key.includes("science")) {
    return "Science";
  }
  return "Management";
}

function computeBaseRelevance(program: ProgramRecord): number {
  let score = 0;
  if (
    program.slug.includes("pgdm") ||
    program.slug.includes("mba") ||
    program.slug.includes("dba")
  ) {
    score += 40;
  }
  if (
    program.slug.includes("mca") ||
    program.slug.includes("bba") ||
    program.slug.includes("bca")
  ) {
    score += 30;
  }
  if (
    program.deliveryFormat === "Online" ||
    program.learningMode.toLowerCase().includes("online")
  ) {
    score += 15;
  }
  if (program.verifiedTotalTuition !== undefined || (program.tracks?.length ?? 0) > 0) score += 10;
  return score;
}

/**
 * Normalizes existing partner program records without duplicating data or inventing course facts.
 */
export const COURSES_DIRECTORY: readonly CourseDirectoryItem[] = PROGRAMS_CATALOG.map((program) => {
  const university = UNIVERSITIES_CATALOG.find((u) => u.id === program.universityId);
  const eligibility = ELIGIBILITY_CATALOG.find((e) => e.programId === program.id);
  const universityMedia = university ? getUniversityMedia(university) : undefined;
  const { studyMode, isOnline } = resolveStudyMode(program);
  const area = resolveCourseArea(program);

  const qualification = eligibility?.minimumQualification ?? "";
  const universitySlug = university?.slug ?? program.universityId;
  const universityName = university?.name ?? program.universityId;
  const universityShortName = university?.shortName ?? universityName;
  const modeDisplay = program.mode ?? (isOnline ? "Online" : studyMode);

  const searchTokens = [
    program.shortCode,
    program.name,
    program.degreeType,
    program.level,
    program.department ?? "",
    program.mode ?? "",
    program.learningMode,
    universityName,
    universityShortName,
    university?.country ?? "",
    area,
    qualification,
    program.programNote ?? "",
    ...(program.accreditation ?? []),
    ...program.highlights,
    ...(program.careerOutcomes ?? []),
  ]
    .join(" ")
    .toLowerCase();

  return {
    id: program.id,
    slug: program.slug,
    href: `/universities/${universitySlug}/${program.slug}/`,
    universityId: program.universityId,
    universityName,
    universityShortName,
    ...(universityMedia?.logo ? { universityLogo: universityMedia.logo } : {}),
    ...(university?.country !== undefined ? { country: university.country } : {}),
    shortName: program.shortCode,
    fullTitle: program.name,
    level: program.level,
    isOnline,
    studyMode,
    ...(program.mode !== undefined ? { mode: program.mode } : {}),
    area,
    duration: program.duration.split("(")[0]!.trim(),
    qualification,
    thumbnail: resolveProgrammeImage(program, universityMedia?.cover ?? university?.campusImage),
    badgeLabel: `${program.level} · ${modeDisplay}`,
    ...(program.accreditation !== undefined ? { accreditation: program.accreditation } : {}),
    relevanceScore: computeBaseRelevance(program),
    searchText: searchTokens,
  };
});

export function getActiveCategoryKey(filters: CourseDirectoryFilters): CourseCategoryKey {
  const { levels, areas, studyModes } = filters;

  if (levels.length === 1 && areas.length === 0 && studyModes.length === 0) {
    if (levels[0] === "UG") return "ug";
    if (levels[0] === "PG") return "pg";
    if (levels[0] === "Doctorate") return "doctorate";
    if (levels[0] === "Online") return "online";
  }
  if (levels.length === 0 && areas.length === 1 && studyModes.length === 0) {
    return areas[0]!;
  }
  if (
    levels.length === 0 &&
    areas.length === 0 &&
    studyModes.length === 1 &&
    studyModes[0] === "Online"
  ) {
    return "online";
  }
  if (levels.length === 0 && areas.length === 0 && studyModes.length === 0) {
    return "all";
  }
  return "all";
}

export function filterAndSortCourses(
  courses: readonly CourseDirectoryItem[],
  filters: CourseDirectoryFilters,
  sortBy: CourseSortOption,
): readonly CourseDirectoryItem[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  const filtered = courses.filter((course) => {
    if (normalizedQuery) {
      const terms = normalizedQuery.split(/\s+/).filter(Boolean);
      const matchesAllTerms = terms.every((term) => course.searchText.includes(term));
      if (!matchesAllTerms) return false;
    }

    if (filters.levels.length > 0) {
      const matchesLevel = filters.levels.some((lvl) => {
        if (lvl === "Online") return course.isOnline;
        if (lvl === "Executive") {
          const lower = course.searchText;
          return (
            course.level === "Executive" ||
            lower.includes("executive diploma") ||
            (/\bpgp\b/.test(course.shortName.toLowerCase()) &&
              !/\bpgdm\b/.test(course.shortName.toLowerCase()))
          );
        }
        return course.level === lvl;
      });
      if (!matchesLevel) return false;
    }

    if (filters.areas.length > 0 && !filters.areas.includes(course.area)) {
      return false;
    }

    if (filters.studyModes.length > 0 && !filters.studyModes.includes(course.studyMode)) {
      return false;
    }

    return true;
  });

  const sorted = [...filtered];
  if (sortBy === "name-asc") {
    sorted.sort(
      (a, b) => a.shortName.localeCompare(b.shortName) || a.fullTitle.localeCompare(b.fullTitle),
    );
  } else if (sortBy === "name-desc") {
    sorted.sort(
      (a, b) => b.shortName.localeCompare(a.shortName) || b.fullTitle.localeCompare(a.fullTitle),
    );
  } else {
    sorted.sort((a, b) => {
      if (normalizedQuery) {
        const aExact = a.shortName.toLowerCase().includes(normalizedQuery) ? 1 : 0;
        const bExact = b.shortName.toLowerCase().includes(normalizedQuery) ? 1 : 0;
        if (bExact !== aExact) return bExact - aExact;
      }
      return b.relevanceScore - a.relevanceScore || a.fullTitle.localeCompare(b.fullTitle);
    });
  }

  return sorted;
}

export const COUNSELLOR_COURSE_OPTIONS: readonly string[] = Array.from(
  new Set(COURSES_DIRECTORY.map((c) => c.shortName)),
);

const VALID_AREAS = new Set<CourseArea>(COURSE_AREA_OPTIONS.map((a) => a.value));
const VALID_STUDY_MODES = new Set<CourseStudyMode>(COURSE_STUDY_MODE_OPTIONS);

export interface SearchParamsReader {
  get(name: string): string | null;
  getAll(name: string): string[];
}

export function parseCourseFiltersFromSearchParams(
  params: SearchParamsReader,
): CourseDirectoryFilters {
  const levels: CourseLevelFilterOption[] = [];
  const mode = params.get("mode")?.trim().toLowerCase();
  if (mode === "online") {
    levels.push("Online");
  }

  for (const raw of params.getAll("level")) {
    const normalized = raw.trim().toLowerCase();
    if (normalized === "ug" && !levels.includes("UG")) levels.push("UG");
    if (normalized === "pg" && !levels.includes("PG")) levels.push("PG");
    if (normalized === "doctorate" && !levels.includes("Doctorate")) levels.push("Doctorate");
    if (normalized === "executive" && !levels.includes("Executive")) levels.push("Executive");
    if (normalized === "online" && !levels.includes("Online")) levels.push("Online");
  }

  const areas: CourseArea[] = [];
  for (const raw of params.getAll("area")) {
    const candidate = raw.trim() as CourseArea;
    if (VALID_AREAS.has(candidate) && !areas.includes(candidate)) {
      areas.push(candidate);
    }
  }

  const studyModes: CourseStudyMode[] = [];
  for (const raw of params.getAll("study")) {
    const candidate = raw.trim() as CourseStudyMode;
    if (VALID_STUDY_MODES.has(candidate) && !studyModes.includes(candidate)) {
      studyModes.push(candidate);
    }
  }

  return {
    query: params.get("q") ?? "",
    levels,
    areas,
    studyModes,
  };
}

export function buildCoursesFilterUrl(
  basePath: string,
  filters: Pick<CourseDirectoryFilters, "levels" | "areas" | "studyModes">,
): string {
  const qs = new URLSearchParams();
  if (filters.levels.includes("Online")) {
    qs.set("mode", "online");
  }
  for (const level of filters.levels) {
    if (level !== "Online") {
      qs.append("level", level.toLowerCase());
    }
  }
  for (const area of filters.areas) {
    qs.append("area", area);
  }
  for (const mode of filters.studyModes) {
    qs.append("study", mode);
  }
  const queryString = qs.toString();
  return queryString ? `${basePath}?${queryString}` : basePath;
}
