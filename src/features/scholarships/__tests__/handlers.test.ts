import { afterEach, describe, expect, it, vi } from "vitest";

import {
  handleAdminScholarshipByIdGet,
  handleAdminScholarshipByIdPatch,
  handleAdminScholarshipsGet,
  handleScholarshipApplyPost,
} from "../server/handlers";
import { resolveVerifiedProgrammeContext } from "../server/resolve-programme";
import {
  createScholarshipRepository,
  type ScholarshipRepository,
} from "../server/scholarship-repository";

describe("Scholarship API Route Handlers", () => {
  const repos: ScholarshipRepository[] = [];

  afterEach(() => {
    vi.unstubAllEnvs();
    while (repos.length > 0) {
      repos.pop()?.close();
    }
  });

  function makeRepo() {
    const repo = createScholarshipRepository({ databasePath: ":memory:" });
    repos.push(repo);
    return repo;
  }

  it("validates payload, verifies programme references, detects duplicates, and persists valid submissions", async () => {
    const repo = makeRepo();
    const amritaMba = resolveVerifiedProgrammeContext({
      universitySlug: "amrita-university",
      programmeSlug: "online-mba",
    });
    expect(amritaMba).not.toBeNull();

    // Invalid fields -> 400
    const badRes = await handleScholarshipApplyPost(
      new Request("https://collegeall.test/api/scholarships/apply/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: "A",
          lastName: "",
          phone: "12345",
          email: "not-an-email",
          ugPercentage: 140,
          yearOfPassing: "2024",
          workExperience: "Nil",
          ...amritaMba!,
        }),
      }),
      repo,
    );
    expect(badRes.status).toBe(400);
    const badJson = (await badRes.json()) as {
      ok: boolean;
      fieldErrors: Record<string, string>;
    };
    expect(badJson.ok).toBe(false);
    expect(badJson.fieldErrors.phone).toBeDefined();
    expect(badJson.fieldErrors.email).toBeDefined();
    expect(badJson.fieldErrors.ugPercentage).toBeDefined();

    // Tampered unknown programme -> 400
    const invalidProgRes = await handleScholarshipApplyPost(
      new Request("https://collegeall.test/api/scholarships/apply/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: "Priya",
          lastName: "Nair",
          phone: "9876543210",
          email: "priya.nair@example.com",
          ugPercentage: "82.5",
          yearOfPassing: "2023",
          workExperience: "1–3 Years",
          universityId: "fake-uni",
          universitySlug: "fake-uni",
          universityName: "Fake University",
          programmeId: "fake-prog",
          programmeSlug: "fake-prog",
          programmeName: "Fake Degree",
          programmeFee: "₹1",
          programmeUrl: "/universities/fake-uni/fake-prog/",
        }),
      }),
      repo,
    );
    expect(invalidProgRes.status).toBe(400);

    // Valid submission -> 201 + server authoritative fee/name even if client attempts fee tampering
    const validRes = await handleScholarshipApplyPost(
      new Request("https://collegeall.test/api/scholarships/apply/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: "Priya",
          lastName: "Nair",
          phone: "9876543210",
          email: "priya.nair@example.com",
          ugPercentage: "82.5",
          yearOfPassing: "2023",
          workExperience: "1–3 Years",
          ...amritaMba!,
          programmeFee: "₹1",
        }),
      }),
      repo,
    );
    expect(validRes.status).toBe(201);
    const createdJson = (await validRes.json()) as {
      ok: boolean;
      data: {
        applicationId: string;
        referenceId: string;
        enquiryType: string;
        universityName: string;
        programmeFee: string;
        applicationStatus: string;
      };
    };
    expect(createdJson.ok).toBe(true);
    expect(createdJson.data.enquiryType).toBe("scholarship_enquiry");
    expect(createdJson.data.programmeFee).toBe("₹1,78,000");
    expect(createdJson.data.applicationStatus).toBe("Pending");

    // Duplicate -> 409
    const dupRes = await handleScholarshipApplyPost(
      new Request("https://collegeall.test/api/scholarships/apply/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: "Priya",
          lastName: "Nair",
          phone: "9876543210",
          email: "priya.nair@example.com",
          ugPercentage: "82.5",
          yearOfPassing: "2023",
          workExperience: "1–3 Years",
          ...amritaMba!,
        }),
      }),
      repo,
    );
    expect(dupRes.status).toBe(409);
  });

  it("enforces admin RBAC API key authorization on admin list, detail, and status updates", async () => {
    const repo = makeRepo();
    const bduMba = resolveVerifiedProgrammeContext({
      universitySlug: "bharathidasan-university",
      programmeSlug: "mba-master-of-business-administration",
    })!;

    const createRes = await handleScholarshipApplyPost(
      new Request("https://collegeall.test/api/scholarships/apply/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: "Karthik",
          lastName: "R",
          phone: "9123456789",
          email: "karthik@example.com",
          ugPercentage: 74,
          yearOfPassing: 2022,
          workExperience: "3–6 Years",
          ...bduMba,
        }),
      }),
      repo,
    );
    const created = (await createRes.json()) as { data: { applicationId: string } };

    // Missing server admin key -> 503
    vi.stubEnv("SCHOLARSHIP_ADMIN_API_KEY", "");
    const unconfiguredRes = await handleAdminScholarshipsGet(
      new Request("https://collegeall.test/api/admin/scholarships/"),
      repo,
    );
    expect(unconfiguredRes.status).toBe(503);

    // Wrong key -> 401
    vi.stubEnv("SCHOLARSHIP_ADMIN_API_KEY", "test-secret-admin-key-1234");
    const unauthorizedRes = await handleAdminScholarshipsGet(
      new Request("https://collegeall.test/api/admin/scholarships/", {
        headers: { "x-admin-key": "wrong-key" },
      }),
      repo,
    );
    expect(unauthorizedRes.status).toBe(401);

    // Authorized list -> 200
    const listRes = await handleAdminScholarshipsGet(
      new Request("https://collegeall.test/api/admin/scholarships/?status=Pending", {
        headers: { Authorization: "Bearer test-secret-admin-key-1234" },
      }),
      repo,
    );
    expect(listRes.status).toBe(200);
    const listJson = (await listRes.json()) as { data: { total: number } };
    expect(listJson.data.total).toBe(1);

    // Authorized detail & patch -> 200
    const detailRes = await handleAdminScholarshipByIdGet(
      new Request("https://collegeall.test/api/admin/scholarships/id", {
        headers: { "x-admin-key": "test-secret-admin-key-1234" },
      }),
      created.data.applicationId,
      repo,
    );
    expect(detailRes.status).toBe(200);

    const patchRes = await handleAdminScholarshipByIdPatch(
      new Request("https://collegeall.test/api/admin/scholarships/id", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": "test-secret-admin-key-1234",
        },
        body: JSON.stringify({
          applicationStatus: "Contacted",
          counsellorNotes: "Spoke with student; awaiting marksheet upload.",
        }),
      }),
      created.data.applicationId,
      repo,
    );
    expect(patchRes.status).toBe(200);
    const patchedJson = (await patchRes.json()) as {
      data: { applicationStatus: string; counsellorNotes: string };
    };
    expect(patchedJson.data.applicationStatus).toBe("Contacted");
    expect(patchedJson.data.counsellorNotes).toContain("marksheet");
  });
});
