"use client";

import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";

import { trackGenerateLead } from "@/lib/analytics";
import { ApiError, getUserMessage } from "@/services/api/api-error";
import { submitScholarshipEligibility } from "@/services/api/lead-api";

import {
  mapScholarshipFieldErrors,
  scholarshipApplicantInputSchema,
  scholarshipStep1Schema,
  scholarshipStep2Schema,
  type ScholarshipFieldErrors,
  type ScholarshipFieldKey,
  type ScholarshipProgrammeContext,
  type ScholarshipSubmissionData,
} from "../schemas";

const STEP_1_ORDER: readonly ScholarshipFieldKey[] = ["firstName", "lastName", "phone", "email"];
const STEP_2_ORDER: readonly ScholarshipFieldKey[] = [
  "ugPercentage",
  "yearOfPassing",
  "workExperience",
];

function mergeStepErrors(
  prev: ScholarshipFieldErrors,
  stepKeys: readonly ScholarshipFieldKey[],
  nextErrors: ScholarshipFieldErrors,
): ScholarshipFieldErrors {
  const merged: ScholarshipFieldErrors = { ...prev };
  for (const key of stepKeys) {
    const val = nextErrors[key];
    if (val) {
      merged[key] = val;
    } else {
      delete merged[key];
    }
  }
  return merged;
}

function focusFirstInvalidField(
  fieldOrder: readonly ScholarshipFieldKey[],
  errors: ScholarshipFieldErrors,
  idPrefix: string,
): void {
  if (typeof document === "undefined") return;
  for (const key of fieldOrder) {
    if (errors[key]) {
      const target = document.getElementById(`${idPrefix}${key}`);
      if (target && typeof target.focus === "function") {
        target.focus();
      }
      return;
    }
  }
}

export interface UseScholarshipApplicationOptions {
  readonly programme: ScholarshipProgrammeContext | null;
  readonly placement?: string | undefined;
  readonly idPrefix?: string | undefined;
  readonly showSuccessToast?: boolean | undefined;
}

