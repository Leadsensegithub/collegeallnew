import "server-only";

import {
  getCourseBundleBySlugs,
  PROGRAMS_CATALOG,
  UNIVERSITIES_CATALOG,
} from "@/features/universities/server";

import {
  buildScholarshipProgrammeContext,
  formatProgrammeFeeSummary,
  GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT,
} from "../programme-context";
import type { ScholarshipProgrammeContext } from "../schemas";

export { buildScholarshipProgrammeContext, formatProgrammeFeeSummary };

/**
 * Resolves and authoritatively verifies university + programme references
 * on the server so client submissions cannot tamper with programme metadata or fees.
 */
export function resolveVerifiedProgrammeContext(params: {
  universitySlug?: string | undefined;
  universityId?: string | undefined;
  programmeSlug?: string | undefined;
  programmeId?: string | undefined;
}): ScholarshipProgrammeContext | null {
  const { universitySlug, universityId, programmeSlug, programmeId } = params;

  if (
    (universitySlug === GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT.universitySlug &&
      programmeSlug === GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT.programmeSlug) ||
    (universityId === GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT.universityId &&
      programmeId === GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT.programmeId)
  ) {
    return GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT;
  }

  if (universitySlug && programmeSlug) {
    const bundle = getCourseBundleBySlugs(universitySlug, programmeSlug);
    if (!bundle) return null;
    if (universityId && bundle.university.id !== universityId) return null;
    if (programmeId && bundle.program.id !== programmeId) return null;
    return buildScholarshipProgrammeContext(bundle);
  }

  if (universityId && programmeId) {
    const uni = UNIVERSITIES_CATALOG.find((item) => item.id === universityId);
    const prog = PROGRAMS_CATALOG.find(
      (item) => item.id === programmeId && item.universityId === universityId,
    );
    if (!uni || !prog) return null;
    const bundle = getCourseBundleBySlugs(uni.slug, prog.slug);
    return bundle ? buildScholarshipProgrammeContext(bundle) : null;
  }

  return null;
}

export function getAllProgrammeSelectionOptions(): readonly ScholarshipProgrammeContext[] {
  const options: ScholarshipProgrammeContext[] = [];
  for (const prog of PROGRAMS_CATALOG) {
    const uni = UNIVERSITIES_CATALOG.find((item) => item.id === prog.universityId);
    if (!uni) continue;
    const bundle = getCourseBundleBySlugs(uni.slug, prog.slug);
    if (!bundle) continue;
    options.push(buildScholarshipProgrammeContext(bundle));
  }
  return options;
}
