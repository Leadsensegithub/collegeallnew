"use client";

import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  Calendar,
  Check,
  Copy,
  GraduationCap,
  Loader2,
  Mail,
  Phone,
  User,
} from "lucide-react";
import type { FormEvent, RefObject } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/utils/cn";

import {
  PASSING_YEAR_OPTIONS,
  WORK_EXPERIENCE_OPTIONS,
  type ScholarshipFieldErrors,
  type ScholarshipFieldKey,
  type ScholarshipSubmissionData,
} from "../schemas";
import "./scholarship-eligibility-modal.css";
import { ScholarshipCertificateIllustration } from "./scholarship-illustration";

const UG_PERCENTAGE_OPTIONS: readonly { readonly value: string; readonly label: string }[] = [
  { value: "90", label: "90% & above" },
  { value: "85", label: "80% – 89%" },
  { value: "75", label: "70% – 79%" },
  { value: "65", label: "60% – 69%" },
  { value: "55", label: "50% – 59%" },
  { value: "45", label: "Below 50%" },
];

const WORK_EXPERIENCE_CHIPS: readonly {
  readonly value: (typeof WORK_EXPERIENCE_OPTIONS)[number];
  readonly label: string;
}[] = [
  { value: "Nil", label: "Nil" },
  { value: "1–3 Years", label: "1 – 3 Years" },
  { value: "3–6 Years", label: "3 – 6 Years" },
  { value: "6–9 Years", label: "6 – 9 Years" },
  { value: "9+ Years", label: "9+ Years" },
];

export interface ScholarshipFormValues {
  readonly firstName: string;
  readonly lastName: string;
  readonly phone: string;
  readonly email: string;
  readonly ugPercentage: string;
  readonly yearOfPassing: string;
  readonly workExperience: string;
}

export interface ScholarshipFormSetters {
  readonly setFirstName: (val: string) => void;
  readonly setLastName: (val: string) => void;
  readonly setPhone: (val: string) => void;
  readonly setEmail: (val: string) => void;
  readonly setUgPercentage: (val: string) => void;
  readonly setYearOfPassing: (val: string) => void;
  readonly setWorkExperience: (val: string) => void;
}

interface ScholarshipEligibilityFormFieldsBodyProps {
  formRef?: RefObject<HTMLFormElement | null> | undefined;
  idPrefix: string;
  values: ScholarshipFormValues;
  setters: ScholarshipFormSetters;
  errors: ScholarshipFieldErrors;
  submitError: string | null;
  isSubmitting: boolean;
  clearFieldError: (field: ScholarshipFieldKey) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  submitLabel?: string | undefined;
  showExperienceChips?: boolean | undefined;
}

