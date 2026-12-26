"use client";

import { ArrowRight, CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { COURSE_CONCEPTS } from "@/features/home/data/homepage-content";
import { UNIVERSITIES_CATALOG } from "@/features/universities/client";
import { trackGenerateLead } from "@/lib/analytics";

const contactEnquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name."),
  email: z.email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number."),
  course: z.string().min(1, "Select an interested course."),
  university: z.string().optional(),
  message: z
    .string()
    .trim()
    .min(10, "Share a brief message (at least 10 characters) so we can guide you accurately."),
});

type ContactFieldKey = "fullName" | "email" | "phone" | "course" | "message";
type ContactFieldErrors = Partial<Record<ContactFieldKey, string>>;

interface SubmittedSummary {
  fullName: string;
  email: string;
  course: string;
  university: string;
}

export function ContactEnquiryForm() {
  const [course, setCourse] = useState("");
  const [university, setUniversity] = useState("");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedSummary | null>(null);

  function clearError(field: ContactFieldKey) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const formData = new FormData(event.currentTarget);
    const parsed = contactEnquirySchema.safeParse({
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      course,
      university: university || undefined,
      message: formData.get("message"),
    });

    if (!parsed.success) {
      const nextErrors: ContactFieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          key === "fullName" ||
          key === "email" ||
          key === "phone" ||
          key === "course" ||
          key === "message"
        ) {
          nextErrors[key] ??= issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Client-side visual confirmation state (UI-only; no backend submission configured yet).
    await new Promise((resolve) => setTimeout(resolve, 450));

    const matchedUniversity = parsed.data.university
      ? UNIVERSITIES_CATALOG.find(
          (item) =>
            item.name === parsed.data.university || item.shortName === parsed.data.university,
        )
      : undefined;

    setIsSubmitting(false);
    setSubmitted({
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      course: parsed.data.course,
      university: parsed.data.university || "Open to counsellor suggestions",
    });
    trackGenerateLead({
      lead_type: "contact_enquiry",
      university_id: matchedUniversity?.id,
      placement: "contact_page_form",
    });
    toast.success("Enquiry details validated and prepared cleanly.");
  }

  function handleReset() {
    setSubmitted(null);
    setCourse("");
    setUniversity("");
    setErrors({});
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center rounded-3xl border border-brand-200 bg-surface p-7 text-center shadow-panel sm:p-9"
      >
        <span className="flex size-14 items-center justify-center rounded-full bg-success-soft text-success-strong">
          <CheckCircle2 aria-hidden="true" className="size-8" />
        </span>
        <h3 className="mt-4 text-xl font-bold text-navy">Thank You, {submitted.fullName}</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
          Your enquiry details have been recorded locally in this preview for{" "}
          <strong className="font-semibold text-ink-strong">{submitted.course}</strong> (
          {submitted.university}).
        </p>

        <dl className="mt-5 w-full max-w-md divide-y divide-border rounded-2xl border border-border bg-surface-page/75 px-4 text-left text-xs sm:text-sm">
          <div className="flex justify-between gap-3 py-2.5">
            <dt className="font-medium text-ink-subtle">Email</dt>
            <dd className="font-semibold text-ink-strong">{submitted.email}</dd>
          </div>
          <div className="flex justify-between gap-3 py-2.5">
            <dt className="font-medium text-ink-subtle">Course Interest</dt>
            <dd className="font-semibold text-ink-strong">{submitted.course}</dd>
          </div>
          <div className="flex justify-between gap-3 py-2.5">
            <dt className="font-medium text-ink-subtle">University</dt>
            <dd className="font-semibold text-ink-strong">{submitted.university}</dd>
          </div>
        </dl>

        <Button type="button" variant="primary" size="md" onClick={handleReset} className="mt-6">
          Submit Another Enquiry <ArrowRight aria-hidden="true" />
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-4.5 rounded-3xl border border-border bg-surface p-6 shadow-panel sm:p-8"
    >
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-bold text-navy">Send Your Student Enquiry</h2>
        <p className="mt-1 text-xs text-ink-muted sm:text-sm">
          Fields marked with <span className="font-bold text-danger">*</span> are required.
        </p>
      </div>

      <Field label="Full Name" required error={errors.fullName}>
        <Input
          name="fullName"
          autoComplete="name"
          placeholder="Enter your full name"
          onChange={() => clearError("fullName")}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Email Address" required error={errors.email}>
          <Input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            onChange={() => clearError("email")}
          />
        </Field>

        <Field label="Mobile Number" required error={errors.phone}>
          <Input
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="numeric"
            placeholder="10-digit mobile number"
            onChange={() => clearError("phone")}
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Interested Course" required error={errors.course}>
          {(control) => (
            <Select
              value={course}
              onValueChange={(value) => {
                setCourse(value);
                clearError("course");
              }}
            >
              <SelectTrigger {...control}>
                <SelectValue placeholder="Choose a course" />
              </SelectTrigger>
              <SelectContent>
                {COURSE_CONCEPTS.map((item) => (
                  <SelectItem key={item.title} value={item.title}>
                    {item.title}
                  </SelectItem>
                ))}
                <SelectItem value="Undecided / Need Counselling">
                  Undecided / Need Counselling
                </SelectItem>
              </SelectContent>
            </Select>
          )}
        </Field>

        <Field label="Preferred University">
          {(control) => (
            <Select value={university} onValueChange={setUniversity}>
              <SelectTrigger {...control}>
                <SelectValue placeholder="Any partner university" />
              </SelectTrigger>
              <SelectContent>
                {UNIVERSITIES_CATALOG.map((uni) => (
                  <SelectItem key={uni.id} value={uni.name}>
                    {uni.name} ({uni.city})
                  </SelectItem>
                ))}
                <SelectItem value="Open to Suggestions">Open to Suggestions</SelectItem>
              </SelectContent>
            </Select>
          )}
        </Field>
      </div>

      <Field label="Enquiry Message" required error={errors.message}>
        <Textarea
          name="message"
          rows={4}
          placeholder="Tell us about your academic background, preferred learning mode (UG, PG, or Online), or questions you would like answered."
          onChange={() => clearError("message")}
        />
      </Field>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={isSubmitting}
        className="mt-1 w-full shadow-button sm:w-fit"
      >
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden="true" className="animate-spin" />
            Submitting Enquiry...
          </>
        ) : (
          <>
            <Send aria-hidden="true" className="size-4" />
            Submit Enquiry
          </>
        )}
      </Button>
    </form>
  );
}
