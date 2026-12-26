import { z } from "zod";

import { ApiError } from "./api-error";
import { executeRequest, type FetchLike } from "./request-core";

export const LEAD_API_BASE_URL = "https://api.collegeall.com/api/v1/new-collegeall";

export const LEAD_API_ENDPOINTS = {
  scholarshipEligibility: "/scholarship-eligibility",
  universityApplication: "/university-application",
  courseApplication: "/course-application",
  counsellorEnquiry: "/counsellor-enquiry",
} as const;

export type LeadApiEndpointKey = keyof typeof LEAD_API_ENDPOINTS;

export interface ScholarshipEligibilityPayload {
  readonly firstName: string;
  readonly lastName: string;
  readonly phone: string;
  readonly email: string;
  readonly ugPercentage: string;
  readonly yearOfPassing: string;
  readonly workExperience: string;
  readonly universityName: string;
  readonly programmeName: string;
  readonly enquiryType: "scholarship_enquiry";
  readonly page_url: string;
}

export interface UniversityApplicationPayload {
  readonly fullName: string;
  readonly email: string;
  readonly phone: string;
  readonly preferredUniversity: string;
  readonly universityId: string;
  readonly page_url: string;
}

export interface CourseApplicationPayload {
  readonly fullName: string;
  readonly email: string;
  readonly phone: string;
  readonly preferredUniversity: string;
  readonly universityId: string;
  readonly course: string;
  readonly courseId: string;
  readonly page_url: string;
}

export interface CounsellorEnquiryPayload {
  readonly enquiryType: "counsellor_enquiry";
  readonly fullName: string;
  readonly email: string;
  readonly phone: string;
  readonly page_url: string;
}

const bitrix24ResultSchema = z.looseObject({
  status: z.union([z.string(), z.number()]).optional(),
  lead_id: z.union([z.string(), z.number()]).optional(),
  duplicate: z.boolean().optional(),
  error: z.unknown().optional(),
});

export const leadApiResponseSchema = z.looseObject({
  success: z.boolean(),
  message: z.string().optional(),
  data: z
    .looseObject({
      name: z.string().optional(),
      phone: z.string().optional(),
      bitrix24: bitrix24ResultSchema.optional(),
    })
    .optional(),
});

export type LeadApiResponse = z.infer<typeof leadApiResponseSchema>;

export interface LeadSubmissionResult {
  readonly success: true;
  readonly message: string;
  readonly leadId: string | undefined;
  readonly duplicate: boolean;
}

export interface LeadApiRequestOptions {
  readonly signal?: AbortSignal | undefined;
  readonly timeoutMs?: number | undefined;
  readonly fetchImpl?: FetchLike | undefined;
}

const DEFAULT_TIMEOUT_MS = 15000;

function buildLeadEndpointUrl(path: (typeof LEAD_API_ENDPOINTS)[LeadApiEndpointKey]): string {
  const configuredBase = process.env.NEXT_PUBLIC_LEAD_API_BASE_URL?.trim();
  const base = (configuredBase || LEAD_API_BASE_URL).replace(/\/+$/, "");
  return `${base}${path}`;
}

/**
 * Strips potentially technical/internal backend strings before rendering to end users.
 */
function toSafeUserBackendMessage(message: string | undefined): string | undefined {
  if (!message) return undefined;
  const trimmed = message.trim();
  if (!trimmed) return undefined;
  if (/econn|etimedout|stack|sql|syntax|internal server|bitrix|exception/i.test(trimmed)) {
    return undefined;
  }
  return trimmed;
}

async function postLeadEndpoint<TPayload extends object>(
  path: (typeof LEAD_API_ENDPOINTS)[LeadApiEndpointKey],
  payload: TPayload,
  options?: LeadApiRequestOptions,
): Promise<LeadSubmissionResult> {
  const url = buildLeadEndpointUrl(path);

  let response: LeadApiResponse;
  try {
    response = await executeRequest(
      {
        url,
        label: path,
        method: "POST",
        headers: new Headers(),
        body: payload,
        schema: leadApiResponseSchema,
        timeoutMs: options?.timeoutMs ?? DEFAULT_TIMEOUT_MS,
        signal: options?.signal,
      },
      options?.fetchImpl,
    );
  } catch (error) {
    if (error instanceof ApiError) {
      throw new ApiError({
        kind: error.kind,
        endpoint: error.endpoint,
        status: error.status,
        issues: error.issues,
        backendMessage:
          error.kind === "server_error"
            ? undefined
            : toSafeUserBackendMessage(error.backendMessage),
        cause: error,
      });
    }
    throw error;
  }

  if (response.success !== true) {
    throw new ApiError({
      kind: "backend_rejected",
      endpoint: path,
      backendMessage: toSafeUserBackendMessage(response.message),
    });
  }

  const bitrix24 = response.data?.bitrix24;
  if (bitrix24) {
    if (bitrix24.error) {
      throw new ApiError({
        kind: "backend_rejected",
        endpoint: path,
      });
    }
    if (bitrix24.status !== undefined) {
      const numericStatus = Number(bitrix24.status);
      if (Number.isFinite(numericStatus) && (numericStatus < 200 || numericStatus >= 300)) {
        throw new ApiError({
          kind: "backend_rejected",
          endpoint: path,
          status: numericStatus,
        });
      }
    }
  }

  const rawLeadId = bitrix24?.lead_id;
  const leadId =
    rawLeadId !== undefined && String(rawLeadId).trim().length > 0
      ? String(rawLeadId).trim()
      : undefined;

  return {
    success: true,
    message: response.message?.trim() || "Submitted successfully",
    leadId,
    duplicate: Boolean(bitrix24?.duplicate),
  };
}

export function submitScholarshipEligibility(
  payload: ScholarshipEligibilityPayload,
  options?: LeadApiRequestOptions,
): Promise<LeadSubmissionResult> {
  return postLeadEndpoint(LEAD_API_ENDPOINTS.scholarshipEligibility, payload, options);
}

export function submitUniversityApplication(
  payload: UniversityApplicationPayload,
  options?: LeadApiRequestOptions,
): Promise<LeadSubmissionResult> {
  return postLeadEndpoint(LEAD_API_ENDPOINTS.universityApplication, payload, options);
}

export function submitCourseApplication(
  payload: CourseApplicationPayload,
  options?: LeadApiRequestOptions,
): Promise<LeadSubmissionResult> {
  return postLeadEndpoint(LEAD_API_ENDPOINTS.courseApplication, payload, options);
}

export function submitCounsellorEnquiry(
  payload: CounsellorEnquiryPayload,
  options?: LeadApiRequestOptions,
): Promise<LeadSubmissionResult> {
  return postLeadEndpoint(LEAD_API_ENDPOINTS.counsellorEnquiry, payload, options);
}
