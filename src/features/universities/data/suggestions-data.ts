import { PROGRAMS_CATALOG, UNIVERSITIES_CATALOG, UNIVERSITY_PROFILES } from "./catalog";
import type { ProgramRecord, UniversityEntry, UniversityProfile } from "../types";

export type ProgramAvailabilityFilter = "all" | "ug" | "pg" | "doctorate" | "both";
export type OnlineAvailabilityFilter = "all" | "online" | "campus-or-distance";

export interface UniversitySuggestionFilters {
  query: string;
  state: string;
  city: string;
  programLevel: ProgramAvailabilityFilter;
  onlineMode: OnlineAvailabilityFilter;
  universityType: string;
}

export interface UniversitySuggestionItem {
  readonly university: UniversityEntry;
  readonly profile?: UniversityProfile | undefined;
  readonly programs: readonly ProgramRecord[];
  readonly programCount: number;
  readonly hasUg: boolean;
  readonly hasPg: boolean;
  readonly hasDoctorate: boolean;
  readonly hasOnline: boolean;
  readonly hasOnCampusOrDistance: boolean;
}

export interface CityDirectoryGroup {
  readonly city: string;
  readonly state: string;
  readonly universities: readonly UniversitySuggestionItem[];
}

export interface StateDirectoryGroup {
  readonly state: string;
  readonly universityCount: number;
  readonly cities: readonly CityDirectoryGroup[];
}

export const INITIAL_SUGGESTION_FILTERS: UniversitySuggestionFilters = {
  query: "",
  state: "all",
  city: "all",
  programLevel: "all",
  onlineMode: "all",
  universityType: "all",
};

const FEATURED_SLUG_ORDER = [
  "bharathidasan-university",
  "liba",
  "amrita-university",
  "hindustan-university",
] as const;

/**
 * Joins existing university catalog records, verified profiles, and program lists
 * without duplicating university definitions or inventing metrics.
 */
export const UNIVERSITY_SUGGESTIONS: readonly UniversitySuggestionItem[] = UNIVERSITIES_CATALOG.map(
  (university) => {
    const profile = UNIVERSITY_PROFILES.find((p) => p.universityId === university.id);
    const programs = PROGRAMS_CATALOG.filter((p) => p.universityId === university.id);

    const hasUg =
      programs.some((p) => p.level === "UG") || university.courseTypes.includes("UG Courses");
    const hasPg =
      programs.some((p) => p.level === "PG") || university.courseTypes.includes("PG Courses");
    const hasDoctorate =
      programs.some((p) => p.level === "Doctorate") || university.courseTypes.includes("Doctorate");
    const hasOnline =
      programs.some(
        (p) => p.deliveryFormat === "Online" || p.learningMode.toLowerCase().includes("online"),
      ) || university.courseTypes.includes("Online Courses");
    const hasOnCampusOrDistance =
      programs.some(
        (p) =>
          p.deliveryFormat === "On-Campus" ||
          p.learningMode.toLowerCase().includes("campus") ||
          p.learningMode.toLowerCase().includes("distance"),
      ) || university.courseTypes.includes("Distance Education");

    return {
      university,
      profile,
      programs,
      programCount: programs.length,
      hasUg,
      hasPg,
      hasDoctorate,
      hasOnline,
      hasOnCampusOrDistance,
    };
  },
);

export const FEATURED_UNIVERSITY_SUGGESTIONS: readonly UniversitySuggestionItem[] =
  FEATURED_SLUG_ORDER.map((slug) =>
    UNIVERSITY_SUGGESTIONS.find((item) => item.university.slug === slug),
  ).filter((item): item is UniversitySuggestionItem => item !== undefined);

export const SUGGESTION_STATE_OPTIONS: readonly string[] = Array.from(
  new Set(UNIVERSITY_SUGGESTIONS.map((item) => item.university.state).filter(Boolean)),
);

export function getSuggestionCitiesForState(state: string): readonly string[] {
  const source =
    state === "all"
      ? UNIVERSITY_SUGGESTIONS
      : UNIVERSITY_SUGGESTIONS.filter((item) => item.university.state === state);

  return Array.from(new Set(source.map((item) => item.university.city).filter(Boolean)));
}

export const LOCATION_DIRECTORY_GROUPS: readonly StateDirectoryGroup[] =
  SUGGESTION_STATE_OPTIONS.map((state) => {
    const stateItems = UNIVERSITY_SUGGESTIONS.filter((item) => item.university.state === state);
    const cities = Array.from(
      new Set(stateItems.map((item) => item.university.city).filter(Boolean)),
    ).map((city) => ({
      city,
      state,
      universities: stateItems.filter((item) => item.university.city === city),
    }));

    return {
      state,
      universityCount: stateItems.length,
      cities,
    };
  });

export function filterUniversitySuggestions(
  items: readonly UniversitySuggestionItem[],
  filters: UniversitySuggestionFilters,
): readonly UniversitySuggestionItem[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return items.filter((item) => {
    const { university, programs } = item;

    if (normalizedQuery) {
      const matchesName = university.name.toLowerCase().includes(normalizedQuery);
      const matchesShort = university.shortName.toLowerCase().includes(normalizedQuery);
      const matchesCity = university.city.toLowerCase().includes(normalizedQuery);
      const matchesState = university.state.toLowerCase().includes(normalizedQuery);
      const matchesCategory = university.courseCategory.toLowerCase().includes(normalizedQuery);
      const matchesProgram = programs.some(
        (p) =>
          p.name.toLowerCase().includes(normalizedQuery) ||
          p.shortCode.toLowerCase().includes(normalizedQuery),
      );
      if (
        !matchesName &&
        !matchesShort &&
        !matchesCity &&
        !matchesState &&
        !matchesCategory &&
        !matchesProgram
      ) {
        return false;
      }
    }

    if (filters.state !== "all" && university.state !== filters.state) {
      return false;
    }

    if (filters.city !== "all" && university.city !== filters.city) {
      return false;
    }

    if (filters.programLevel === "ug" && !item.hasUg) {
      return false;
    }
    if (filters.programLevel === "pg" && !item.hasPg) {
      return false;
    }
    if (filters.programLevel === "doctorate" && !item.hasDoctorate) {
      return false;
    }
    if (filters.programLevel === "both" && !(item.hasUg && item.hasPg)) {
      return false;
    }

    if (filters.onlineMode === "online" && !item.hasOnline) {
      return false;
    }
    if (filters.onlineMode === "campus-or-distance" && !item.hasOnCampusOrDistance) {
      return false;
    }

    if (filters.universityType !== "all" && university.universityType !== filters.universityType) {
      return false;
    }

    return true;
  });
}
