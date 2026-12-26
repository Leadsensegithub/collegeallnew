import { z } from "zod";

import { normalizeIndianPhoneInput } from "@/features/scholarships/schemas";

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name."),
  email: z.email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .transform(normalizeIndianPhoneInput)
    .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number.")),
  course: z.string().min(1, "Select a course."),
  university: z.string().optional(),
});

export const counsellorEnquirySchema = enquirySchema.extend({
  course: z.string().optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
export type EnquiryFieldErrors = Partial<Record<"fullName" | "email" | "phone" | "course", string>>;
