import type {
  AdditionalFeeRecord,
  AdmissionProcessRecord,
  CurriculumTermRecord,
  DiscrepancyFlag,
  EligibilityRecord,
  FaqRecord,
  ProgramRecord,
  ResolvedCourseBundle,
  ResolvedUniversityBundle,
  ScholarshipRecord,
  SemesterFeeRecord,
  SourceReference,
  SpecializationRecord,
  UniversityEntry,
  UniversityProfile,
} from "../types";
import {
  AMRITA_ADMISSIONS,
  AMRITA_ADDITIONAL_FEES,
  AMRITA_CURRICULUM,
  AMRITA_DISCREPANCIES,
  AMRITA_ELIGIBILITY,
  AMRITA_FAQS,
  AMRITA_PROGRAMS,
  AMRITA_SCHOLARSHIPS,
  AMRITA_SEMESTER_FEES,
  AMRITA_SPECIALIZATIONS,
} from "./amrita-data";
import {
  BDU_ADDITIONAL_FEES,
  BDU_ADMISSIONS,
  BDU_CURRICULUM,
  BDU_DISCREPANCIES,
  BDU_ELIGIBILITY,
  BDU_FAQS,
  BDU_PROGRAMS,
  BDU_SCHOLARSHIPS,
  BDU_SEMESTER_FEES,
  BDU_SPECIALIZATIONS,
} from "./bdu-data";
import { DOCTORATE_PROGRAMS, type DoctorateProgram } from "./doctorate-programs";
import { formatInr, SOURCE_REFERENCES, UNIVERSITY_PROFILES } from "./sources-data";
import {
  HITS_ADDITIONAL_FEES,
  HITS_ADMISSIONS,
  HITS_CURRICULUM,
  HITS_DISCREPANCIES,
  HITS_ELIGIBILITY,
  HITS_FAQS,
  HITS_PROGRAMS,
  HITS_SCHOLARSHIPS,
  HITS_SEMESTER_FEES,
  HITS_SPECIALIZATIONS,
} from "./hindustan-data";
import {
  LIBA_ADDITIONAL_FEES,
  LIBA_ADMISSIONS,
  LIBA_CURRICULUM,
  LIBA_DISCREPANCIES,
  LIBA_ELIGIBILITY,
  LIBA_FAQS,
  LIBA_PROGRAMS,
  LIBA_SCHOLARSHIPS,
  LIBA_SEMESTER_FEES,
  LIBA_SPECIALIZATIONS,
} from "./liba-data";
import { UNIVERSITIES_CATALOG } from "./universities-data";

export { UNIVERSITIES_CATALOG, UNIVERSITY_PROFILES };

function resolveDoctorateTuitionSummary(entry: DoctorateProgram): string {
  if (entry.totalFee !== undefined) {
    return formatInr(entry.totalFee);
  }
  if (entry.tracks && entry.tracks.length > 0) {
    const fees = entry.tracks.map((track) => track.totalFee);
    const minFee = Math.min(...fees);
    const maxFee = Math.max(...fees);
    return minFee === maxFee ? formatInr(minFee) : `${formatInr(minFee)} – ${formatInr(maxFee)}`;
  }
  return "";
}

const DOCTORATE_PROGRAM_RECORDS: readonly ProgramRecord[] = DOCTORATE_PROGRAMS.map((entry) => ({
  id: `${entry.slug}-online-dba`,
  universityId: entry.slug,
  slug: "online-dba",
  name: entry.programName,
  shortCode: entry.programName,
  degreeType: entry.programName,
  level: "Doctorate",
  deliveryFormat: "Online",
  mode: entry.mode,
  learningMode: entry.mode,
  duration: entry.duration,
  overview: entry.overviewText ?? "",
  ...(entry.overviewText !== undefined ? { overviewText: entry.overviewText } : {}),
  highlights: [],
  ...((entry.highlightCards ?? entry.highlights) !== undefined
    ? { highlightCards: entry.highlightCards ?? entry.highlights }
    : {}),
  ...(entry.targetAudienceTitle !== undefined
    ? { targetAudienceTitle: entry.targetAudienceTitle }
    : {}),
  ...(entry.targetAudience !== undefined ? { targetAudience: entry.targetAudience } : {}),
  ...(entry.degreeHighlight !== undefined ? { degreeHighlight: entry.degreeHighlight } : {}),
  ...(entry.postDoctorateOutcomes !== undefined
    ? { postDoctorateOutcomes: entry.postDoctorateOutcomes }
    : {}),
  ...(entry.programIntro !== undefined ? { programIntro: entry.programIntro } : {}),
  ...(entry.aboutProgram !== undefined ? { aboutProgram: entry.aboutProgram } : {}),
  ...(entry.doctoralJourney !== undefined ? { doctoralJourney: entry.doctoralJourney } : {}),
  ...(entry.careerOutcomesSection !== undefined
    ? { careerOutcomesSection: entry.careerOutcomesSection }
    : {}),
  ...(entry.careerOpportunitiesSection !== undefined
    ? { careerOpportunitiesSection: entry.careerOpportunitiesSection }
    : {}),
  ...(entry.scholarshipBadgeText !== undefined
    ? { scholarshipBadgeText: entry.scholarshipBadgeText }
    : {}),
  ...(entry.scholarshipNote !== undefined ? { scholarshipNote: entry.scholarshipNote } : {}),
  ...(entry.courseFullName !== undefined ? { courseFullName: entry.courseFullName } : {}),
  ...(entry.totalFee !== undefined ? { verifiedTotalTuition: entry.totalFee } : {}),
  tuitionSummaryText: resolveDoctorateTuitionSummary(entry),
  ...(entry.registrationFee !== null ? { registrationFeeAmount: entry.registrationFee } : {}),
  ...(entry.immersionFee !== undefined ? { immersionFee: entry.immersionFee } : {}),
  ...(entry.scholarshipFee !== undefined ? { scholarshipFee: entry.scholarshipFee } : {}),
  ...(entry.tracks !== undefined ? { tracks: entry.tracks } : {}),
  accreditation: entry.accreditation,
  ...(entry.note !== undefined ? { programNote: entry.note } : {}),
  sourceUrl: "",
  verifiedOn: "",
}));

