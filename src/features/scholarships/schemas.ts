import { z } from "zod";

export const WORK_EXPERIENCE_OPTIONS = [
  "Nil",
  "1–3 Years",
  "3–6 Years",
  "6–9 Years",
  "9+ Years",
] as const;

export type WorkExperienceOption = (typeof WORK_EXPERIENCE_OPTIONS)[number];

export const SCHOLARSHIP_APPLICATION_STATUSES = [
  "Pending",
  "Contacted",
  "Verified",
  "Rejected",
] as const;

export type ScholarshipApplicationStatus = (typeof SCHOLARSHIP_APPLICATION_STATUSES)[number];

const CURRENT_MAX_PASSING_YEAR = 2027;
const EARLIEST_PASSING_YEAR = 1985;

export const PASSING_YEAR_OPTIONS: readonly number[] = Array.from(
  { length: CURRENT_MAX_PASSING_YEAR - EARLIEST_PASSING_YEAR + 1 },
  (_, index) => CURRENT_MAX_PASSING_YEAR - index,
);

/** Normalizes 10-digit Indian phone numbers cleanly (accepting optional +91/91 prefix or spaces). */
export function normalizeIndianPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

/** Formats a validated 10-digit Indian phone into E.164 `+91XXXXXXXXXX`. */
export function formatIndianE164Phone(tenDigits: string): string {
  return `+91${tenDigits}`;
}

export function normalizeWorkExperienceInput(raw: string): string {
  const normalized = raw.trim().replace(/-/g, "–");
  return normalized;
}

export const scholarshipApplicantInputSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "Enter at least 2 characters")
    .max(80, "First name cannot exceed 80 characters."),
  lastName: z
    .string()
    .trim()
    .min(1, "Enter your last name")
    .max(80, "Last name cannot exceed 80 characters."),
  phone: z
    .string()
    .trim()
    .transform(normalizeIndianPhoneInput)
    .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number (starts 6–9)")),
  email: z
    .email("Enter a valid email address")
    .trim()
    .toLowerCase()
    .max(160, "Email address is too long."),
  ugPercentage: z
    .union([z.number(), z.string()])
    .transform((val) => {
      if (typeof val === "number") return val;
      const trimmed = val.trim();
      if (trimmed.length === 0) return Number.NaN;
      return Number(trimmed);
    })
    .refine((val) => Number.isFinite(val), {
      message: "Enter your UG percentage.",
    })
    .refine((val) => val >= 0 && val <= 100, {
      message: "UG percentage must be between 0 and 100.",
    })
    .transform((val) => Math.round(val * 100) / 100),
  yearOfPassing: z
    .union([z.number(), z.string()])
    .transform((val) => {
      if (typeof val === "number") return val;
      const trimmed = val.trim();
      if (trimmed.length === 0) return Number.NaN;
      return Number(trimmed);
    })
    .refine(
      (val) =>
        Number.isInteger(val) &&
        val >= EARLIEST_PASSING_YEAR &&
        val <= CURRENT_MAX_PASSING_YEAR + 1,
      {
        message: "Select a valid year of passing.",
      },
    ),
  workExperience: z
    .string()
    .transform(normalizeWorkExperienceInput)
    .pipe(
      z.enum(WORK_EXPERIENCE_OPTIONS, {
        message: "Select your work experience level.",
      }),
    ),
  universityId: z.string().trim().min(1, "University reference is required."),
  universitySlug: z.string().trim().min(1, "University slug is required."),
  universityName: z.string().trim().min(1, "University name is required."),
  programmeId: z.string().trim().min(1, "Programme reference is required."),
  programmeSlug: z.string().trim().min(1, "Programme slug is required."),
  programmeName: z.string().trim().min(1, "Programme name is required."),
  programmeFee: z.string().trim().min(1, "Programme fee is required."),
  programmeUrl: z.string().trim().min(1, "Programme URL is required."),
  enquiryType: z.literal("scholarship_enquiry").default("scholarship_enquiry"),
  clientSubmittedAt: z.string().trim().optional(),
});

export type ScholarshipApplicantInput = z.input<typeof scholarshipApplicantInputSchema>;
export type ParsedScholarshipApplicantInput = z.output<typeof scholarshipApplicantInputSchema>;

