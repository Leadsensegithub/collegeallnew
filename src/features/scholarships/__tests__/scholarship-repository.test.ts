import { afterEach, describe, expect, it } from "vitest";

import {
  DuplicateScholarshipApplicationError,
  createScholarshipRepository,
  type ScholarshipRepository,
} from "../server/scholarship-repository";
import { resolveVerifiedProgrammeContext } from "../server/resolve-programme";
import { scholarshipApplicantInputSchema } from "../schemas";

describe("ScholarshipRepository (SQLite)", () => {
  const repos: ScholarshipRepository[] = [];

  afterEach(() => {
    while (repos.length > 0) {
      repos.pop()?.close();
    }
  });

  function makeRepo() {
    const repo = createScholarshipRepository({ databasePath: ":memory:" });
    repos.push(repo);
    return repo;
  }

  it("creates, queries, updates, and prevents duplicate scholarship applications", () => {
    const repo = makeRepo();
    const verifiedMba = resolveVerifiedProgrammeContext({
      universitySlug: "bharathidasan-university",
      programmeSlug: "mba-master-of-business-administration",
    });
    expect(verifiedMba).not.toBeNull();

    const parsed = scholarshipApplicantInputSchema.parse({
      firstName: "Aarav",
      lastName: "Sharma",
      phone: "9876543210",
      email: "aarav.sharma@example.com",
      ugPercentage: "78.45",
      yearOfPassing: "2024",
      workExperience: "1–3 Years",
      ...verifiedMba!,
    });

    const created = repo.createApplication(parsed, verifiedMba!, "2026-12-10T10:00:00.000Z");
    expect(created.referenceId).toMatch(/^CA-SCH-[A-F0-9]{8}$/);
    expect(created.phone).toBe("+919876543210");
    expect(created.ugPercentage).toBe(78.45);
    expect(created.yearOfPassing).toBe(2024);
    expect(created.workExperience).toBe("1–3 Years");
    expect(created.applicationStatus).toBe("Pending");

    // Duplicate phone + same programme within 24h throws
    expect(() =>
      repo.createApplication(
        { ...parsed, email: "other@example.com" },
        verifiedMba!,
        "2026-12-10T12:00:00.000Z",
      ),
    ).toThrow(DuplicateScholarshipApplicationError);

    // Same student applying to a different programme succeeds
    const verifiedBba = resolveVerifiedProgrammeContext({
      universitySlug: "bharathidasan-university",
      programmeSlug: "bba-bachelor-of-business-administration",
    });
    expect(verifiedBba).not.toBeNull();
    const parsedBba = scholarshipApplicantInputSchema.parse({
      firstName: "Aarav",
      lastName: "Sharma",
      phone: "9876543210",
      email: "aarav.sharma@example.com",
      ugPercentage: 78.45,
      yearOfPassing: 2024,
      workExperience: "Nil",
      ...verifiedBba!,
    });
    const createdBba = repo.createApplication(parsedBba, verifiedBba!, "2026-12-10T12:00:00.000Z");
    expect(createdBba.id).not.toBe(created.id);

    // Filter & search
    const listed = repo.listApplications({ search: "aarav" });
    expect(listed.total).toBe(2);

    // Admin update
    const updated = repo.updateApplication(created.id, {
      applicationStatus: "Verified",
      counsellorNotes: "Eligible for merit tier after UG marksheet review.",
      followUpAt: "2026-12-12T15:00:00.000Z",
    });
    expect(updated?.applicationStatus).toBe("Verified");
    expect(updated?.counsellorNotes).toContain("merit tier");
    expect(updated?.followUpAt).toBe("2026-12-12T15:00:00.000Z");

    const byStatus = repo.listApplications({ status: "Verified" });
    expect(byStatus.total).toBe(1);
    expect(byStatus.items[0]?.id).toBe(created.id);
  });
});