const DOCTORATE_SPECIALIZATIONS: readonly SpecializationRecord[] = DOCTORATE_PROGRAMS.flatMap(
  (entry) => {
    const programId = `${entry.slug}-online-dba`;
    return (entry.specializations ?? []).map((specName, idx) => ({
      id: `${programId}-spec-${idx + 1}`,
      universityId: entry.slug,
      programId,
      name: specName,
      sourceUrl: "",
      verifiedOn: "",
    }));
  },
);

export const PROGRAMS_CATALOG: readonly ProgramRecord[] = [
  ...LIBA_PROGRAMS,
  ...BDU_PROGRAMS,
  ...HITS_PROGRAMS,
  ...AMRITA_PROGRAMS,
  ...DOCTORATE_PROGRAM_RECORDS,
];

export const SPECIALIZATIONS_CATALOG: readonly SpecializationRecord[] = [
  ...LIBA_SPECIALIZATIONS,
  ...BDU_SPECIALIZATIONS,
  ...HITS_SPECIALIZATIONS,
  ...AMRITA_SPECIALIZATIONS,
  ...DOCTORATE_SPECIALIZATIONS,
];

const DOCTORATE_CURRICULUM: readonly CurriculumTermRecord[] = DOCTORATE_PROGRAMS.flatMap(
  (entry) => {
    const programId = `${entry.slug}-online-dba`;
    return (entry.curriculum ?? []).map((term, idx) => ({
      id: `${programId}-term-${idx + 1}`,
      universityId: entry.slug,
      programId,
      termLabel: term.termLabel,
      ...(term.subtitle !== undefined ? { subtitle: term.subtitle } : {}),
      courses: term.courses,
    }));
  },
);

export const CURRICULUM_CATALOG: readonly CurriculumTermRecord[] = [
  ...LIBA_CURRICULUM,
  ...BDU_CURRICULUM,
  ...HITS_CURRICULUM,
  ...AMRITA_CURRICULUM,
  ...DOCTORATE_CURRICULUM,
];

export const SEMESTER_FEES_CATALOG: readonly SemesterFeeRecord[] = [
  ...LIBA_SEMESTER_FEES,
  ...BDU_SEMESTER_FEES,
  ...HITS_SEMESTER_FEES,
  ...AMRITA_SEMESTER_FEES,
];

export const ADDITIONAL_FEES_CATALOG: readonly AdditionalFeeRecord[] = [
  ...LIBA_ADDITIONAL_FEES,
  ...BDU_ADDITIONAL_FEES,
  ...HITS_ADDITIONAL_FEES,
  ...AMRITA_ADDITIONAL_FEES,
];

export const SCHOLARSHIPS_CATALOG: readonly ScholarshipRecord[] = [
  ...LIBA_SCHOLARSHIPS,
  ...BDU_SCHOLARSHIPS,
  ...HITS_SCHOLARSHIPS,
  ...AMRITA_SCHOLARSHIPS,
];

export const ELIGIBILITY_CATALOG: readonly EligibilityRecord[] = [
  ...LIBA_ELIGIBILITY,
  ...BDU_ELIGIBILITY,
  ...HITS_ELIGIBILITY,
  ...AMRITA_ELIGIBILITY,
];

export const ADMISSIONS_CATALOG: readonly AdmissionProcessRecord[] = [
  ...LIBA_ADMISSIONS,
  ...BDU_ADMISSIONS,
  ...HITS_ADMISSIONS,
  ...AMRITA_ADMISSIONS,
];

export const FAQS_CATALOG: readonly FaqRecord[] = [
  ...LIBA_FAQS,
  ...BDU_FAQS,
  ...HITS_FAQS,
  ...AMRITA_FAQS,
];

export const DISCREPANCIES_CATALOG: readonly DiscrepancyFlag[] = [
  ...LIBA_DISCREPANCIES,
  ...BDU_DISCREPANCIES,
  ...HITS_DISCREPANCIES,
  ...AMRITA_DISCREPANCIES,
];

