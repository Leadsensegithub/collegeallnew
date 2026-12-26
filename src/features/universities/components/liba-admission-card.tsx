"use client";

import { CheckCircle2, ChevronDown, ClipboardList } from "lucide-react";
import { useId, useState } from "react";

import { cn } from "@/utils/cn";

import "./liba-admission-card.css";

interface FeeBox {
  readonly label: string;
  readonly amount: string;
}

interface LibaAdmissionStep {
  readonly number: number;
  readonly title: string;
  readonly hint: string;
  readonly details: string;
  readonly feeBoxes?: readonly FeeBox[];
}

const LIBA_STEPS: readonly LibaAdmissionStep[] = [
  {
    number: 1,
    title: "Register Online",
    hint: "Create your account",
    details: "Create an applicant account and fill in academic, career, and programme details.",
  },
  {
    number: 2,
    title: "Pay Registration Fee",
    hint: "Initial fee, by programme",
    details: "Remit the applicable initial registration fee for your programme.",
    feeBoxes: [
      { label: "Online PGDM", amount: "₹3,100" },
      { label: "PGP", amount: "₹2,250" },
      { label: "Algo Trading", amount: "₹1,991" },
      { label: "Executive Diplomas", amount: "₹2,500" },
    ],
  },
  {
    number: 3,
    title: "Verify Documents & Eligibility",
    hint: "Upload for review",
    details:
      "Upload degree certificates, mark sheets, ID proof, and professional documents for review.",
  },
  {
    number: 4,
    title: "Fee Settlement & Enrolment",
    hint: "Pay tuition, unlock cohort",
    details:
      "Complete programme tuition payment or corporate sponsorship invoicing through LeadSense Media to unlock cohort access.",
  },
];

const LIBA_REQUIRED_DOCUMENTS: readonly string[] = [
  "Bachelor's degree certificate & consolidated/semester mark sheets",
  "Government photo ID proof (Aadhaar / Passport / PAN)",
  "Updated CV / resume or work experience proof (where applicable)",
  "Corporate sponsorship authorization letter (if claiming employer funding)",
];

