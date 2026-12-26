"use client";

import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useScholarshipApplication } from "../hooks/use-scholarship-application";
import type { ScholarshipProgrammeContext } from "../schemas";
import { ScholarshipAcademicFields, ScholarshipPersonalFields } from "./scholarship-form-fields";

interface ScholarshipApplicationFormProps {
  initialProgramme: ScholarshipProgrammeContext | null;
  availableProgrammes?: readonly ScholarshipProgrammeContext[] | undefined;
}

function formatSubmissionTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function ScholarshipApplicationForm({
  initialProgramme,
  availableProgrammes = [],
}: ScholarshipApplicationFormProps) {
  const [selectedProgramme, setSelectedProgramme] = useState<ScholarshipProgrammeContext | null>(
    initialProgramme ?? availableProgrammes[0] ?? null,
  );

  const {
    values,
    setters,
    errors,
    submitError,
    isSubmitting,
    submittedRecord,
    clearFieldError,
    submitApplication,
  } = useScholarshipApplication({
    programme: selectedProgramme,
    placement: "scholarship_eligibility_form",
    idPrefix: "sch-page-",
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitApplication(selectedProgramme, "all");
  }

  if (submittedRecord) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-border bg-surface p-6 shadow-panel sm:p-8"
      >
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <span
            aria-hidden="true"
            className="flex size-16 items-center justify-center rounded-full bg-success-soft text-success-strong"
          >
            <CheckCircle2 className="size-9" strokeWidth={2} />
          </span>

          <h2 className="mt-4 text-2xl font-bold text-ink-strong sm:text-3xl">
            Application Received!
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
            We received your application. Our counsellor will get back to you with the scholarship
            eligibility.
          </p>

          <dl className="mt-6 grid w-full grid-cols-1 gap-3 rounded-xl border border-border bg-surface-page p-4 text-left sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold tracking-wide text-ink-subtle uppercase">
                Application Reference ID
              </dt>
              <dd className="mt-1 font-mono text-sm font-bold text-primary">
                {submittedRecord.referenceId}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wide text-ink-subtle uppercase">
                Submitted On
              </dt>
              <dd className="mt-1 text-sm font-semibold text-ink-strong">
                {formatSubmissionTimestamp(submittedRecord.submittedAt)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wide text-ink-subtle uppercase">
                University
              </dt>
              <dd className="mt-1 text-sm font-semibold text-ink-strong">
                {submittedRecord.universityName}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wide text-ink-subtle uppercase">
                Programme
              </dt>
              <dd className="mt-1 text-sm font-semibold text-ink-strong">
                {submittedRecord.programmeName}
              </dd>
            </div>
          </dl>

          <div className="mt-7 flex w-full flex-col justify-center gap-3 sm:flex-row">
            <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
              <Link href={submittedRecord.programmeUrl}>
                <ArrowLeft aria-hidden="true" className="size-4" />
                Back to Programme
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Automatically Captured Programme Summary Card */}
      {selectedProgramme ? (
        <section
          aria-label="Selected programme summary"
          className="rounded-2xl border border-brand-200 bg-surface-sky/75 p-4 sm:p-5"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground"
              >
                <GraduationCap className="size-5" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-bold tracking-wider text-primary uppercase">
                  Verified Programme Context
                </p>
                <p className="mt-0.5 text-base font-bold text-ink-strong">
                  {selectedProgramme.programmeName}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted sm:text-sm">
                  <span className="inline-flex items-center gap-1 font-medium text-ink">
                    <Building2 aria-hidden="true" className="size-3.5 text-primary" />
                    {selectedProgramme.universityName}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Programme Fee:{" "}
                    <strong className="text-ink-strong">{selectedProgramme.programmeFee}</strong>
                  </span>
                </div>
              </div>
            </div>

            <Link
              href={selectedProgramme.programmeUrl}
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 self-start rounded-xl border border-brand-200 bg-surface px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-surface-sky sm:self-center"
            >
              <ArrowLeft aria-hidden="true" className="size-3.5" />
              Back to Programme
            </Link>
          </div>
        </section>
      ) : null}

      {/* Direct-visit programme fallback selector if URL omitted query params */}
      {!initialProgramme && availableProgrammes.length > 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-card">
          <Field label="Select University & Programme" required>
            {(control) => (
              <Select
                value={
                  selectedProgramme
                    ? `${selectedProgramme.universitySlug}::${selectedProgramme.programmeSlug}`
                    : ""
                }
                onValueChange={(value) => {
                  const [uniSlug, progSlug] = value.split("::");
                  const match = availableProgrammes.find(
                    (item) => item.universitySlug === uniSlug && item.programmeSlug === progSlug,
                  );
                  if (match) setSelectedProgramme(match);
                }}
              >
                <SelectTrigger {...control}>
                  <SelectValue placeholder="Choose a university programme" />
                </SelectTrigger>
                <SelectContent>
                  {availableProgrammes.map((item) => (
                    <SelectItem
                      key={`${item.universityId}-${item.programmeId}`}
                      value={`${item.universitySlug}::${item.programmeSlug}`}
                    >
                      {item.universityName} — {item.programmeName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </Field>
        </div>
      ) : null}

      <form
        noValidate
        onSubmit={handleSubmit}
        className="rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-7"
      >
        <div>
          <div className="border-b border-border pb-3">
            <p className="text-xs font-bold tracking-wider text-primary uppercase">Section A</p>
            <h2 className="mt-0.5 text-lg font-bold text-ink-strong">Personal Information</h2>
          </div>

          <div className="mt-4">
            <ScholarshipPersonalFields
              values={values}
              setters={setters}
              errors={errors}
              isSubmitting={isSubmitting}
              onClearError={clearFieldError}
              idPrefix="sch-page-"
            />
          </div>
        </div>

        <div className="mt-7">
          <div className="border-b border-border pb-3">
            <p className="text-xs font-bold tracking-wider text-primary uppercase">Section B</p>
            <h2 className="mt-0.5 text-lg font-bold text-ink-strong">Academic Information</h2>
          </div>

          <div className="mt-4">
            <ScholarshipAcademicFields
              values={values}
              setters={setters}
              errors={errors}
              isSubmitting={isSubmitting}
              onClearError={clearFieldError}
              idPrefix="sch-page-"
            />
          </div>
        </div>

        {submitError ? (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-danger/30 bg-danger-soft px-4 py-3 text-sm font-medium text-danger"
          >
            <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>{submitError}</span>
          </div>
        ) : null}

        {isSubmitting ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 flex items-center gap-2.5 rounded-xl border border-brand-200 bg-surface-sky px-4 py-3 text-sm font-semibold text-primary"
          >
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            <span>Processing your application...</span>
          </div>
        ) : null}

        <div className="mt-6 flex flex-col items-stretch justify-between gap-3 border-t border-border pt-5 sm:flex-row sm:items-center">
          <p className="inline-flex items-center gap-2 text-xs text-ink-muted">
            <ShieldCheck aria-hidden="true" className="size-4 shrink-0 text-success-strong" />
            <span>Eligibility is verified individually by our admissions counsellor.</span>
          </p>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting || !selectedProgramme}
            aria-busy={isSubmitting}
            className="w-full rounded-xl px-7 sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                <span>Processing your application...</span>
              </>
            ) : (
              <>
                <span>Check My Eligibility</span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
