"use client";

import { ArrowRight, MinusCircle, PlusCircle } from "lucide-react";
import { useRef, useState, type FormEvent, type ReactNode } from "react";

import {
  ScholarshipEligibilityFormFieldsBody,
  ScholarshipEligibilitySuccessPanel,
} from "@/features/scholarships/components/scholarship-eligibility-form-panel";
import { openScholarshipEligibilityModal } from "@/features/scholarships/components/scholarship-floating-widget";
import { useScholarshipApplication } from "@/features/scholarships/hooks/use-scholarship-application";
import { GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT } from "@/features/scholarships/programme-context";

import {
  SCHOLARSHIP_HERO_DATA,
  SCHOLARSHIP_QUICK_FORM_COPY,
  type ScholarshipFaqItem,
} from "./scholarship-page-data";

export function ScholarshipModalTriggerButton({
  className,
  children,
}: {
  readonly className?: string | undefined;
  readonly children: ReactNode;
}) {
  return (
    <button type="button" onClick={openScholarshipEligibilityModal} className={className}>
      {children}
    </button>
  );
}

export function ScholarshipProcessScrollButton({
  targetId,
  className,
  children,
}: {
  readonly targetId: string;
  readonly className?: string | undefined;
  readonly children: ReactNode;
}) {
  function handleScroll() {
    const target = document.getElementById(targetId);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <button type="button" onClick={handleScroll} className={className}>
      {children}
    </button>
  );
}

export function ScholarshipHeroEligibilityCard() {
  const formRef = useRef<HTMLFormElement>(null);
  const doneBtnRef = useRef<HTMLButtonElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [copiedRefId, setCopiedRefId] = useState(false);

  const {
    values,
    setters,
    errors,
    submitError,
    isSubmitting,
    submittedRecord,
    clearFieldError,
    submitApplication,
    resetForm,
  } = useScholarshipApplication({
    programme: GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT,
    placement: "scholarship_page_hero_form",
    idPrefix: "sch-hero-",
    showSuccessToast: false,
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitApplication(GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT, "all");
  }

  async function handleCopyReference() {
    if (!submittedRecord) return;
    try {
      await navigator.clipboard?.writeText(submittedRecord.referenceId);
      setCopiedRefId(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedRefId(false);
        copyTimerRef.current = null;
      }, 1500);
    } catch {
      // Ignore clipboard permission errors in restricted contexts.
    }
  }

  function handleDone() {
    resetForm();
    formRef.current?.reset();
    setCopiedRefId(false);
  }

  return (
    <div id="hero-eligibility-form" className="sp-hero-form-card">
      {submittedRecord ? (
        <div className="sp-hero-success-wrap">
          <ScholarshipEligibilitySuccessPanel
            firstName={values.firstName}
            submittedRecord={submittedRecord}
            copiedRefId={copiedRefId}
            onCopyReference={handleCopyReference}
            doneBtnRef={doneBtnRef}
            doneLabel={SCHOLARSHIP_HERO_DATA.formDoneLabel}
            onDone={handleDone}
          />
        </div>
      ) : (
        <>
          <h2 className="sp-hero-form-title">{SCHOLARSHIP_HERO_DATA.formTitle}</h2>
          <div className="sp-hero-form-body">
            <ScholarshipEligibilityFormFieldsBody
              formRef={formRef}
              idPrefix="sch-hero-"
              values={values}
              setters={setters}
              errors={errors}
              submitError={submitError}
              isSubmitting={isSubmitting}
              clearFieldError={clearFieldError}
              onSubmit={handleSubmit}
              submitLabel={SCHOLARSHIP_HERO_DATA.formSubmitLabel}
              showExperienceChips={false}
            />
          </div>
        </>
      )}
    </div>
  );
}

