"use client";

import { AlertCircle, ArrowRight, GraduationCap, Headset, Loader2 } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { Button, type ButtonProps } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  SplitNavyModal,
  SplitNavyModalField,
  SplitNavyModalFooter,
  SplitNavyModalHeader,
  SplitNavyModalSuccess,
} from "@/components/ui/split-navy-modal";
import {
  ApplicationIllustration,
  ApplicationMobileBadgeIcon,
  CounsellorIllustration,
  CounsellorMobileBadgeIcon,
  ScholarshipSparkleIcon,
} from "@/features/scholarships/components/scholarship-illustration";
import {
  UNIVERSITIES_CATALOG,
  getCourseBundleBySlugs,
  getUniversityBundleBySlug,
} from "@/features/universities/client";
import { trackApplyNow, trackContactClick, trackGenerateLead } from "@/lib/analytics";
import { ApiError, getUserMessage } from "@/services/api/api-error";
import {
  submitCounsellorEnquiry,
  submitCourseApplication,
  submitUniversityApplication,
} from "@/services/api/lead-api";

import { counsellorEnquirySchema, type EnquiryFieldErrors } from "../schemas";

interface ApplyEnquiryDialogProps {
  variant?: "counsellor" | "apply" | undefined;
  triggerLabel?: string | undefined;
  triggerVariant?: ButtonProps["variant"] | undefined;
  triggerSize?: ButtonProps["size"] | undefined;
  triggerClassName?: string | undefined;
  defaultCourse?: string | undefined;
  defaultUniversity?: string | undefined;
  programShortName?: string | undefined;
  universityId?: string | undefined;
  courseId?: string | undefined;
  placement?: string | undefined;
  title?: string | undefined;
  description?: string | undefined;
  showArrow?: boolean | undefined;
  triggerLeadingIcon?: "headset" | undefined;
  triggerAriaLabel?: string | undefined;
  customTrigger?: ReactNode | undefined;
  open?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
  hideTrigger?: boolean | undefined;
}

interface ConfirmedEnquiryState {
  readonly leadId: string | undefined;
  readonly universityName: string | undefined;
  readonly courseName: string | undefined;
}

const COUNSELLOR_TICK_ITEMS = ["Free guidance", "No obligation", "Personalised advice"] as const;

const APPLY_TICK_ITEMS = ["Quick form", "Counsellor support", "Verified fees"] as const;

