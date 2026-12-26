import { describe, expect, it, vi } from "vitest";

import { ApiError } from "./api-error";
import {
  LEAD_API_BASE_URL,
  submitCounsellorEnquiry,
  submitCourseApplication,
  submitScholarshipEligibility,
  submitUniversityApplication,
} from "./lead-api";
import type { FetchLike } from "./request-core";

describe("Centralised lead-api service", () => {
  it("posts JSON payloads to all four exact production endpoints and extracts Bitrix24 lead reuse status", async () => {
    const calls: { url: string; init: RequestInit }[] = [];
    const fetchImpl = vi.fn<FetchLike>(async (url, init) => {
      calls.push({ url, init });
      return Response.json({
        success: true,
        message: "LEAD_SAVED",
        data: {
          name: "Priya Nair",
          phone: "9876543210",
          bitrix24: { status: "200", lead_id: "1179231", duplicate: calls.length > 1 },
        },
      });
    });

    const scholarshipRes = await submitScholarshipEligibility(
      {
        firstName: "Priya",
        lastName: "Nair",
        phone: "9876543210",
        email: "priya.nair@example.com",
        ugPercentage: "80",
        yearOfPassing: "2022",
        workExperience: "1–3 Years",
        universityName: "Bharathidasan University",
        programmeName: "Online MBA - Master of Business Administration",
        enquiryType: "scholarship_enquiry",
        page_url: "https://collegeall.com/universities/bharathidasan-university/online-mba/",
      },
      { fetchImpl },
    );
    expect(scholarshipRes).toEqual({
      success: true,
      message: "LEAD_SAVED",
      leadId: "1179231",
      duplicate: false,
    });

    const uniRes = await submitUniversityApplication(
      {
        fullName: "Priya Nair",
        email: "priya.nair@example.com",
        phone: "9876543210",
        preferredUniversity: "Bharathidasan University",
        universityId: "bharathidasan",
        page_url: "https://collegeall.com/universities/bharathidasan-university/",
      },
      { fetchImpl },
    );
    expect(uniRes.duplicate).toBe(true);
    expect(uniRes.leadId).toBe("1179231");

    const courseRes = await submitCourseApplication(
      {
        fullName: "Priya Nair",
        email: "priya.nair@example.com",
        phone: "9876543210",
        preferredUniversity: "Bharathidasan University",
        universityId: "bharathidasan",
        course: "Online MBA - Master of Business Administration",
        courseId: "bdu-mba",
        page_url: "https://collegeall.com/universities/bharathidasan-university/online-mba/",
      },
      { fetchImpl },
    );
    expect(courseRes.duplicate).toBe(true);

    const counsellorRes = await submitCounsellorEnquiry(
      {
        enquiryType: "counsellor_enquiry",
        fullName: "Priya Nair",
        email: "priya.nair@example.com",
        phone: "9876543210",
        page_url: "https://collegeall.com/",
      },
      { fetchImpl },
    );
    expect(counsellorRes.duplicate).toBe(true);

    expect(calls.map((c) => c.url)).toEqual([
      `${LEAD_API_BASE_URL}/scholarship-eligibility`,
      `${LEAD_API_BASE_URL}/university-application`,
      `${LEAD_API_BASE_URL}/course-application`,
      `${LEAD_API_BASE_URL}/counsellor-enquiry`,
    ]);

    for (const call of calls) {
      expect(call.init.method).toBe("POST");
      expect(new Headers(call.init.headers).get("Content-Type")).toBe("application/json");
    }
  });

  it("treats HTTP 200 with success:false or Bitrix24 failure as an error and sanitizes internal error strings", async () => {
    const backendRejectedFetch = vi.fn<FetchLike>(async () =>
      Response.json({ success: false, message: "Missing required fields: fullName and phone" }),
    );
    await expect(
      submitCounsellorEnquiry(
        {
          enquiryType: "counsellor_enquiry",
          fullName: "Aarav",
          email: "aarav@example.com",
          phone: "9876543210",
          page_url: "https://collegeall.com/",
        },
        { fetchImpl: backendRejectedFetch },
      ),
    ).rejects.toMatchObject({
      kind: "backend_rejected",
      backendMessage: "Missing required fields: fullName and phone",
    });

    const internalLeakFetch = vi.fn<FetchLike>(async () =>
      Response.json({ success: false, message: "ECONNREFUSED bitrix stack trace" }),
    );
    await expect(
      submitCounsellorEnquiry(
        {
          enquiryType: "counsellor_enquiry",
          fullName: "Aarav",
          email: "aarav@example.com",
          phone: "9876543210",
          page_url: "https://collegeall.com/",
        },
        { fetchImpl: internalLeakFetch },
      ),
    ).rejects.toSatisfy(
      (err: unknown) => err instanceof ApiError && err.backendMessage === undefined,
    );

    const bitrixFailFetch = vi.fn<FetchLike>(async () =>
      Response.json({
        success: true,
        data: { bitrix24: { status: "500", error: "Bitrix timeout" } },
      }),
    );
    await expect(
      submitUniversityApplication(
        {
          fullName: "Aarav",
          email: "aarav@example.com",
          phone: "9876543210",
          preferredUniversity: "LIBA",
          universityId: "liba",
          page_url: "https://collegeall.com/universities/liba/",
        },
        { fetchImpl: bitrixFailFetch },
      ),
    ).rejects.toMatchObject({ kind: "backend_rejected" });
  });
});
