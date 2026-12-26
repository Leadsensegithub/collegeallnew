"use client";

import { GraduationCap, IndianRupee, Star, Users, X } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { cn } from "@/utils/cn";

import { useScholarshipApplication } from "../hooks/use-scholarship-application";
import type { ScholarshipProgrammeContext } from "../schemas";
import {
  ScholarshipEligibilityFormFieldsBody,
  ScholarshipEligibilitySuccessPanel,
} from "./scholarship-eligibility-form-panel";
import "./scholarship-eligibility-modal.css";
import { ScholarshipCapBooksIllustration } from "./scholarship-illustration";

interface ScholarshipEligibilityModalProps {
  open: boolean;
  onOpenChange: (nextOpen: boolean) => void;
  programme: ScholarshipProgrammeContext;
  onReturnFocus?: (() => void) | undefined;
}

export function ScholarshipEligibilityModal({
  open,
  onOpenChange,
  programme,
  onReturnFocus,
}: ScholarshipEligibilityModalProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneBtnRef = useRef<HTMLButtonElement>(null);
  const prevOpenRef = useRef(false);
  const copyTimerRef = useRef<number | null>(null);
  const closeResetTimerRef = useRef<number | null>(null);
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
    programme,
    placement: "course_scholarship_modal",
    idPrefix: "sch-modal-",
    showSuccessToast: false,
  });

  useEffect(() => {
    const wasOpen = prevOpenRef.current;
    prevOpenRef.current = open;
    if (open && !wasOpen) {
      if (closeResetTimerRef.current !== null) {
        window.clearTimeout(closeResetTimerRef.current);
        closeResetTimerRef.current = null;
      }
      resetForm();
      formRef.current?.reset();
      setCopiedRefId(false);
    } else if (!open && wasOpen) {
      if (closeResetTimerRef.current !== null) {
        window.clearTimeout(closeResetTimerRef.current);
      }
      closeResetTimerRef.current = window.setTimeout(() => {
        resetForm();
        setCopiedRefId(false);
        closeResetTimerRef.current = null;
      }, 180);
    }
  }, [open, resetForm]);

  useEffect(() => {
    const handlePageShow = () => {
      resetForm();
      formRef.current?.reset();
      setCopiedRefId(false);
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => {
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [resetForm]);

  useEffect(() => {
    if (!open || !submittedRecord) return;
    const frame = window.requestAnimationFrame(() => {
      doneBtnRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open, submittedRecord]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (closeResetTimerRef.current !== null) {
        window.clearTimeout(closeResetTimerRef.current);
      }
    };
  }, []);

  function handleOpenChange(nextOpen: boolean) {
    onOpenChange(nextOpen);
  }

  async function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitApplication(programme, "all");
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

  return (
    <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn("cb-sch116-overlay", submittedRecord && "is-success-mode")}
        >
          <DialogPrimitive.Content
            ref={contentRef}
            tabIndex={-1}
            aria-describedby={undefined}
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              if (submittedRecord) {
                doneBtnRef.current?.focus();
              } else {
                contentRef.current?.focus();
              }
            }}
            onCloseAutoFocus={
              onReturnFocus
                ? (event) => {
                    event.preventDefault();
                    onReturnFocus();
                  }
                : undefined
            }
            className={submittedRecord ? "cb-sch122-card" : "cb-sch116-content"}
          >
            <DialogPrimitive.Title className="sr-only">
              {submittedRecord
                ? "Scholarship application submitted"
                : "Check Your Scholarship Eligibility"}
            </DialogPrimitive.Title>

            {submittedRecord ? (
              <>
                <DialogPrimitive.Close aria-label="Close" className="cb-sch122-close">
                  <X aria-hidden="true" size={20} strokeWidth={2.2} />
                </DialogPrimitive.Close>

                <ScholarshipEligibilitySuccessPanel
                  firstName={values.firstName}
                  submittedRecord={submittedRecord}
                  copiedRefId={copiedRefId}
                  onCopyReference={handleCopyReference}
                  doneBtnRef={doneBtnRef}
                  doneLabel="Back to programme"
                  onDone={() => handleOpenChange(false)}
                />
              </>
            ) : (
              <>
                {/* Desktop Left Panel */}
                <aside aria-hidden="true" className="cb-sch116-left">
                  <ScholarshipCapBooksIllustration className="cb-sch116-cap-desktop" />

                  <div className="cb-sch116-chip">
                    <GraduationCap aria-hidden="true" size={16} strokeWidth={2.2} />
                    <span>Scholarship Support</span>
                  </div>

                  <p className="cb-sch116-left-title">
                    <span>Check Your</span>
                    <span className="cb-sch116-purple">Scholarship</span>
                    <span className="cb-sch116-purple">Eligibility</span>
                  </p>

                  <p className="cb-sch116-left-sub">
                    Find out the scholarship you can get on your dream course in just{" "}
                    <span className="cb-sch116-sub-hl">1 minute.</span>
                  </p>

                  <div className="cb-sch116-benefits">
                    <div className="cb-sch116-benefit">
                      <span className="cb-sch116-benefit-tile is-violet">
                        <IndianRupee aria-hidden="true" size={24} strokeWidth={1.9} />
                      </span>
                      <p className="cb-sch116-benefit-label">Fee Concessions</p>
                    </div>

                    <div className="cb-sch116-benefit">
                      <span className="cb-sch116-benefit-tile is-gold">
                        <Star aria-hidden="true" size={24} strokeWidth={1.9} />
                      </span>
                      <p className="cb-sch116-benefit-label">Merit &amp; Performance Based</p>
                    </div>

                    <div className="cb-sch116-benefit">
                      <span className="cb-sch116-benefit-tile is-blue">
                        <Users aria-hidden="true" size={24} strokeWidth={1.9} />
                      </span>
                      <p className="cb-sch116-benefit-label">Multiple Scholarship Options</p>
                    </div>
                  </div>
                </aside>

                {/* Mobile Sheet Header */}
                <div className="cb-sch116-mob-header">
                  <div aria-hidden="true" className="cb-sch116-mob-handle" />

                  <DialogPrimitive.Close aria-label="Close popup" className="cb-sch116-mob-close">
                    <X aria-hidden="true" size={20} strokeWidth={2.2} />
                  </DialogPrimitive.Close>

                  <div className="cb-sch116-mob-row">
                    <ScholarshipCapBooksIllustration className="cb-sch116-cap-mobile" />

                    <div className="cb-sch116-mob-copy">
                      <span className="cb-sch116-mob-chip">
                        <GraduationCap aria-hidden="true" size={12} strokeWidth={2.2} />
                        <span>Scholarship Support</span>
                      </span>

                      <p className="cb-sch116-mob-title">
                        Check Your <span className="cb-sch116-purple">Scholarship Eligibility</span>
                      </p>

                      <p className="cb-sch116-mob-sub">
                        Find out your scholarship in just{" "}
                        <span className="cb-sch116-sub-hl">1 minute.</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Panel */}
                <div className="cb-sch116-right">
                  <DialogPrimitive.Close aria-label="Close popup" className="cb-sch116-desk-close">
                    <X aria-hidden="true" size={20} strokeWidth={2.2} />
                  </DialogPrimitive.Close>

                  <div className="cb-sch116-card">
                    <div className="cb-sch116-desk-head">
                      <h2 className="cb-sch116-form-title">Check Your Eligibility</h2>
                    </div>

                    <ScholarshipEligibilityFormFieldsBody
                      formRef={formRef}
                      idPrefix="sch-modal-"
                      values={values}
                      setters={setters}
                      errors={errors}
                      submitError={submitError}
                      isSubmitting={isSubmitting}
                      clearFieldError={clearFieldError}
                      onSubmit={handleFormSubmit}
                    />
                  </div>
                </div>
              </>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Overlay>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