function slugifyIdFallback(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ApplyEnquiryDialog({
  variant = "counsellor",
  triggerLabel = "Apply Now",
  triggerVariant = "primary",
  triggerSize = "md",
  triggerClassName,
  defaultCourse = "",
  defaultUniversity = "",
  programShortName,
  universityId,
  courseId,
  placement = "apply_enquiry_dialog",
  title,
  description,
  showArrow = true,
  triggerLeadingIcon,
  triggerAriaLabel,
  customTrigger,
  open: openProp,
  onOpenChange: onOpenChangeProp,
  hideTrigger = false,
}: ApplyEnquiryDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = openProp ?? internalOpen;
  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedState, setSubmittedState] = useState<ConfirmedEnquiryState | null>(null);
  const submittingLockRef = useRef(false);

  const isApply = variant === "apply";
  const resolvedShortProgram = programShortName?.trim() || defaultCourse.trim() || "Programme";
  const headerTitle =
    title ?? (isApply ? `Apply for ${resolvedShortProgram}` : "Talk to a counsellor");
  const headerSubtitle =
    description ??
    (isApply
      ? "Fill in your details to begin your application."
      : "Share your details and we will call you back.");

  function clearFieldError(field: keyof EnquiryFieldErrors) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (submitError) setSubmitError(null);
  }

  function handleOpenChange(nextOpen: boolean) {
    if (openProp === undefined) {
      setInternalOpen(nextOpen);
    }
    onOpenChangeProp?.(nextOpen);
    if (!nextOpen) {
      setErrors({});
      setSubmitError(null);
      setIsSubmitting(false);
      submittingLockRef.current = false;
      setSubmittedState(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingLockRef.current || isSubmitting) return;

    const formData = new FormData(event.currentTarget);
    const parsed = counsellorEnquirySchema.safeParse({
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      course: defaultCourse || "",
      university: defaultUniversity || undefined,
    });

    if (!parsed.success) {
      const nextErrors: EnquiryFieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "fullName" || key === "email" || key === "phone") {
          nextErrors[key] ??= issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    const pathname = typeof window !== "undefined" ? window.location.pathname : "";
    const pageUrl = typeof window !== "undefined" ? window.location.href : pathname || "/";

    let resolvedPreferredUniversity = parsed.data.university?.trim() || undefined;
    let resolvedUniversityId = universityId?.trim() || undefined;
    let resolvedCourse = parsed.data.course?.trim() || undefined;
    let resolvedCourseId = courseId?.trim() || undefined;

    if ((!resolvedPreferredUniversity || !resolvedCourse) && pathname) {
      const segments = pathname
        .split("/")
        .map((part) => part.trim())
        .filter((part) => part.length > 0);
      if (segments[0] === "universities" && segments[1]) {
        const courseBundle = segments[2]
          ? getCourseBundleBySlugs(segments[1], segments[2])
          : undefined;
        if (courseBundle) {
          resolvedPreferredUniversity ??= courseBundle.university.name;
          resolvedUniversityId ??= courseBundle.university.id;
          resolvedCourse ??= courseBundle.program.name;
          resolvedCourseId ??= courseBundle.program.id;
        } else {
          const uniBundle = getUniversityBundleBySlug(segments[1]);
          if (uniBundle) {
            resolvedPreferredUniversity ??= uniBundle.university.name;
            resolvedUniversityId ??= uniBundle.university.id;
          }
        }
      }
    }

    if (resolvedPreferredUniversity && !resolvedUniversityId) {
      const matchedUni = UNIVERSITIES_CATALOG.find(
        (uni) =>
          uni.name.toLowerCase() === resolvedPreferredUniversity!.toLowerCase() ||
          uni.shortName.toLowerCase() === resolvedPreferredUniversity!.toLowerCase(),
      );
      if (matchedUni) {
        resolvedUniversityId = matchedUni.id;
      }
    }

    const isCourseApplication = isApply && Boolean(resolvedCourse);
    const isUniversityApplication =
      isApply && !isCourseApplication && Boolean(resolvedPreferredUniversity);

    setErrors({});
    setSubmitError(null);
    submittingLockRef.current = true;
    setIsSubmitting(true);

    try {
      const result = isCourseApplication
        ? await submitCourseApplication({
            fullName: parsed.data.fullName,
            email: parsed.data.email,
            phone: parsed.data.phone,
            preferredUniversity: resolvedPreferredUniversity ?? "",
            universityId:
              resolvedUniversityId ??
              slugifyIdFallback(resolvedPreferredUniversity ?? "collegeall"),
            course: resolvedCourse!,
            courseId: resolvedCourseId ?? slugifyIdFallback(resolvedCourse!),
            page_url: pageUrl,
          })
        : isUniversityApplication
          ? await submitUniversityApplication({
              fullName: parsed.data.fullName,
              email: parsed.data.email,
              phone: parsed.data.phone,
              preferredUniversity: resolvedPreferredUniversity!,
              universityId: resolvedUniversityId ?? slugifyIdFallback(resolvedPreferredUniversity!),
              page_url: pageUrl,
            })
          : await submitCounsellorEnquiry({
              enquiryType: "counsellor_enquiry",
              fullName: parsed.data.fullName,
              email: parsed.data.email,
              phone: parsed.data.phone,
              page_url: pageUrl,
            });

      setSubmittedState({
        leadId: result.leadId,
        universityName: resolvedPreferredUniversity,
        courseName: resolvedCourse,
      });

      trackGenerateLead({
        lead_type: isApply ? "admission_enquiry" : "counsellor_enquiry",
        university_id: resolvedUniversityId,
        course_id: resolvedCourseId,
        placement,
      });

      toast.success(
        isCourseApplication
          ? "Course application submitted! Our admission counsellor will reach out shortly."
          : isUniversityApplication
            ? "University application submitted! Our admission counsellor will reach out shortly."
            : "Enquiry submitted! Our counsellor will call you back shortly.",
      );
    } catch (error) {
      const fallbackMsg =
        "Unable to submit your request right now. Please check your details and try again.";
      if (error instanceof ApiError) {
        setSubmitError(error.backendMessage || getUserMessage(error));
      } else {
        setSubmitError(fallbackMsg);
      }
    } finally {
      submittingLockRef.current = false;
      setIsSubmitting(false);
    }
  }

  function handleTriggerClick() {
    if (/apply/i.test(triggerLabel)) {
      trackApplyNow({
        university_id: universityId,
        course_id: courseId,
        placement,
      });
    } else if (/counsellor|talk to us/i.test(triggerLabel)) {
      trackContactClick({
        method: "form",
        placement,
      });
    }
  }

  const triggerNode = hideTrigger ? undefined : customTrigger ? (
    <DialogPrimitive.Trigger asChild>
      <button
        type="button"
        aria-label={triggerAriaLabel}
        onClick={handleTriggerClick}
        className={triggerClassName}
      >
        {customTrigger}
      </button>
    </DialogPrimitive.Trigger>
  ) : (
    <DialogPrimitive.Trigger asChild>
      <Button
        variant={triggerVariant}
        size={triggerSize}
        aria-label={triggerAriaLabel}
        onClick={handleTriggerClick}
        className={triggerClassName}
      >
        {triggerLeadingIcon === "headset" ? <Headset aria-hidden="true" /> : null}
        {triggerLabel}
        {showArrow ? <ArrowRight aria-hidden="true" /> : null}
      </Button>
    </DialogPrimitive.Trigger>
  );

  const leftSubcopy = isApply
    ? defaultUniversity
      ? `Share your details and our counsellor will guide you through admission at ${defaultUniversity}.`
      : "Share your details and our counsellor will guide you through your admission."
    : "Share your details and we will get back to you with personalised admission guidance.";

  const confirmedTarget =
    submittedState?.courseName ||
    submittedState?.universityName ||
    defaultCourse ||
    defaultUniversity ||
    "your preferred programme";

  return (
    <SplitNavyModal
      open={open}
      onOpenChange={handleOpenChange}
      trigger={triggerNode}
      chipIcon={<ScholarshipSparkleIcon size={12} />}
      chipLabel={isApply ? "Apply online" : "Free counselling"}
      headline={
        isApply ? (
          <>
            Start your <span className="text-[#ffb347]">application</span> today
          </>
        ) : (
          <>
            Talk to an <span className="text-[#ffb347]">expert</span> counsellor
          </>
        )
      }
      subcopy={leftSubcopy}
      tickItems={isApply ? APPLY_TICK_ITEMS : COUNSELLOR_TICK_ITEMS}
      desktopIllustration={isApply ? <ApplicationIllustration /> : <CounsellorIllustration />}
      mobileBadgeIcon={isApply ? <ApplicationMobileBadgeIcon /> : <CounsellorMobileBadgeIcon />}
      mobileChipIcon={<ScholarshipSparkleIcon size={10} />}
      mobileSubcopy={isApply ? "Quick form · Counsellor support" : "Free guidance · No obligation"}
      hideMobileBanner={submittedState !== null}
      singleStep
      rightPanelClassName={isApply ? "is-apply-variant" : undefined}
    >
      {submittedState ? (
        <SplitNavyModalSuccess
          srTitle={headerTitle}
          heading="Enquiry Submitted"
          description={`Thank you for reaching out to CollegeAll. An admission counsellor will connect with you regarding ${confirmedTarget}.`}
          chip={
            submittedState.leadId ? (
              <p className="mt-2 font-mono text-xs font-semibold text-primary">
                Reference ID: {submittedState.leadId}
              </p>
            ) : undefined
          }
          action={
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="cb-sch-btn-primary"
            >
              Done
            </button>
          }
        />
      ) : (
        <form noValidate onSubmit={handleSubmit} className="cb-sch-form">
          <SplitNavyModalHeader title={headerTitle} subtitle={headerSubtitle} />

          {isApply && (defaultCourse || defaultUniversity) ? (
            <div className="cb-apply-for-card">
              <span aria-hidden="true" className="cb-apply-for-tile">
                <GraduationCap size={19} strokeWidth={2} />
              </span>
              <div className="cb-apply-for-copy">
                <p className="cb-apply-for-caption">Applying for</p>
                {defaultCourse ? <p className="cb-apply-for-program">{defaultCourse}</p> : null}
                {defaultUniversity ? (
                  <p className={defaultCourse ? "cb-apply-for-uni" : "cb-apply-for-program"}>
                    {defaultUniversity}
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}

          <div className="cb-sch-modal-body">
            <div className="cb-modal-single-stack">
              <SplitNavyModalField label="Full Name" required error={errors.fullName}>
                <Input
                  name="fullName"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className="cb-modal-input"
                  disabled={isSubmitting}
                  onChange={() => clearFieldError("fullName")}
                />
              </SplitNavyModalField>

              <SplitNavyModalField label="Email Address" required error={errors.email}>
                <Input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="cb-modal-input"
                  disabled={isSubmitting}
                  onChange={() => clearFieldError("email")}
                />
              </SplitNavyModalField>

              <SplitNavyModalField label="Mobile Number" required error={errors.phone}>
                {(control) => (
                  <div className="flex items-stretch gap-2 lg:gap-2.5">
                    <span aria-hidden="true" className="cb-modal-prefix">
                      +91
                    </span>
                    <input
                      {...control}
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="numeric"
                      placeholder="10-digit mobile number"
                      className="cb-modal-input flex-1"
                      disabled={isSubmitting}
                      onChange={() => clearFieldError("phone")}
                    />
                  </div>
                )}
              </SplitNavyModalField>
            </div>

            {submitError ? (
              <div
                role="alert"
                className="mt-2.5 flex items-start gap-2 rounded-xl border border-red-400 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
              >
                <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            ) : null}
          </div>

          <SplitNavyModalFooter
            actions={
              <>
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => handleOpenChange(false)}
                  className="cb-sch-btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className="cb-sch-btn-primary"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 aria-hidden="true" size={15} className="animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>{isApply ? "Apply Now" : "Request a call back"}</span>
                      <ArrowRight aria-hidden="true" size={15} />
                    </>
                  )}
                </button>
              </>
            }
            noteFull={
              isApply
                ? "Our counsellor will contact you to complete the admission."
                : "Your details are used only to contact you about admissions."
            }
            noteShort={
              isApply
                ? "Our counsellor will contact you."
                : "Used only to contact you about admissions."
            }
          />
        </form>
      )}
    </SplitNavyModal>
  );
}