export function ScholarshipQuickCheckCard() {
  const formRef = useRef<HTMLFormElement>(null);
  const doneBtnRef = useRef<HTMLButtonElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [copiedRefId, setCopiedRefId] = useState(false);

  const {
    values,
    setters,
    errors,
    submitError,
    isSubmitting,
    submittedRecord,
    clearFieldError,
    submitApplication,
    resetForm,
  } = useScholarshipApplication({
    programme: GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT,
    placement: "scholarship_page_quick_form",
    idPrefix: "sch-inline-",
    showSuccessToast: false,
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitApplication(GENERAL_SCHOLARSHIP_PROGRAMME_CONTEXT, "all");
  }

  async function handleCopyReference() {
    if (!submittedRecord) return;
    try {
      await navigator.clipboard?.writeText(submittedRecord.referenceId);
      setCopiedRefId(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedRefId(false);
        copyTimerRef.current = null;
      }, 1500);
    } catch {
      // Ignore clipboard permission errors in restricted contexts.
    }
  }

  function handleDone() {
    resetForm();
    formRef.current?.reset();
    setCopiedRefId(false);
  }

  return (
    <div id="quick-check" className="sp-form-outline">
      <div className="sp-form-card">
        {submittedRecord ? (
          <div className="sp-inline-success-wrap">
            <ScholarshipEligibilitySuccessPanel
              firstName={values.firstName}
              submittedRecord={submittedRecord}
              copiedRefId={copiedRefId}
              onCopyReference={handleCopyReference}
              doneBtnRef={doneBtnRef}
              doneLabel={SCHOLARSHIP_QUICK_FORM_COPY.doneLabel}
              onDone={handleDone}
            />
          </div>
        ) : (
          <>
            <span className="sp-form-tag">{SCHOLARSHIP_QUICK_FORM_COPY.tag}</span>
            <h3 className="sp-form-title">{SCHOLARSHIP_QUICK_FORM_COPY.title}</h3>
            <p className="sp-form-sub">{SCHOLARSHIP_QUICK_FORM_COPY.subtitle}</p>

            <div className="sp-inline-form-wrap">
              <ScholarshipEligibilityFormFieldsBody
                formRef={formRef}
                idPrefix="sch-inline-"
                values={values}
                setters={setters}
                errors={errors}
                submitError={submitError}
                isSubmitting={isSubmitting}
                clearFieldError={clearFieldError}
                onSubmit={handleSubmit}
                submitLabel={SCHOLARSHIP_QUICK_FORM_COPY.submitLabel}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function ScholarshipFaqAccordion({ items }: { readonly items: readonly ScholarshipFaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  function handleToggle(index: number) {
    setOpenIndex((prev) => (prev === index ? null : index));
  }

  return (
    <div className="sp-faq-list">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `sp-faq-panel-${index}`;

        return (
          <div key={item.question} className="sp-faq-item" data-open={isOpen ? "true" : "false"}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => handleToggle(index)}
              className="sp-faq-trigger"
            >
              <span className="sp-faq-question">{item.question}</span>
              <span aria-hidden="true" className="sp-faq-icon">
                {isOpen ? (
                  <MinusCircle size={20} strokeWidth={2} />
                ) : (
                  <PlusCircle size={20} strokeWidth={2} />
                )}
              </span>
            </button>

            <div id={panelId} data-open={isOpen ? "true" : "false"} className="sp-faq-panel">
              <div className="sp-faq-panel-inner">
                <p className="sp-faq-answer">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ScholarshipCategoryCardTrigger({
  className,
  accent,
  children,
}: {
  readonly className?: string | undefined;
  readonly accent: string;
  readonly children: ReactNode;
}) {
  return (
    <button
      type="button"
      data-accent={accent}
      onClick={openScholarshipEligibilityModal}
      className={className}
    >
      {children}
    </button>
  );
}

export function ScholarshipCardLearnMoreButton({
  label,
  className,
}: {
  readonly label: string;
  readonly className?: string | undefined;
}) {
  return (
    <button type="button" onClick={openScholarshipEligibilityModal} className={className}>
      <span>{label}</span>
      <ArrowRight aria-hidden="true" size={15} strokeWidth={2.2} />
    </button>
  );
}
