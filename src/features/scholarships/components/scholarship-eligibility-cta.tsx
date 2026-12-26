"use client";

import { ArrowRight, Award, GraduationCap } from "lucide-react";
import { type MouseEvent, useRef, useState } from "react";

import type { ScholarshipProgrammeContext } from "@/features/scholarships/schemas";
import { cn } from "@/utils/cn";

import { ScholarshipEligibilityModal } from "./scholarship-eligibility-modal";

export interface ScholarshipEligibilityCtaProps {
  programme: ScholarshipProgrammeContext;
  variant?: "card" | "link" | "gold" | "compact" | "banner" | undefined;
  linkLabel?: string | undefined;
  className?: string;
}

export function ScholarshipEligibilityCta({
  programme,
  variant = "card",
  linkLabel = "Check scholarship eligibility",
  className,
}: ScholarshipEligibilityCtaProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const triggerRef = useRef<HTMLAnchorElement>(null);

  const query = new URLSearchParams();
  query.set("university", programme.universitySlug);
  query.set("program", programme.programmeSlug);
  const href = `/scholarships/apply/?${query.toString()}`;

  const handleTriggerClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }

    event.preventDefault();
    setModalOpen(true);
  };

  return (
    <>
      {variant === "link" ? (
        <a
          ref={triggerRef}
          href={href}
          onClick={handleTriggerClick}
          className={cn("cb-inline-action-link", className)}
          data-testid="scholarship-eligibility-cta"
        >
          <span>{linkLabel}</span>
          <ArrowRight aria-hidden="true" size={15} strokeWidth={2.2} />
        </a>
      ) : variant === "compact" ? (
        <a
          ref={triggerRef}
          href={href}
          onClick={handleTriggerClick}
          className={cn("cb-sch-compact-card", className)}
          data-testid="scholarship-eligibility-cta"
        >
          <span className="cb-sch-compact-circle" aria-hidden="true">
            <GraduationCap size={21} strokeWidth={2} />
          </span>
          <span className="cb-sch-compact-copy">
            <span className="cb-sch-compact-title">Looking for a scholarship?</span>
            <span className="cb-sch-compact-sub">Check your eligibility in 1 minute.</span>
          </span>
          <span className="cb-sch-compact-arrow-circle" aria-hidden="true">
            <ArrowRight size={15} strokeWidth={2.4} />
          </span>
        </a>
      ) : variant === "gold" ? (
        <div
          className={cn("cb-sch-gold-card", className)}
          data-testid="scholarship-eligibility-cta"
        >
          <div className="cb-sch-gold-top">
            <span className="cb-sch-gold-circle" aria-hidden="true">
              <GraduationCap size={24} strokeWidth={2} />
            </span>
            <div className="cb-sch-gold-copy">
              <p className="cb-sch-gold-title">Looking for a scholarship?</p>
              <p className="cb-sch-gold-sub">Check your eligibility in 1 minute</p>
            </div>
          </div>

          <a ref={triggerRef} href={href} onClick={handleTriggerClick} className="cb-sch-gold-btn">
            <span>Check eligibility</span>
            <ArrowRight
              aria-hidden="true"
              size={16}
              strokeWidth={2.4}
              className="cb-sch-gold-arrow"
            />
          </a>
        </div>
      ) : variant === "banner" ? (
        <div
          className={cn("cb-fee-sch-banner", className)}
          data-testid="scholarship-eligibility-cta"
        >
          <div className="cb-fee-sch-left">
            <span className="cb-fee-sch-icon-tile" aria-hidden="true">
              <GraduationCap size={18} strokeWidth={2} />
            </span>
            <div className="cb-fee-sch-copy">
              <span className="cb-fee-sch-title">Scholarship Available</span>
              <span className="cb-fee-sch-sub">
                Check your eligibility for available scholarships in just <strong>1 minute</strong>.
              </span>
            </div>
          </div>

          <a
            ref={triggerRef}
            href={href}
            onClick={handleTriggerClick}
            className="cb-fee-sch-cta-btn"
          >
            <Award aria-hidden="true" size={16} strokeWidth={2.2} />
            <span>Check Scholarship Eligibility</span>
            <ArrowRight aria-hidden="true" size={15} strokeWidth={2.2} />
          </a>
        </div>
      ) : (
        <div
          className={cn("cb-sch-slim-card", className)}
          data-testid="scholarship-eligibility-cta"
        >
          <div className="cb-sch-slim-left">
            <span className="cb-sch-slim-icon" aria-hidden="true">
              <GraduationCap strokeWidth={2} />
            </span>
            <div className="cb-sch-slim-copy">
              <p className="cb-sch-slim-title">Looking for a scholarship?</p>
              <p className="cb-sch-slim-sub">Check your eligibility in 1 minute</p>
            </div>
          </div>

          <a ref={triggerRef} href={href} onClick={handleTriggerClick} className="cb-sch-check-btn">
            Check
            <ArrowRight aria-hidden="true" size={13} strokeWidth={2.4} />
          </a>
        </div>
      )}

      <ScholarshipEligibilityModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        programme={programme}
        onReturnFocus={() => triggerRef.current?.focus()}
      />
    </>
  );
}
