import { describe, expect, it } from "vitest";

import {
  DISCREPANCIES_CATALOG,
  PROGRAMS_CATALOG,
  SEMESTER_FEES_CATALOG,
  SPECIALIZATIONS_CATALOG,
  UNIVERSITIES_CATALOG,
  getAllCourseStaticParams,
  getAllUniversityStaticParams,
  getCourseBundleBySlugs,
  getUniversityBundleBySlug,
  resolveUniversityDestinationHref,
} from "./catalog";

const ORIGINAL_UNIVERSITY_SLUGS = [
  "liba",
  "bharathidasan-university",
  "amrita-university",
  "hindustan-university",
] as const;

const DOCTORATE_UNIVERSITY_SLUGS = [
  "golden-gate-university",
  "rushford-business-school",
  "edgewood-university",
  "esgci",
  "paris-school-of-business",
  "london-school-of-management-and-technology",
] as const;

describe("University & course catalog integrity", () => {
  it("resolves all partner and doctorate universities without fabricating source references", () => {
    const slugs = getAllUniversityStaticParams();
    expect(slugs.map((s) => s.universitySlug)).toEqual([
      ...ORIGINAL_UNIVERSITY_SLUGS,
      ...DOCTORATE_UNIVERSITY_SLUGS,
    ]);

    for (const { universitySlug } of slugs) {
      const bundle = getUniversityBundleBySlug(universitySlug);
      expect(bundle).toBeDefined();
      expect(bundle?.programs.length).toBeGreaterThan(0);
      if (
        ORIGINAL_UNIVERSITY_SLUGS.includes(
          universitySlug as (typeof ORIGINAL_UNIVERSITY_SLUGS)[number],
        )
      ) {
        expect(bundle?.sourceReferences.length).toBeGreaterThan(0);
      }
    }
  });

  it("contains zero duplicate program IDs or (universityId, slug) keys", () => {
    const ids = new Set(PROGRAMS_CATALOG.map((p) => p.id));
    expect(ids.size).toBe(PROGRAMS_CATALOG.length);

    const slugKeys = new Set(PROGRAMS_CATALOG.map((p) => `${p.universityId}:${p.slug}`));
    expect(slugKeys.size).toBe(PROGRAMS_CATALOG.length);
  });

  it("resolves every generated course route parameter cleanly", () => {
    const courseParams = getAllCourseStaticParams();
    expect(courseParams.length).toBe(PROGRAMS_CATALOG.length);

    for (const { universitySlug, courseSlug } of courseParams) {
      const bundle = getCourseBundleBySlugs(universitySlug, courseSlug);
      expect(bundle).toBeDefined();
      if (bundle?.program.level !== "Doctorate") {
        expect(bundle?.eligibility).toBeDefined();
        expect(bundle?.admissions).toBeDefined();
      }
    }
  });

  it("verifies total tuition arithmetic where semester fees are uniform or itemized", () => {
    for (const program of PROGRAMS_CATALOG) {
      if (program.verifiedTotalTuition === undefined) {
        if ((program.tracks?.length ?? 0) === 0) {
          expect(program.tuitionSummaryText).toContain("Contact for Fee Details");
        }
        continue;
      }

      const semRows = SEMESTER_FEES_CATALOG.filter(
        (fee) => fee.programId === program.id && fee.tuitionAmount !== undefined,
      );
      if (semRows.length > 0) {
        const sumTuition = semRows.reduce((acc, row) => acc + (row.tuitionAmount ?? 0), 0);
        expect(sumTuition).toBe(program.verifiedTotalTuition);
      }

      if (program.verifiedPerSemesterTuition !== undefined && program.semesterCount !== undefined) {
        expect(program.verifiedPerSemesterTuition * program.semesterCount).toBe(
          program.verifiedTotalTuition,
        );
      }
    }

    // Check Amrita specialization totals (4 semesters for MBA/MCA/MCom, 6 for UG)
    for (const spec of SPECIALIZATIONS_CATALOG) {
      if (spec.perSemesterFee !== undefined && spec.totalTuitionFee !== undefined) {
        const program = PROGRAMS_CATALOG.find((p) => p.id === spec.programId);
        if (program?.semesterCount) {
          expect(spec.perSemesterFee * program.semesterCount).toBe(spec.totalTuitionFee);
        }
      }
    }
  });

  it("verifies BDU year-wise fee schedules, separate ₹500 registration fee, and known source flags", () => {
    const bdu = getUniversityBundleBySlug("bharathidasan-university");
    expect(bdu?.programs.length).toBe(8);
    expect(bdu?.programs.every((p) => p.registrationFeeAmount === 500)).toBe(true);

    const bba = getCourseBundleBySlugs(
      "bharathidasan-university",
      "bba-bachelor-of-business-administration",
    );
    expect(bba?.program.verifiedTotalTuition).toBe(90800);
    expect(bba?.semesterFees.map((s) => s.tuitionAmount)).toEqual([30800, 30000, 30000]);

    const baEng = getCourseBundleBySlugs("bharathidasan-university", "ba-english");
    expect(baEng?.program.verifiedTotalTuition).toBe(45800);
    expect(baEng?.semesterFees.map((s) => s.tuitionAmount)).toEqual([15800, 15000, 15000]);

    const mba = getCourseBundleBySlugs(
      "bharathidasan-university",
      "mba-master-of-business-administration",
    );
    expect(mba?.program.verifiedTotalTuition).toBe(91000);
    expect(mba?.semesterFees.map((s) => s.tuitionAmount)).toEqual([23500, 67500]);

    const maEcon = getCourseBundleBySlugs("bharathidasan-university", "ma-economics");
    expect(maEcon?.program.verifiedTotalTuition).toBe(76000);
    expect(maEcon?.semesterFees.map((s) => s.tuitionAmount)).toEqual([38500, 37500]);

    expect(DISCREPANCIES_CATALOG.length).toBeGreaterThanOrEqual(8);
    expect(UNIVERSITIES_CATALOG.length).toBe(10);
  });

  it("includes the six Doctorate universities and Online DBA programmes without Online DBA Honorary", () => {
    const doctoratePrograms = PROGRAMS_CATALOG.filter((p) => p.level === "Doctorate");
    expect(doctoratePrograms).toHaveLength(6);
    expect(doctoratePrograms.some((p) => p.name.toLowerCase().includes("honorary"))).toBe(false);

    const ggu = getCourseBundleBySlugs("golden-gate-university", "online-dba");
    expect(ggu?.university.country).toBe("US");
    expect(ggu?.program.tracks).toHaveLength(2);
    expect(ggu?.specializations).toHaveLength(4);

    const rushford = getCourseBundleBySlugs("rushford-business-school", "online-dba");
    expect(rushford?.university.country).toBeNull();
    expect(rushford?.program.verifiedTotalTuition).toBe(450000);
  });

  it("verifies all 11 LIBA programmes are sourced strictly from libaonline.com", () => {
    const liba = getUniversityBundleBySlug("liba");
    expect(liba).toBeDefined();
    expect(liba?.programs.length).toBe(11);

    // Ensure legacy onlineliba.com URLs are completely removed from LIBA records
    for (const ref of liba?.sourceReferences ?? []) {
      expect(ref.url).toContain("https://libaonline.com/");
      expect(ref.url).not.toContain("onlineliba.com");
    }
    for (const prog of liba?.programs ?? []) {
      expect(prog.sourceUrl).toContain("https://libaonline.com/");
      expect(prog.sourceUrl).not.toContain("onlineliba.com");
      expect(prog.verificationStatus).toBeDefined();
    }

    // Verify specific category counts & fees
    const onlineCount = liba?.programs.filter((p) => p.deliveryFormat === "Online").length;
    const onCampusCount = liba?.programs.filter((p) => p.deliveryFormat === "On-Campus").length;
    const edCount = liba?.programs.filter(
      (p) => p.programmeCategory === "Executive Diploma",
    ).length;
    expect(onlineCount).toBe(4);
    expect(onCampusCount).toBe(7);
    expect(edCount).toBe(6);

    const onlinePgdm = getCourseBundleBySlugs("liba", "online-pgdm");
    expect(onlinePgdm?.program.verifiedTotalTuition).toBe(350000);
    expect(onlinePgdm?.program.registrationFeeAmount).toBe(3100);
    expect(onlinePgdm?.curriculum.length).toBe(6);
    expect(onlinePgdm?.specializations.length).toBe(5);

    const algo = getCourseBundleBySlugs("liba", "investment-management-algorithmic-trading");
    expect(algo?.program.verificationStatus).toBe("Verified");
    expect(algo?.program.tuitionSummaryText).toContain("₹1,11,642 + GST");
    expect(algo?.program.registrationFeeAmount).toBe(1991);

    const edGenAi = getCourseBundleBySlugs("liba", "executive-diploma-generative-ai");
    expect(edGenAi?.program.verifiedTotalTuition).toBe(241006);
    expect(edGenAi?.program.registrationFeeAmount).toBe(2500);

    const fullTimePgdm = getCourseBundleBySlugs("liba", "full-time-pgdm");
    expect(fullTimePgdm?.program.verifiedTotalTuition).toBeUndefined();
    expect(fullTimePgdm?.program.tuitionSummaryText).toBe("Contact for Fee Details");
    expect(fullTimePgdm?.program.verificationStatus).toBe("Not Published");
  });

  it("resolves university destination URLs dynamically based on active programme count", () => {
    expect(
      resolveUniversityDestinationHref({
        id: "golden-gate-university",
        slug: "golden-gate-university",
      }),
    ).toBe("/universities/golden-gate-university/online-dba/");

    expect(
      resolveUniversityDestinationHref({
        id: "amrita-university",
        slug: "amrita-university",
      }),
    ).toBe("/universities/amrita-university/");

    expect(
      resolveUniversityDestinationHref({
        id: "university-with-zero-courses",
        slug: "university-with-zero-courses",
      }),
    ).toBe("/universities/university-with-zero-courses/");
  });
});
