"use client";

import { Field } from "@/components/ui/field";
import { Input, controlClassName } from "@/components/ui/input";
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
} from "../schemas";

interface SharedFieldValues {
  readonly firstName: string;
  readonly lastName: string;
  readonly phone: string;
  readonly email: string;
  readonly ugPercentage: string;
  readonly yearOfPassing: string;
  readonly workExperience: string;
}

interface SharedFieldSetters {
  readonly setFirstName: (val: string) => void;
  readonly setLastName: (val: string) => void;
  readonly setPhone: (val: string) => void;
  readonly setEmail: (val: string) => void;
  readonly setUgPercentage: (val: string) => void;
  readonly setYearOfPassing: (val: string) => void;
  readonly setWorkExperience: (val: string) => void;
}

interface ScholarshipFieldSectionProps {
  values: SharedFieldValues;
  setters: SharedFieldSetters;
  errors: ScholarshipFieldErrors;
  isSubmitting: boolean;
  onClearError: (field: ScholarshipFieldKey) => void;
  idPrefix?: string | undefined;
}

export function ScholarshipPersonalFields({
  values,
  setters,
  errors,
  isSubmitting,
  onClearError,
  idPrefix = "sch-",
}: ScholarshipFieldSectionProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Field id={`${idPrefix}firstName`} label="First Name" required error={errors.firstName}>
        <Input
          name="firstName"
          autoComplete="given-name"
          placeholder="Enter your first name"
          value={values.firstName}
          disabled={isSubmitting}
          onChange={(e) => {
            setters.setFirstName(e.target.value);
            onClearError("firstName");
          }}
        />
      </Field>

      <Field id={`${idPrefix}lastName`} label="Last Name" required error={errors.lastName}>
        <Input
          name="lastName"
          autoComplete="family-name"
          placeholder="Enter your last name"
          value={values.lastName}
          disabled={isSubmitting}
          onChange={(e) => {
            setters.setLastName(e.target.value);
            onClearError("lastName");
          }}
        />
      </Field>

      <Field
        id={`${idPrefix}phone`}
        label="Phone Number"
        required
        hint="10-digit Indian mobile number"
        error={errors.phone}
      >
        {(control) => (
          <div className="flex items-stretch gap-2">
            <span
              aria-hidden="true"
              className="inline-flex h-12 shrink-0 items-center rounded-control border border-border-strong bg-surface-page px-3.5 text-sm font-semibold text-ink-strong"
            >
              +91
            </span>
            <input
              {...control}
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              placeholder="9876543210"
              value={values.phone}
              disabled={isSubmitting}
              onChange={(e) => {
                const cleaned = e.target.value.replace(/\D/g, "").slice(0, 10);
                setters.setPhone(cleaned);
                onClearError("phone");
              }}
              className={cn(controlClassName, "h-12 flex-1")}
            />
          </div>
        )}
      </Field>

      <Field id={`${idPrefix}email`} label="Email Address" required error={errors.email}>
        <Input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          disabled={isSubmitting}
          onChange={(e) => {
            setters.setEmail(e.target.value);
            onClearError("email");
          }}
        />
      </Field>
    </div>
  );
}

export function ScholarshipAcademicFields({
  values,
  setters,
  errors,
  isSubmitting,
  onClearError,
  idPrefix = "sch-",
}: ScholarshipFieldSectionProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <Field
        id={`${idPrefix}ugPercentage`}
        label="UG Percentage"
        required
        hint="Enter a value between 0 and 100"
        error={errors.ugPercentage}
      >
        {(control) => (
          <div className="relative">
            <input
              {...control}
              name="ugPercentage"
              type="number"
              inputMode="decimal"
              min={0}
              max={100}
              step="0.01"
              placeholder="75.5"
              value={values.ugPercentage}
              disabled={isSubmitting}
              onChange={(e) => {
                setters.setUgPercentage(e.target.value);
                onClearError("ugPercentage");
              }}
              className={cn(controlClassName, "h-12 pr-10")}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-sm font-semibold text-ink-subtle"
            >
              %
            </span>
          </div>
        )}
      </Field>

      <div className="contents">
        <Field
          id={`${idPrefix}yearOfPassing`}
          label="Year of Passing"
          required
          error={errors.yearOfPassing}
        >
          {(control) => (
            <Select
              name="yearOfPassing"
              value={values.yearOfPassing}
              disabled={isSubmitting}
              onValueChange={(value) => {
                setters.setYearOfPassing(value);
                onClearError("yearOfPassing");
              }}
            >
              <SelectTrigger {...control}>
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent>
                {PASSING_YEAR_OPTIONS.map((year) => (
                  <SelectItem key={year} value={String(year)}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </Field>

        <Field
          id={`${idPrefix}workExperience`}
          label="Work Experience"
          required
          error={errors.workExperience}
        >
          {(control) => (
            <Select
              name="workExperience"
              value={values.workExperience}
              disabled={isSubmitting}
              onValueChange={(value) => {
                setters.setWorkExperience(value);
                onClearError("workExperience");
              }}
            >
              <SelectTrigger {...control}>
                <SelectValue placeholder="Select experience" />
              </SelectTrigger>
              <SelectContent>
                {WORK_EXPERIENCE_OPTIONS.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </Field>
      </div>
    </div>
  );
}
