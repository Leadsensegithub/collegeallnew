"use client";

import { ChevronDown, Minus, Plus } from "lucide-react";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import { ScholarshipEligibilityCta } from "@/features/scholarships/components/scholarship-eligibility-cta";
import type { ScholarshipProgrammeContext } from "@/features/scholarships/schemas";

import type { CourseCareerOutcomesSection, CurriculumTermRecord, FaqRecord } from "../types";

function SubjectRowsGrid({
  courses,
  termId,
}: {
  readonly courses: readonly CurriculumTermRecord["courses"][number][];
  readonly termId: string;
}) {
  return (
    <ol className="cb-curr-rows-grid">
      {courses.map((course, index) => (
        <li key={`${termId}-${course.title}-${index}`} className="cb-curr-row-item">
          <span aria-hidden="true" className="cb-curr-row-num">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="cb-curr-row-copy">
            <span className="cb-curr-row-title">
              {course.code ? `${course.code}: ` : ""}
              {course.title}
            </span>
            {course.credits !== undefined ? (
              <span className="cb-curr-row-meta">{course.credits} Credits</span>
            ) : null}
            {course.description ? (
              <p className="cb-curr-row-desc">{course.description}</p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function CurriculumAccordion({
  curriculum,
  fallbackNote,
}: {
  curriculum: readonly CurriculumTermRecord[];
  fallbackNote?: string | undefined;
}) {
  const [openTermId, setOpenTermId] = useState<string | null>(curriculum[0]?.id ?? null);

  if (curriculum.length === 0) {
    return fallbackNote ? <p className="cb-curr-note">{fallbackNote}</p> : null;
  }

  const singleTerm = curriculum.length === 1 ? curriculum[0] : undefined;
  if (singleTerm) {
    return (
      <div className="cb-curr-wrap">
        <SubjectRowsGrid courses={singleTerm.courses} termId={singleTerm.id} />
        {fallbackNote ? <p className="cb-curr-note">{fallbackNote}</p> : null}
      </div>
    );
  }

  return (
    <div className="cb-curr-wrap cb-curr-terms">
      {curriculum.map((term) => {
        const isOpen = openTermId === term.id;
        return (
          <div key={term.id} className="cb-curr-term-item">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenTermId(isOpen ? null : term.id)}
              className="cb-curr-term-btn"
            >
              <div className="cb-curr-term-labels">
                <span className="cb-curr-term-title">{term.termLabel}</span>
                {term.subtitle ? <span className="cb-curr-term-sub">{term.subtitle}</span> : null}
              </div>
              <ChevronDown
                aria-hidden="true"
                strokeWidth={2}
                className={isOpen ? "cb-curr-chevron is-open" : "cb-curr-chevron"}
              />
            </button>

            {isOpen ? (
              <div className="cb-curr-term-panel">
                <SubjectRowsGrid courses={term.courses} termId={term.id} />
              </div>
            ) : null}
          </div>
        );
      })}
      {fallbackNote ? <p className="cb-curr-note">{fallbackNote}</p> : null}
    </div>
  );
}

export interface CourseFeesAccordionProps {
  readonly headingId: string;
  readonly panelId: string;
  readonly title?: string | undefined;
  readonly totalTuitionDisplay: string;
  readonly strikeTuition?: boolean | undefined;
  readonly scholarshipProgramme: ScholarshipProgrammeContext;
}

interface CourseFeesAccordionContextValue {
  readonly isOpen: boolean;
  readonly toggleOpen: () => void;
}

const CourseFeesAccordionContext = createContext<CourseFeesAccordionContextValue | null>(null);

export function CourseFeesAccordionProvider({ children }: { readonly children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleOpen = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);
  const value = useMemo(() => ({ isOpen, toggleOpen }), [isOpen, toggleOpen]);

  return (
    <CourseFeesAccordionContext.Provider value={value}>
      {children}
    </CourseFeesAccordionContext.Provider>
  );
}

export function CourseFeesCollapsedOnly({ children }: { readonly children: ReactNode }) {
  const context = useContext(CourseFeesAccordionContext);
  if (context?.isOpen) return null;
  return <>{children}</>;
}

function CourseFeesAccordionView({
  headingId,
  panelId,
  title = "Fees & Tuition",
  totalTuitionDisplay,
  strikeTuition = true,
  scholarshipProgramme,
  isOpen,
  onToggle,
}: CourseFeesAccordionProps & {
  readonly isOpen: boolean;
  readonly onToggle: () => void;
}) {
  if (!totalTuitionDisplay.trim()) return null;

  return (
    <div className="cb-fee-accordion">
      <h2 id={headingId} className="cb-fee-heading">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="cb-fee-trigger"
        >
          <span className="cb-fee-trigger-title-group">
            <span aria-hidden="true" className="cb-card-bar" />
            <span className="cb-card-title">{title}</span>
          </span>
          <span aria-hidden="true" className="cb-fee-chevron-wrap">
            <ChevronDown
              size={20}
              strokeWidth={2.2}
              className={isOpen ? "cb-fee-chevron is-open" : "cb-fee-chevron"}
            />
          </span>
        </button>
      </h2>

      <div
        id={panelId}
        role="region"
        aria-labelledby={headingId}
        aria-hidden={!isOpen}
        className={isOpen ? "cb-fee-panel is-open" : "cb-fee-panel"}
      >
        <div className="cb-fee-panel-inner">
          <div className="cb-fee-doc-list">
            <div className="cb-fee-doc-item">
              <span className="cb-fee-doc-name">Total Tuition Fee</span>
              <span
                className={
                  strikeTuition
                    ? "cb-fee-doc-price is-strikethrough"
                    : "cb-fee-doc-price"
                }
              >
                {totalTuitionDisplay}
              </span>
            </div>

            <ScholarshipEligibilityCta programme={scholarshipProgramme} variant="banner" />
          </div>
        </div>
      </div>
    </div>
  );
}

function CourseFeesAccordionStandalone(props: CourseFeesAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <CourseFeesAccordionView
      {...props}
      isOpen={isOpen}
      onToggle={() => setIsOpen((prev) => !prev)}
    />
  );
}

export function CourseFeesAccordion(props: CourseFeesAccordionProps) {
  const context = useContext(CourseFeesAccordionContext);
  if (context) {
    return (
      <CourseFeesAccordionView
        {...props}
        isOpen={context.isOpen}
        onToggle={context.toggleOpen}
      />
    );
  }
  return <CourseFeesAccordionStandalone {...props} />;
}

export function CourseIntroDescription({
  panelId,
  description,
}: {
  readonly panelId: string;
  readonly description: string;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="cb-intro-desc-wrap">
      <div
        id={panelId}
        className={isExpanded ? "cb-intro-desc-collapse is-expanded" : "cb-intro-desc-collapse"}
      >
        <p className="cb-intro-desc">{description}</p>
      </div>
      <div className="cb-intro-readmore-row">
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={() => setIsExpanded((prev) => !prev)}
          className="cb-outcomes-toggle"
        >
          <span>{isExpanded ? "Read Less" : "Read More"}</span>
          <ChevronDown
            aria-hidden="true"
            size={16}
            strokeWidth={2.2}
            className={isExpanded ? "cb-outcomes-toggle-icon is-open" : "cb-outcomes-toggle-icon"}
          />
        </button>
      </div>
    </div>
  );
}

export function CourseCareerOutcomesCard({
  headingId,
  panelId,
  outcomes,
}: {
  readonly headingId: string;
  readonly panelId: string;
  readonly outcomes: CourseCareerOutcomesSection;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="cb-outcomes-card">
      <h2 id={headingId} className="cb-outcomes-title">
        <span className="cb-outcomes-highlight">{outcomes.headingHighlight}</span>{" "}
        {outcomes.headingSuffix.trimStart()}
      </h2>

      <div
        id={panelId}
        className={isExpanded ? "cb-outcomes-collapse is-expanded" : "cb-outcomes-collapse"}
      >
        <p className="cb-outcomes-desc">{outcomes.description}</p>

        <div className="cb-outcomes-careers">
          <h3 className="cb-outcomes-subheading">{outcomes.subheading}</h3>
          <ul className="cb-outcomes-list">
            {outcomes.items.map((item) => (
              <li key={item.role} className="cb-outcomes-item">
                <span className="cb-outcomes-role">{item.role}:</span>{" "}
                <span className="cb-outcomes-salary">{item.salary}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="cb-outcomes-footer">
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={() => setIsExpanded((prev) => !prev)}
          className="cb-outcomes-toggle"
        >
          <span>{isExpanded ? "Read Less" : "Read More"}</span>
          <ChevronDown
            aria-hidden="true"
            size={16}
            strokeWidth={2.2}
            className={isExpanded ? "cb-outcomes-toggle-icon is-open" : "cb-outcomes-toggle-icon"}
          />
        </button>
      </div>
    </div>
  );
}

export function FaqAccordion({ faqs }: { faqs: readonly FaqRecord[] }) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  if (faqs.length === 0) return null;

  return (
    <div className="cb-faq-list">
      {faqs.map((faq) => {
        const isOpen = openFaqId === faq.id;
        return (
          <div key={faq.id} className="cb-faq-row">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
              className="cb-faq-trigger"
            >
              <span className="cb-faq-question">{faq.question}</span>
              <span aria-hidden="true" className={isOpen ? "cb-faq-toggle is-open" : "cb-faq-toggle"}>
                {isOpen ? (
                  <Minus size={14} strokeWidth={2.4} />
                ) : (
                  <Plus size={14} strokeWidth={2.4} />
                )}
              </span>
            </button>
            {isOpen ? <p className="cb-faq-answer">{faq.answer}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