export const scholarshipStep1Schema = scholarshipApplicantInputSchema.pick({
  firstName: true,
  lastName: true,
  phone: true,
  email: true,
});

export const scholarshipStep2Schema = scholarshipApplicantInputSchema.pick({
  ugPercentage: true,
  yearOfPassing: true,
  workExperience: true,
});

export type ScholarshipFieldKey =
  | "firstName"
  | "lastName"
  | "phone"
  | "email"
  | "ugPercentage"
  | "yearOfPassing"
  | "workExperience";

export type ScholarshipFieldErrors = Partial<Record<ScholarshipFieldKey, string>>;

export function mapScholarshipFieldErrors(
  issues: readonly { path: readonly PropertyKey[]; message: string }[],
): ScholarshipFieldErrors {
  const errors: ScholarshipFieldErrors = {};
  for (const issue of issues) {
    const key = issue.path[0];
    if (
      key === "firstName" ||
      key === "lastName" ||
      key === "phone" ||
      key === "email" ||
      key === "ugPercentage" ||
      key === "yearOfPassing" ||
      key === "workExperience"
    ) {
      errors[key] ??= issue.message;
    }
  }
  return errors;
}

export const scholarshipSubmissionDataSchema = z.object({
  applicationId: z.string(),
  referenceId: z.string(),
  enquiryType: z.literal("scholarship_enquiry").default("scholarship_enquiry"),
  universityId: z.string(),
  universityName: z.string(),
  programmeId: z.string(),
  programmeName: z.string(),
  programmeFee: z.string(),
  programmeUrl: z.string(),
  applicationStatus: z.enum(SCHOLARSHIP_APPLICATION_STATUSES),
  submittedAt: z.string(),
});

export type ScholarshipSubmissionData = z.infer<typeof scholarshipSubmissionDataSchema>;

export const scholarshipSubmitApiResponseSchema = z.object({
  ok: z.literal(true),
  data: scholarshipSubmissionDataSchema,
});

export type ScholarshipSubmitApiResponse = z.infer<typeof scholarshipSubmitApiResponseSchema>;

export const scholarshipRecordSchema = z.object({
  id: z.string(),
  referenceId: z.string(),
  enquiryType: z.literal("scholarship_enquiry").default("scholarship_enquiry"),
  firstName: z.string(),
  lastName: z.string(),
  phone: z.string(),
  email: z.string(),
  ugPercentage: z.number(),
  yearOfPassing: z.number(),
  workExperience: z.enum(WORK_EXPERIENCE_OPTIONS),
  universityId: z.string(),
  universityName: z.string(),
  programmeId: z.string(),
  programmeName: z.string(),
  programmeFee: z.string(),
  programmeUrl: z.string(),
  applicationStatus: z.enum(SCHOLARSHIP_APPLICATION_STATUSES),
  counsellorNotes: z.string().nullable(),
  followUpAt: z.string().nullable(),
  submittedAt: z.string(),
  updatedAt: z.string(),
});

export type ScholarshipApplicationRecord = z.infer<typeof scholarshipRecordSchema>;

export const scholarshipAdminListQuerySchema = z.object({
  status: z.enum(SCHOLARSHIP_APPLICATION_STATUSES).optional(),
  universityId: z.string().trim().min(1).optional(),
  search: z.string().trim().max(100).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  offset: z.coerce.number().int().min(0).default(0),
});

export const scholarshipAdminUpdateSchema = z
  .object({
    applicationStatus: z.enum(SCHOLARSHIP_APPLICATION_STATUSES).optional(),
    counsellorNotes: z.string().trim().max(2000).nullable().optional(),
    followUpAt: z.string().trim().max(64).nullable().optional(),
  })
  .refine(
    (payload) =>
      payload.applicationStatus !== undefined ||
      payload.counsellorNotes !== undefined ||
      payload.followUpAt !== undefined,
    { message: "Provide at least one field to update." },
  );

export type ScholarshipAdminUpdateInput = z.infer<typeof scholarshipAdminUpdateSchema>;

export interface ScholarshipProgrammeContext {
  readonly universityId: string;
  readonly universitySlug: string;
  readonly universityName: string;
  readonly programmeId: string;
  readonly programmeSlug: string;
  readonly programmeName: string;
  readonly programmeFee: string;
  readonly programmeUrl: string;
}