export function useScholarshipApplication({
  programme,
  placement = "scholarship_eligibility_form",
  idPrefix = "sch-",
  showSuccessToast = true,
}: UseScholarshipApplicationOptions) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [ugPercentage, setUgPercentage] = useState("");
  const [yearOfPassing, setYearOfPassing] = useState("");
  const [workExperience, setWorkExperience] = useState("");

  const [step, setStep] = useState<1 | 2>(1);
  const [stepDirection, setStepDirection] = useState<"forward" | "back">("forward");
  const [errors, setErrors] = useState<ScholarshipFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<ScholarshipSubmissionData | null>(null);

  const submittingLockRef = useRef(false);

  function clearFieldError(field: ScholarshipFieldKey) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (submitError) setSubmitError(null);
  }

  const resetForm = useCallback(() => {
    setFirstName("");
    setLastName("");
    setPhone("");
    setEmail("");
    setUgPercentage("");
    setYearOfPassing("");
    setWorkExperience("");
    setStep(1);
    setStepDirection("forward");
    setErrors({});
    setSubmitError(null);
    setIsSubmitting(false);
    submittingLockRef.current = false;
    setSubmittedRecord(null);
  }, []);

  function validateStep1(): boolean {
    const parsed = scholarshipStep1Schema.safeParse({
      firstName,
      lastName,
      phone,
      email,
    });
    if (!parsed.success) {
      const nextErrors = mapScholarshipFieldErrors(parsed.error.issues);
      setErrors((prev) => mergeStepErrors(prev, STEP_1_ORDER, nextErrors));
      focusFirstInvalidField(STEP_1_ORDER, nextErrors, idPrefix);
      return false;
    }
    return true;
  }

  function goToNextStep(): boolean {
    if (!validateStep1()) return false;
    setSubmitError(null);
    setStepDirection("forward");
    setStep(2);
    return true;
  }

  function goToPreviousStep() {
    setSubmitError(null);
    setStepDirection("back");
    setStep(1);
  }

  async function submitApplication(
    targetProgramme: ScholarshipProgrammeContext | null = programme,
    validateScope: "all" | "step2" = "all",
  ): Promise<boolean> {
    if (submittingLockRef.current || isSubmitting || !targetProgramme) return false;

    const candidatePayload = {
      firstName,
      lastName,
      phone,
      email,
      ugPercentage,
      yearOfPassing,
      workExperience,
      universityId: targetProgramme.universityId,
      universitySlug: targetProgramme.universitySlug,
      universityName: targetProgramme.universityName,
      programmeId: targetProgramme.programmeId,
      programmeSlug: targetProgramme.programmeSlug,
      programmeName: targetProgramme.programmeName,
      programmeFee: targetProgramme.programmeFee,
      programmeUrl: targetProgramme.programmeUrl,
      enquiryType: "scholarship_enquiry" as const,
      clientSubmittedAt: new Date().toISOString(),
    };

    if (validateScope === "step2") {
      const parsedStep2 = scholarshipStep2Schema.safeParse({
        ugPercentage,
        yearOfPassing,
        workExperience,
      });
      if (!parsedStep2.success) {
        const nextErrors = mapScholarshipFieldErrors(parsedStep2.error.issues);
        setErrors((prev) => mergeStepErrors(prev, STEP_2_ORDER, nextErrors));
        focusFirstInvalidField(STEP_2_ORDER, nextErrors, idPrefix);
        return false;
      }
    }

    const parsed = scholarshipApplicantInputSchema.safeParse(candidatePayload);
    if (!parsed.success) {
      const nextErrors = mapScholarshipFieldErrors(parsed.error.issues);
      setErrors(nextErrors);
      setSubmitError("Please complete all required fields accurately before submitting.");
      focusFirstInvalidField([...STEP_1_ORDER, ...STEP_2_ORDER], nextErrors, idPrefix);
      return false;
    }

    setErrors({});
    setSubmitError(null);
    submittingLockRef.current = true;
    setIsSubmitting(true);

    const pageUrl =
      typeof window !== "undefined" ? window.location.href : targetProgramme.programmeUrl;

    try {
      const result = await submitScholarshipEligibility({
        firstName: parsed.data.firstName,
        lastName: parsed.data.lastName,
        phone: parsed.data.phone,
        email: parsed.data.email,
        ugPercentage: String(parsed.data.ugPercentage),
        yearOfPassing: String(parsed.data.yearOfPassing),
        workExperience: parsed.data.workExperience,
        universityName: targetProgramme.universityName,
        programmeName: targetProgramme.programmeName,
        enquiryType: "scholarship_enquiry",
        page_url: pageUrl,
      });

      const submissionRecord: ScholarshipSubmissionData = {
        applicationId: result.leadId ?? "confirmed",
        referenceId: result.leadId ?? "CONFIRMED",
        enquiryType: "scholarship_enquiry",
        universityId: targetProgramme.universityId,
        universityName: targetProgramme.universityName,
        programmeId: targetProgramme.programmeId,
        programmeName: targetProgramme.programmeName,
        programmeFee: targetProgramme.programmeFee,
        programmeUrl: targetProgramme.programmeUrl,
        applicationStatus: "Pending",
        submittedAt: new Date().toISOString(),
      };

      setSubmittedRecord(submissionRecord);
      try {
        window.localStorage.setItem("ca_scholarship_done", String(Date.now()));
        window.dispatchEvent(new Event("ca:scholarship-done"));
      } catch {
        // Ignore storage errors in restricted browsing contexts.
      }
      trackGenerateLead({
        lead_type: "scholarship_eligibility",
        university_id: submissionRecord.universityId,
        course_id: submissionRecord.programmeId,
        placement,
      });
      if (showSuccessToast) {
        toast.success("Application Received! Our counsellor will contact you shortly.");
      }
      return true;
    } catch (error) {
      const fallbackMsg =
        "Unable to submit your application right now. Please check your details and try again.";
      if (error instanceof ApiError) {
        setSubmitError(error.backendMessage || getUserMessage(error));
      } else {
        setSubmitError(fallbackMsg);
      }
      return false;
    } finally {
      submittingLockRef.current = false;
      setIsSubmitting(false);
    }
  }

  return {
    values: {
      firstName,
      lastName,
      phone,
      email,
      ugPercentage,
      yearOfPassing,
      workExperience,
    },
    setters: {
      setFirstName,
      setLastName,
      setPhone,
      setEmail,
      setUgPercentage,
      setYearOfPassing,
      setWorkExperience,
    },
    step,
    stepDirection,
    errors,
    submitError,
    isSubmitting,
    submittedRecord,
    clearFieldError,
    goToNextStep,
    goToPreviousStep,
    submitApplication,
    resetForm,
  };
}