export function LibaAdmissionProcessCard({ headingId }: { headingId?: string }) {
  const [selectedDesktopStep, setSelectedDesktopStep] = useState<number>(1);
  const [openMobileStep, setOpenMobileStep] = useState<number | null>(2);
  const [docsOpen, setDocsOpen] = useState<boolean>(false);
  const generatedHeadingId = useId();
  const baseId = useId();

  const resolvedHeadingId = headingId ?? generatedHeadingId;
  const activeStep =
    LIBA_STEPS.find((step) => step.number === selectedDesktopStep) ?? LIBA_STEPS[0]!;
  const docsListId = `${baseId}-docs-list`;

  return (
    <div className="liba-adm-card">
      <div className="liba-adm-header">
        <ClipboardList aria-hidden="true" className="liba-adm-header-icon" />
        <h2 id={resolvedHeadingId} className="liba-adm-heading">
          Admission Process
        </h2>
        <span className="liba-adm-steps-pill">4 steps</span>
      </div>

      <p className="liba-adm-intro-desktop">
        Admission to LIBA Online PGDM, PGP programmes, and On-Campus Executive Diplomas follows an
        online application, academic/professional document review, and registration payment
        facilitated via LeadSense Media India Pvt. Ltd.
      </p>

      <p className="liba-adm-intro-mobile">
        Online application, document review and registration payment, facilitated via LeadSense
        Media India Pvt. Ltd.
      </p>

      {/* Desktop layout (min-width: 1024px): 4 equal tiles + active details panel */}
      <div className="liba-adm-desktop-tabs">
        <div className="liba-adm-tiles-grid">
          {LIBA_STEPS.map((step) => {
            const isSelected = step.number === selectedDesktopStep;
            return (
              <button
                key={step.number}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedDesktopStep(step.number)}
                className={cn("liba-adm-tile", isSelected && "is-selected")}
              >
                <div className="liba-adm-tile-top">
                  <span
                    aria-hidden="true"
                    className={cn("liba-adm-circle", isSelected && "is-active")}
                  >
                    {step.number}
                  </span>
                  {isSelected ? (
                    <span className="liba-adm-tile-selected-pill">Selected</span>
                  ) : (
                    <span className="liba-adm-tile-hint-label">Tap for details</span>
                  )}
                </div>

                <p className="liba-adm-tile-title">{step.title}</p>
                <p className="liba-adm-tile-hint">{step.hint}</p>
              </button>
            );
          })}
        </div>

        <div className="liba-adm-details-panel">
          <div className="liba-adm-details-head">
            <span className="liba-adm-details-kicker">STEP {activeStep.number} OF 4</span>
            <h3 className="liba-adm-details-title">{activeStep.title}</h3>
          </div>
          <p className="liba-adm-details-body">{activeStep.details}</p>

          {activeStep.feeBoxes ? (
            <div className="liba-adm-fee-row-desktop">
              {activeStep.feeBoxes.map((fee) => (
                <div key={fee.label} className="liba-adm-fee-box-desktop">
                  <p className="liba-adm-fee-label-desktop">{fee.label}</p>
                  <p className="liba-adm-fee-amount-desktop">{fee.amount}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {/* Mobile layout (< 1024px): single-open accordion, step 2 open by default */}
      <div className="liba-adm-mobile-acc">
        {LIBA_STEPS.map((step) => {
          const isOpen = openMobileStep === step.number;
          const panelId = `${baseId}-mobile-step-${step.number}`;
          return (
            <div key={step.number} className={cn("liba-adm-acc-item", isOpen && "is-open")}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenMobileStep(isOpen ? null : step.number)}
                className="liba-adm-acc-trigger"
              >
                <span aria-hidden="true" className={cn("liba-adm-circle", isOpen && "is-active")}>
                  {step.number}
                </span>
                <div className="liba-adm-acc-text">
                  <p className="liba-adm-acc-title">{step.title}</p>
                  <p className="liba-adm-acc-hint">{step.hint}</p>
                </div>
                <ChevronDown
                  aria-hidden="true"
                  className={cn("liba-adm-chevron", isOpen && "is-open")}
                />
              </button>

              {isOpen ? (
                <div id={panelId} className="liba-adm-acc-body">
                  <p className="liba-adm-acc-details">{step.details}</p>
                  {step.feeBoxes ? (
                    <div className="liba-adm-fee-grid-mobile">
                      {step.feeBoxes.map((fee) => (
                        <div key={fee.label} className="liba-adm-fee-box-mobile">
                          <p className="liba-adm-fee-label-mobile">{fee.label}</p>
                          <p className="liba-adm-fee-amount-mobile">{fee.amount}</p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Documents required (collapsed by default on both desktop and mobile) */}
      <div className="liba-adm-docs-wrap">
        <button
          type="button"
          aria-expanded={docsOpen}
          aria-controls={docsListId}
          onClick={() => setDocsOpen((prev) => !prev)}
          className="liba-adm-docs-toggle"
        >
          <span className="liba-adm-docs-left">
            <span className="liba-adm-docs-title">Documents required</span>
            <span className="liba-adm-docs-badge">{LIBA_REQUIRED_DOCUMENTS.length}</span>
          </span>
          <ChevronDown
            aria-hidden="true"
            className={cn("liba-adm-chevron", docsOpen && "is-open")}
          />
        </button>

        {docsOpen ? (
          <ul id={docsListId} className="liba-adm-docs-list">
            {LIBA_REQUIRED_DOCUMENTS.map((doc) => (
              <li key={doc} className="liba-adm-doc-item">
                <CheckCircle2 aria-hidden="true" className="liba-adm-doc-icon" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
