import { formatInr } from "@/features/universities/data/sources-data";
import type { ResolvedCourseBundle } from "@/features/universities/types";

import type { ScholarshipProgrammeContext } from "./schemas";

/**
 * Fallback context used when the scholarship eligibility modal is opened from
 * non-programme entry points such as the homepage highlight banner.
 */
export const GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT: ScholarshipProgrammeContext = {
  universityId: "general",
  universitySlug: "general",
  universityName: "General Scholarship Enquiry",
  programmeId: "general-scholarship",
  programmeSlug: "general-scholarship",
  programmeName: "Scholarship Eligibility Check",
  programmeFee: "Varies by programme",
  programmeUrl: "/scholarships/apply/",
};

export function formatProgrammeFeeSummary(bundle: ResolvedCourseBundle): string {
  const { program } = bundle;
  if (program.tracks && program.tracks.length > 0) {
    const totals = program.tracks.map((track) => track.totalFee);
    const min = Math.min(...totals);
    const max = Math.max(...totals);
    return min === max ? formatInr(min) : `${formatInr(min)} – ${formatInr(max)}`;
  }
  if (program.verifiedTotalTuition !== undefined) {
    return formatInr(program.verifiedTotalTuition);
  }
  return program.tuitionSummaryText || "Fee details on request";
}

export function buildScholarshipProgrammeContext(
  bundle: ResolvedCourseBundle,
): ScholarshipProgrammeContext {
  const { university, program } = bundle;
  return {
    universityId: university.id,
    universitySlug: university.slug,
    universityName: university.name,
    programmeId: program.id,
    programmeSlug: program.slug,
    programmeName: program.name,
    programmeFee: formatProgrammeFeeSummary(bundle),
    programmeUrl: `/universities/${university.slug}/${program.slug}/`,
  };
}