export const SOURCE_REFERENCES_CATALOG: readonly SourceReference[] = SOURCE_REFERENCES;

export function getActiveUniversityPrograms(
  universityId: string,
  programsCatalog: readonly ProgramRecord[] = PROGRAMS_CATALOG,
): readonly ProgramRecord[] {
  const seenSlugs = new Set<string>();
  const active: ProgramRecord[] = [];
  for (const program of programsCatalog) {
    if (program.universityId !== universityId) continue;
    const slug = program.slug.trim();
    if (!slug || seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);
    active.push(program);
  }
  return active;
}

/**
 * Navigates directly to a university's single course profile when it offers
 * exactly 1 active programme; otherwise opens the university profile page.
 */
export function resolveUniversityDestinationHref(
  university: Pick<UniversityEntry, "id" | "slug">,
  programsCatalog?: readonly ProgramRecord[],
): string {
  const activePrograms = getActiveUniversityPrograms(university.id, programsCatalog);
  if (activePrograms.length === 1) {
    return `/universities/${university.slug}/${activePrograms[0]!.slug}/`;
  }
  return `/universities/${university.slug}/`;
}

export function getAllUniversityStaticParams(): { universitySlug: string }[] {
  return UNIVERSITIES_CATALOG.map((u) => ({ universitySlug: u.slug }));
}

export function getAllCourseStaticParams(): { universitySlug: string; courseSlug: string }[] {
  const slugByUniversityId = new Map(UNIVERSITIES_CATALOG.map((u) => [u.id, u.slug]));
  return PROGRAMS_CATALOG.flatMap((program) => {
    const universitySlug = slugByUniversityId.get(program.universityId);
    return universitySlug ? [{ universitySlug, courseSlug: program.slug }] : [];
  });
}

function getProfileForUniversity(universityId: string): UniversityProfile | undefined {
  return UNIVERSITY_PROFILES.find((p) => p.universityId === universityId);
}

export function getUniversityBundleBySlug(
  universitySlug: string,
): ResolvedUniversityBundle | undefined {
  const university: UniversityEntry | undefined = UNIVERSITIES_CATALOG.find(
    (u) => u.slug === universitySlug,
  );
  if (!university) return undefined;

  const profile = getProfileForUniversity(university.id);
  if (!profile) return undefined;

  return {
    university,
    profile,
    programs: PROGRAMS_CATALOG.filter((p) => p.universityId === university.id),
    specializations: SPECIALIZATIONS_CATALOG.filter((s) => s.universityId === university.id),
    semesterFees: SEMESTER_FEES_CATALOG.filter((f) => f.universityId === university.id),
    additionalFees: ADDITIONAL_FEES_CATALOG.filter((f) => f.universityId === university.id),
    scholarships: SCHOLARSHIPS_CATALOG.filter((s) => s.universityId === university.id),
    eligibilityRecords: ELIGIBILITY_CATALOG.filter((e) => e.universityId === university.id),
    admissions: ADMISSIONS_CATALOG.filter((a) => a.universityId === university.id),
    faqs: FAQS_CATALOG.filter((q) => q.universityId === university.id),
    discrepancies: DISCREPANCIES_CATALOG.filter((d) => d.universityId === university.id),
    sourceReferences: SOURCE_REFERENCES_CATALOG.filter((r) => r.universityId === university.id),
  };
}

export function getCourseBundleBySlugs(
  universitySlug: string,
  courseSlug: string,
): ResolvedCourseBundle | undefined {
  const universityBundle = getUniversityBundleBySlug(universitySlug);
  if (!universityBundle) return undefined;

  const program = universityBundle.programs.find((p) => p.slug === courseSlug);
  if (!program) return undefined;

  const { university, profile } = universityBundle;

  const scholarships = universityBundle.scholarships.filter(
    (s) => !s.programIds || s.programIds.includes(program.id),
  );
  const additionalFees = universityBundle.additionalFees.filter(
    (f) => !f.programId || f.programId === program.id,
  );
  const admissions = universityBundle.admissions.find(
    (a) => !a.programIds || a.programIds.includes(program.id),
  );
  const faqs = universityBundle.faqs.filter((q) => !q.programId || q.programId === program.id);
  const discrepancies = universityBundle.discrepancies.filter(
    (d) => !d.programId || d.programId === program.id,
  );
  const sourceReferences = universityBundle.sourceReferences.filter(
    (r) => r.url === program.sourceUrl || r.url === profile.primarySourceUrl,
  );

  return {
    university,
    profile,
    program,
    specializations: SPECIALIZATIONS_CATALOG.filter((s) => s.programId === program.id),
    curriculum: CURRICULUM_CATALOG.filter((c) => c.programId === program.id),
    semesterFees: SEMESTER_FEES_CATALOG.filter((f) => f.programId === program.id),
    additionalFees,
    scholarships,
    eligibility: ELIGIBILITY_CATALOG.find((e) => e.programId === program.id),
    admissions,
    faqs,
    discrepancies,
    sourceReferences,
  };
}