export function ScholarshipEligibilityFormFieldsBody({
  formRef,
  idPrefix,
  values,
  setters,
  errors,
  submitError,
  isSubmitting,
  clearFieldError,
  onSubmit,
  submitLabel = "Check My Eligibility",
  showExperienceChips = true,
}: ScholarshipEligibilityFormFieldsBodyProps) {
  return (
    <form
      ref={formRef}
      noValidate
      autoComplete="off"
      onSubmit={onSubmit}
      className="cb-sch116-form"
    >
      {/* Row 1: First Name | Last Name */}
      <div className="cb-sch116-row-2col">
        <div className="cb-sch116-field-wrap">
          <div className="cb-sch116-field" data-invalid={Boolean(errors.firstName)}>
            <User aria-hidden="true" size={17} strokeWidth={2} className="cb-sch116-field-icon" />
            <input
              id={`${idPrefix}firstName`}
              name="firstName"
              type="text"
              autoComplete="off"
              placeholder="First Name"
              aria-label="First Name"
              aria-invalid={Boolean(errors.firstName)}
              value={values.firstName}
              disabled={isSubmitting}
              onChange={(e) => {
                setters.setFirstName(e.target.value);
                clearFieldError("firstName");
              }}
              className="cb-sch116-input"
            />
          </div>
          {errors.firstName ? (
            <p role="alert" className="cb-sch116-err">
              {errors.firstName}
            </p>
          ) : null}
        </div>

        <div className="cb-sch116-field-wrap">
          <div className="cb-sch116-field" data-invalid={Boolean(errors.lastName)}>
            <User aria-hidden="true" size={17} strokeWidth={2} className="cb-sch116-field-icon" />
            <input
              id={`${idPrefix}lastName`}
              name="lastName"
              type="text"
              autoComplete="off"
              placeholder="Last Name"
              aria-label="Last Name"
              aria-invalid={Boolean(errors.lastName)}
              value={values.lastName}
              disabled={isSubmitting}
              onChange={(e) => {
                setters.setLastName(e.target.value);
                clearFieldError("lastName");
              }}
              className="cb-sch116-input"
            />
          </div>
          {errors.lastName ? (
            <p role="alert" className="cb-sch116-err">
              {errors.lastName}
            </p>
          ) : null}
        </div>
      </div>

      {/* Row 2: Phone Number (+91 inline prefix preserved) */}
      <div className="cb-sch116-field-wrap">
        <div className="cb-sch116-field" data-invalid={Boolean(errors.phone)}>
          <Phone aria-hidden="true" size={17} strokeWidth={2} className="cb-sch116-field-icon" />
          <span aria-hidden="true" className="cb-sch116-phone-prefix">
            +91
          </span>
          <input
            id={`${idPrefix}phone`}
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="off"
            maxLength={10}
            placeholder="Phone Number"
            aria-label="Phone Number"
            aria-invalid={Boolean(errors.phone)}
            value={values.phone}
            disabled={isSubmitting}
            onChange={(e) => {
              const cleaned = e.target.value.replace(/\D/g, "").slice(0, 10);
              setters.setPhone(cleaned);
              clearFieldError("phone");
            }}
            className="cb-sch116-input"
          />
        </div>
        {errors.phone ? (
          <p role="alert" className="cb-sch116-err">
            {errors.phone}
          </p>
        ) : null}
      </div>

      {/* Row 3: Email Address */}
      <div className="cb-sch116-field-wrap">
        <div className="cb-sch116-field" data-invalid={Boolean(errors.email)}>
          <Mail aria-hidden="true" size={17} strokeWidth={2} className="cb-sch116-field-icon" />
          <input
            id={`${idPrefix}email`}
            name="email"
            type="email"
            autoComplete="off"
            placeholder="Email Address"
            aria-label="Email Address"
            aria-invalid={Boolean(errors.email)}
            value={values.email}
            disabled={isSubmitting}
            onChange={(e) => {
              setters.setEmail(e.target.value);
              clearFieldError("email");
            }}
            className="cb-sch116-input"
          />
        </div>
        {errors.email ? (
          <p role="alert" className="cb-sch116-err">
            {errors.email}
          </p>
        ) : null}
      </div>

      {/* Row 4: UG Percentage (%) | Year of Passing */}
      <div className="cb-sch116-row-acad">
        <div className="cb-sch116-field-wrap">
          <div className="cb-sch116-field" data-invalid={Boolean(errors.ugPercentage)}>
            <GraduationCap
              aria-hidden="true"
              size={17}
              strokeWidth={2}
              className="cb-sch116-field-icon"
            />
            <Select
              name="ugPercentage"
              value={values.ugPercentage}
              disabled={isSubmitting}
              onValueChange={(value) => {
                setters.setUgPercentage(value);
                clearFieldError("ugPercentage");
              }}
            >
              <SelectTrigger
                id={`${idPrefix}ugPercentage`}
                aria-label="UG Percentage (%)"
                aria-invalid={Boolean(errors.ugPercentage)}
                className="cb-sch116-select-trigger"
              >
                <SelectValue placeholder="UG Percentage (%)" />
              </SelectTrigger>
              <SelectContent className="cb-sch116-select-content">
                {UG_PERCENTAGE_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {errors.ugPercentage ? (
            <p role="alert" className="cb-sch116-err">
              {errors.ugPercentage}
            </p>
          ) : null}
        </div>

        <div className="cb-sch116-field-wrap">
          <div className="cb-sch116-field" data-invalid={Boolean(errors.yearOfPassing)}>
            <Calendar
              aria-hidden="true"
              size={17}
              strokeWidth={2}
              className="cb-sch116-field-icon"
            />
            <Select
              name="yearOfPassing"
              value={values.yearOfPassing}
              disabled={isSubmitting}
              onValueChange={(value) => {
                setters.setYearOfPassing(value);
                clearFieldError("yearOfPassing");
              }}
            >
              <SelectTrigger
                id={`${idPrefix}yearOfPassing`}
                aria-label="Year of Passing"
                aria-invalid={Boolean(errors.yearOfPassing)}
                className="cb-sch116-select-trigger"
              >
                <SelectValue placeholder="Year of Passing" />
              </SelectTrigger>
              <SelectContent className="cb-sch116-select-content">
                {PASSING_YEAR_OPTIONS.map((year) => (
                  <SelectItem key={year} value={String(year)}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {errors.yearOfPassing ? (
            <p role="alert" className="cb-sch116-err">
              {errors.yearOfPassing}
            </p>
          ) : null}
        </div>
      </div>

      {/* Row 5: Work Experience Select */}
      <div className="cb-sch116-field-wrap">
        <div className="cb-sch116-field" data-invalid={Boolean(errors.workExperience)}>
          <Briefcase
            aria-hidden="true"
            size={17}
            strokeWidth={2}
            className="cb-sch116-field-icon"
          />
          <Select
            name="workExperience"
            value={values.workExperience}
            disabled={isSubmitting}
            onValueChange={(value) => {
              setters.setWorkExperience(value);
              clearFieldError("workExperience");
            }}
          >
            <SelectTrigger
              id={`${idPrefix}workExperience`}
              aria-label="Work Experience"
              aria-invalid={Boolean(errors.workExperience)}
              className="cb-sch116-select-trigger"
            >
              <SelectValue placeholder="Work Experience" />
            </SelectTrigger>
            <SelectContent className="cb-sch116-select-content">
              {WORK_EXPERIENCE_OPTIONS.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {errors.workExperience ? (
          <p role="alert" className="cb-sch116-err">
            {errors.workExperience}
          </p>
        ) : null}
      </div>

      {/* Row 6: Quick-pick Work Experience Chips synced with select */}
      {showExperienceChips ? (
        <div className="cb-sch116-chips" role="group" aria-label="Quick select work experience">
          {WORK_EXPERIENCE_CHIPS.map((chip) => {
            const selected = values.workExperience === chip.value;
            return (
              <button
                key={chip.value}
                type="button"
                disabled={isSubmitting}
                aria-pressed={selected}
                onClick={() => {
                  setters.setWorkExperience(chip.value);
                  clearFieldError("workExperience");
                }}
                className={cn(
                  "cb-sch116-chip-btn",
                  chip.value === "Nil" && "is-nil",
                  selected && "is-selected",
                )}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {submitError ? (
        <div role="alert" className="cb-sch116-submit-err">
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="cb-sch116-submit"
      >
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden="true" size={20} className="animate-spin" />
            <span>Processing...</span>
          </>
        ) : (
          <>
            <span>{submitLabel}</span>
            <ArrowRight aria-hidden="true" size={20} strokeWidth={2.3} />
          </>
        )}
      </button>
    </form>
  );
}

interface ScholarshipEligibilitySuccessPanelProps {
  firstName: string;
  submittedRecord: ScholarshipSubmissionData;
  copiedRefId: boolean;
  onCopyReference: () => void;
  doneBtnRef?: RefObject<HTMLButtonElement | null> | undefined;
  doneLabel?: string | undefined;
  onDone: () => void;
}

export function ScholarshipEligibilitySuccessPanel({
  firstName,
  submittedRecord,
  copiedRefId,
  onCopyReference,
  doneBtnRef,
  doneLabel = "Back to programme",
  onDone,
}: ScholarshipEligibilitySuccessPanelProps) {
  return (
    <div className="cb-sch122-inner">
      <ScholarshipCertificateIllustration className="cb-sch122-illus" />

      <p className="cb-sch122-eyebrow">Application received</p>

      <h2 className="cb-sch122-title">
        Thanks, <span className="cb-sch122-name">{firstName.trim()}</span>!
      </h2>

      <p className="cb-sch122-desc">
        We received your application. Our counsellor will get back to you with the scholarship
        eligibility.
      </p>

      <div className="cb-sch122-ref-box">
        <div className="cb-sch122-ref-meta">
          <span className="cb-sch122-ref-label">REFERENCE ID</span>
          <span className="cb-sch122-ref-code">{submittedRecord.referenceId}</span>
        </div>

        <button
          type="button"
          aria-label="Copy reference ID"
          onClick={onCopyReference}
          className="cb-sch122-copy-btn"
        >
          {copiedRefId ? (
            <>
              <Check aria-hidden="true" size={15} strokeWidth={2.2} />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy aria-hidden="true" size={15} strokeWidth={2} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <button ref={doneBtnRef} type="button" onClick={onDone} className="cb-sch122-done-btn">
        <span>{doneLabel}</span>
        <ArrowRight aria-hidden="true" size={17} strokeWidth={2.4} />
      </button>
    </div>
  );
}
