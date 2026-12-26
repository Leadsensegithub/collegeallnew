import { resolveProgrammeImage } from "@/lib/programme-media";
import { getUniversityMedia } from "@/lib/university-media";

import type { SuggestedCourseItem } from "../components/course-suggested-carousel";
import type { ProgramRecord, ResolvedCourseBundle, SpecializationRecord, UniversityEntry } from "../types";
import { PROGRAMS_CATALOG, SPECIALIZATIONS_CATALOG, UNIVERSITIES_CATALOG } from "./catalog";

export type CanonicalProgrammeCategory =
  | "dba"
  | "phd"
  | "pgdm"
  | "mba"
  | "mca"
  | "mcom"
  | "msc"
  | "ma"
  | "bba"
  | "bca"
  | "bcom"
  | "pgp"
  | "executive-diploma"
  | string;

function hasToken(text: string, token: string): boolean {
  const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(text);
}

/**
 * Classifies a programme into a strict canonical category based on its level,
 * slug, shortCode, degreeType, and name so unrelated programmes (e.g. MBA vs MCA,
 * DBA vs PhD) are never mixed.
 */
export function resolveProgrammeCategory(program: Pick<
  ProgramRecord,
  "slug" | "shortCode" | "name" | "degreeType" | "level" | "programmeCategory"
>): CanonicalProgrammeCategory {
  const text = `${program.slug} ${program.shortCode} ${program.degreeType} ${program.name}`.toLowerCase();

  if (
    program.level === "Doctorate" ||
    hasToken(text, "dba") ||
    hasToken(text, "phd") ||
    text.includes("doctor of business administration") ||
    text.includes("doctorate of business administration") ||
    text.includes("doctor of philosophy")
  ) {
    if (hasToken(text, "phd") || text.includes("doctor of philosophy")) {
      return "phd";
    }
    if (hasToken(text, "dba") || text.includes("business administration")) {
      return "dba";
    }
    return `doctorate:${program.slug}`;
  }

  if (
    program.programmeCategory === "Executive Diploma" ||
    text.includes("executive diploma")
  ) {
    return "executive-diploma";
  }

  if (hasToken(text, "pgdm") || text.includes("post graduate diploma in management")) {
    return "pgdm";
  }
  if (hasToken(text, "mba") || text.includes("master of business administration")) {
    return "mba";
  }
  if (hasToken(text, "mca") || text.includes("master of computer applications")) {
    return "mca";
  }
  if (hasToken(text, "m.com") || hasToken(text, "mcom") || text.includes("master of commerce")) {
    return "mcom";
  }
  if (hasToken(text, "m.sc") || hasToken(text, "msc") || text.includes("master of science")) {
    return "msc";
  }
  if (hasToken(text, "ma") || text.includes("master of arts")) {
    return "ma";
  }
  if (hasToken(text, "bba") || text.includes("bachelor of business administration")) {
    return "bba";
  }
  if (hasToken(text, "bca") || text.includes("bachelor of computer applications")) {
    return "bca";
  }
  if (hasToken(text, "b.com") || hasToken(text, "bcom") || text.includes("bachelor of commerce")) {
    return "bcom";
  }
  if (hasToken(text, "pgp") || text.includes("post graduate programme")) {
    return "pgp";
  }

  return `${program.level.toLowerCase()}:${program.degreeType.trim().toLowerCase() || program.shortCode.trim().toLowerCase() || program.slug}`;
}

export interface SuggestedCourseSourceCatalog {
  readonly programs?: readonly ProgramRecord[];
  readonly universities?: readonly UniversityEntry[];
  readonly specializations?: readonly SpecializationRecord[];
}

