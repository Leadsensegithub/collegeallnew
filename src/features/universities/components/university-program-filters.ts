import type { ProgramLevel, ProgramRecord, SpecializationRecord } from "../types";

export type ProgramFilterKey =
  | "ALL"
  | ProgramLevel
  | "ONLINE"
  | "ON_CAMPUS"
  | "PGDM_PGP"
  | "EXECUTIVE_DIPLOMA"
  | "FULL_TIME_PGDM";

export interface FilterChipConfig {
  key: ProgramFilterKey;
  label: string;
  count: number;
  matches: (p: ProgramRecord) => boolean;
}

export function buildProgramFilterChips(programs: readonly ProgramRecord[]): FilterChipConfig[] {
  const chips: FilterChipConfig[] = [
    {
      key: "ALL",
      label: "All Programmes",
      count: programs.length,
      matches: () => true,
    },
  ];

  const hasDeliveryFormats = programs.some((p) => p.deliveryFormat !== undefined);
  const hasCategories = programs.some((p) => p.programmeCategory !== undefined);

  if (hasDeliveryFormats) {
    const onlineCount = programs.filter((p) => p.deliveryFormat === "Online").length;
    const onCampusCount = programs.filter((p) => p.deliveryFormat === "On-Campus").length;
    if (onlineCount > 0) {
      chips.push({
        key: "ONLINE",
        label: "Online",
        count: onlineCount,
        matches: (p) => p.deliveryFormat === "Online",
      });
    }
    if (onCampusCount > 0) {
      chips.push({
        key: "ON_CAMPUS",
        label: "On-Campus",
        count: onCampusCount,
        matches: (p) => p.deliveryFormat === "On-Campus",
      });
    }
  }

  if (hasCategories) {
    const pgdmPgpCount = programs.filter((p) => p.programmeCategory === "PGDM / PGP").length;
    const edCount = programs.filter((p) => p.programmeCategory === "Executive Diploma").length;
    const ftCount = programs.filter((p) => p.programmeCategory === "Full-Time PGDM").length;

    if (pgdmPgpCount > 0) {
      chips.push({
        key: "PGDM_PGP",
        label: "PGDM / PGP",
        count: pgdmPgpCount,
        matches: (p) => p.programmeCategory === "PGDM / PGP",
      });
    }
    if (edCount > 0) {
      chips.push({
        key: "EXECUTIVE_DIPLOMA",
        label: "Executive Diploma",
        count: edCount,
        matches: (p) => p.programmeCategory === "Executive Diploma",
      });
    }
    if (ftCount > 0) {
      chips.push({
        key: "FULL_TIME_PGDM",
        label: "Full-Time PGDM",
        count: ftCount,
        matches: (p) => p.programmeCategory === "Full-Time PGDM",
      });
    }
  } else {
    const ugCount = programs.filter((p) => p.level === "UG").length;
    const pgCount = programs.filter((p) => p.level === "PG").length;
    const doctorateCount = programs.filter((p) => p.level === "Doctorate").length;
    if (ugCount > 0) {
      chips.push({
        key: "UG",
        label: "UG Courses",
        count: ugCount,
        matches: (p) => p.level === "UG",
      });
    }
    if (pgCount > 0) {
      chips.push({
        key: "PG",
        label: "PG Courses",
        count: pgCount,
        matches: (p) => p.level === "PG",
      });
    }
    if (doctorateCount > 0) {
      chips.push({
        key: "Doctorate",
        label: "Doctorate",
        count: doctorateCount,
        matches: (p) => p.level === "Doctorate",
      });
    }
  }

  return chips;
}

export function groupSpecializationsByProgram(
  specializations: readonly SpecializationRecord[],
): Map<string, readonly SpecializationRecord[]> {
  const map = new Map<string, SpecializationRecord[]>();
  for (const spec of specializations) {
    const existing = map.get(spec.programId) ?? [];
    map.set(spec.programId, [...existing, spec]);
  }
  return map;
}

export function filterAndSortUniversityPrograms({
  programs,
  filterChips,
  activeFilter,
  courseSearch,
  sortBy,
  specsByProgramId,
}: {
  programs: readonly ProgramRecord[];
  filterChips: readonly FilterChipConfig[];
  activeFilter: ProgramFilterKey;
  courseSearch: string;
  sortBy: "default" | "fee-asc" | "fee-desc";
  specsByProgramId: Map<string, readonly SpecializationRecord[]>;
}): ProgramRecord[] {
  const normalized = courseSearch.trim().toLowerCase();
  const chip = filterChips.find((item) => item.key === activeFilter) ?? filterChips[0];
  const matching = programs.filter((program) => {
    if (chip && !chip.matches(program)) return false;
    if (!normalized) return true;
    const programSpecs = specsByProgramId.get(program.id) ?? [];
    return (
      program.name.toLowerCase().includes(normalized) ||
      program.shortCode.toLowerCase().includes(normalized) ||
      program.degreeType.toLowerCase().includes(normalized) ||
      (program.programmeCategory?.toLowerCase().includes(normalized) ?? false) ||
      programSpecs.some((s) => s.name.toLowerCase().includes(normalized))
    );
  });

  if (sortBy === "default") return [...matching];

  return [...matching].sort((a, b) => {
    const feeA = a.verifiedTotalTuition ?? Number.POSITIVE_INFINITY;
    const feeB = b.verifiedTotalTuition ?? Number.POSITIVE_INFINITY;
    if (feeA === feeB) return 0;
    return sortBy === "fee-asc" ? feeA - feeB : feeB - feeA;
  });
}
