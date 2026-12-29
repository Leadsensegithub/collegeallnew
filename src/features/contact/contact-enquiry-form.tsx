"use client";

import {
  ArrowRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
        className="ct-form-card items-center text-center"
      >
        <span className="flex size-14 items-center justify-center rounded-full bg-success-soft text-success-strong">
          <CheckCircle2 aria-hidden="true" className="size-8" />
        </span>
        <h3 className="mt-2 text-xl font-bold text-navy">Thank You, {submitted.fullName}</h3>
        <p className="max-w-md text-sm leading-relaxed text-ink-muted">
          Your enquiry details have been recorded locally in this preview for{" "}
          <strong className="font-semibold text-ink-strong">{submitted.course}</strong> (
          {submitted.university}).
        </p>

        <dl className="mt-3 w-full max-w-md divide-y divide-border rounded-2xl border border-border bg-surface-page/75 px-4 text-left text-xs sm:text-sm">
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

        <Button type="button" variant="primary" size="md" onClick={handleReset} className="mt-4">
          Submit Another Enquiry <ArrowRight aria-hidden="true" />
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="ct-form-card">
      <div className="ct-form-head">
        <h2 className="ct-form-title">Send us a Message</h2>
        <p className="ct-form-sub">
          Fill in your details and our counsellor will get back to you soon.
        </p>
      </div>

      {/* Row 1: Your Name | Phone Number */}
      <div className="ct-form-row-2">
        <div className="ct-field-wrap">
          <div className="ct-field" data-invalid={Boolean(errors.fullName)}>
            <User aria-hidden="true" className="ct-field-icon" strokeWidth={1.8} />
            <input
              id="ct-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Your Name *"
              aria-label="Your Name"
              aria-required="true"
              aria-invalid={Boolean(errors.fullName)}
              onChange={() => clearError("fullName")}
              className="ct-input"
            />
          </div>
          {errors.fullName ? (
            <p role="alert" className="ct-field-err">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div className="ct-field-wrap">
          <div className="ct-field" data-invalid={Boolean(errors.phone)}>
            <Phone aria-hidden="true" className="ct-field-icon" strokeWidth={1.8} />
            <input
              id="ct-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="numeric"
              placeholder="Phone Number *"
              aria-label="Phone Number"
              aria-required="true"
              aria-invalid={Boolean(errors.phone)}
              onChange={() => clearError("phone")}
              className="ct-input"
            />
          </div>
          {errors.phone ? (
            <p role="alert" className="ct-field-err">
              {errors.phone}
            </p>
          ) : null}
        </div>
      </div>

      {/* Email Address */}
      <div className="ct-field-wrap">
        <div className="ct-field" data-invalid={Boolean(errors.email)}>
          <Mail aria-hidden="true" className="ct-field-icon" strokeWidth={1.8} />
          <input
            id="ct-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Email Address *"
            aria-label="Email Address"
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            onChange={() => clearError("email")}
            className="ct-input"
          />
        </div>
        {errors.email ? (
          <p role="alert" className="ct-field-err">
            {errors.email}
          </p>
        ) : null}
      </div>

      {/* Interested In (existing course select) */}
      <div className="ct-field-wrap">
        <div className="ct-field" data-invalid={Boolean(errors.course)}>
          <GraduationCap aria-hidden="true" className="ct-field-icon" strokeWidth={1.8} />
          <Select
            value={course}
            onValueChange={(value) => {
              setCourse(value);
              clearError("course");
            }}
          >
            <SelectTrigger
              id="ct-course"
              aria-label="Interested In"
              aria-required="true"
              aria-invalid={Boolean(errors.course)}
              className="ct-select-trigger"
            >
              <SelectValue placeholder="Interested In *" />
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
        </div>
        {errors.course ? (
          <p role="alert" className="ct-field-err">
            {errors.course}
          </p>
        ) : null}
      </div>

      {/* Preferred University (preserved existing optional field in matching visual style) */}
      <div className="ct-field-wrap">
        <div className="ct-field">
          <Building2 aria-hidden="true" className="ct-field-icon" strokeWidth={1.8} />
          <Select value={university} onValueChange={setUniversity}>
            <SelectTrigger
              id="ct-university"
              aria-label="Preferred University"
              className="ct-select-trigger"
            >
              <SelectValue placeholder="Preferred University (optional)" />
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
        </div>
      </div>

      {/* Your Message */}
      <div className="ct-field-wrap">
        <div className="ct-field ct-field-textarea" data-invalid={Boolean(errors.message)}>
          <MessageSquare aria-hidden="true" className="ct-field-icon" strokeWidth={1.8} />
          <textarea
            id="ct-message"
            name="message"
            rows={3}
            placeholder="Your Message *"
            aria-label="Your Message"
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            onChange={() => clearError("message")}
            className="ct-textarea"
          />
        </div>
        {errors.message ? (
          <p role="alert" className="ct-field-err">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button type="submit" disabled={isSubmitting} className="ct-submit-btn">
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden="true" className="size-5 animate-spin" />
            <span>Sending Message...</span>
          </>
        ) : (
          <>
            <Send aria-hidden="true" className="size-5" />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
}