export function buildSuggestedCourses(
  bundle: ResolvedCourseBundle,
  catalogOverrides: SuggestedCourseSourceCatalog = {},
): readonly SuggestedCourseItem[] {
  const { university, program, specializations } = bundle;
  const allPrograms = catalogOverrides.programs ?? PROGRAMS_CATALOG;
  const allUniversities = catalogOverrides.universities ?? UNIVERSITIES_CATALOG;
  const allSpecializations = catalogOverrides.specializations ?? SPECIALIZATIONS_CATALOG;

  const universityById = new Map(allUniversities.map((u) => [u.id, u]));
  const currentCategory = resolveProgrammeCategory(program);

  const currentSpecTokens = new Set(
    specializations
      .flatMap((s) => s.name.toLowerCase().split(/[^a-z0-9]+/))
      .filter((t) => t.length >= 3),
  );

  const specsByProgramId = new Map<string, string[]>();
  for (const spec of allSpecializations) {
    const existing = specsByProgramId.get(spec.programId) ?? [];
    existing.push(spec.name.toLowerCase());
    specsByProgramId.set(spec.programId, existing);
  }

  const strictMatches = allPrograms
    .filter((candidate) => {
      if (candidate.id === program.id) return false;
      if (candidate.level !== program.level) return false;
      return resolveProgrammeCategory(candidate) === currentCategory;
    })
    .map((candidate) => {
      const candidateUni = universityById.get(candidate.universityId);
      if (!candidateUni) return null;

      let score = 0;
      const isOtherUniversity = candidate.universityId !== university.id;
      if (isOtherUniversity) score += 100;
      if (candidate.shortCode === program.shortCode) score += 20;
      if (
        candidate.deliveryFormat === program.deliveryFormat ||
        candidate.mode === program.mode
      ) {
        score += 10;
      }

      const candSpecs = specsByProgramId.get(candidate.id) ?? [];
      if (currentSpecTokens.size > 0 && candSpecs.length > 0) {
        const candTokens = new Set(
          candSpecs
            .flatMap((name) => name.split(/[^a-z0-9]+/))
            .filter((t) => t.length >= 3),
        );
        let overlap = 0;
        for (const token of currentSpecTokens) {
          if (candTokens.has(token)) overlap += 1;
        }
        score += Math.min(overlap, 4) * 10;
      }

      const media = getUniversityMedia(candidateUni);
      const shortDuration = candidate.duration.split("(")[0]?.trim() || candidate.duration;
      const learningMode =
        candidate.mode ??
        candidate.deliveryFormat ??
        (candidate.learningMode.split("(")[0]?.trim() || candidate.learningMode);

      return {
        score,
        isOtherUniversity,
        universityId: candidateUni.id,
        item: {
          id: candidate.id,
          href: `/universities/${candidateUni.slug}/${candidate.slug}/`,
          level: candidate.level.toUpperCase(),
          title: candidate.name,
          universityName: candidateUni.name,
          universityShortName: candidateUni.shortName,
          learningMode,
          duration: shortDuration,
          coverImage: resolveProgrammeImage(candidate, media.cover),
          logoImage: media.logo,
        },
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null)
    .sort((a, b) => b.score - a.score || a.item.universityName.localeCompare(b.item.universityName));

  // Prioritize other universities first; only consider same-university same-category if none exist elsewhere
  const otherUniversityMatches = strictMatches.filter((entry) => entry.isOtherUniversity);
  const pool = otherUniversityMatches.length > 0 ? otherUniversityMatches : strictMatches;

  const selected: SuggestedCourseItem[] = [];
  const seenIds = new Set<string>();
  const seenHrefs = new Set<string>();
  const usedUniversities = new Set<string>();

  // Pass 1: one top matching course per distinct university
  for (const entry of pool) {
    if (selected.length >= 6) break;
    if (usedUniversities.has(entry.universityId)) continue;
    if (seenIds.has(entry.item.id) || seenHrefs.has(entry.item.href)) continue;

    usedUniversities.add(entry.universityId);
    seenIds.add(entry.item.id);
    seenHrefs.add(entry.item.href);
    selected.push(entry.item);
  }

  // Pass 2 (only needed if a single university holds all same-category tracks, e.g. LIBA PGDM)
  for (const entry of pool) {
    if (selected.length >= 6) break;
    if (seenIds.has(entry.item.id) || seenHrefs.has(entry.item.href)) continue;

    seenIds.add(entry.item.id);
    seenHrefs.add(entry.item.href);
    selected.push(entry.item);
  }

  return selected;
}
