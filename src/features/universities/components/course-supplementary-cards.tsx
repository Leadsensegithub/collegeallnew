import type { ResolvedCourseBundle } from "../types";
import { FaqAccordion } from "./course-detail-accordions";
import { CourseSectionCard } from "./course-section-card";

interface CourseSupplementaryCardsProps {
  bundle: ResolvedCourseBundle;
  idPrefix?: string;
  section?: "all" | "admission" | "faqs" | undefined;
  /** Kept for compatibility; rows are no longer numbered. */
  admissionNumber?: string | undefined;
  /** Kept for compatibility; rows are no longer numbered. */
  faqsNumber?: string | undefined;
}

export function CourseSupplementaryCards({
  bundle,
  idPrefix = "",
  section = "all",
}: CourseSupplementaryCardsProps) {
  const { admissions, faqs } = bundle;
  const hasAdmissions = Boolean(admissions && (admissions.steps.length > 0 || admissions.overview));
  const showAdmissions = section === "all" || section === "admission";
  const showFaqs = section === "all" || section === "faqs";

  return (
    <>
      {showAdmissions && hasAdmissions && admissions ? (
        <CourseSectionCard
          id={`${idPrefix}admission`}
          headingId={`${idPrefix}admission-heading`}
          title="Admission Process"
        >
          {admissions.steps.length > 0 ? (
            <ol className="cb-adm-steps">
              {admissions.steps.map((step) => (
                <li key={step.stepNumber} className="cb-adm-step">
                  <div className="cb-adm-circle-wrap">
                    <span aria-hidden="true" className="cb-adm-circle">
                      {step.stepNumber}
                    </span>
                  </div>
                  <div className="cb-adm-copy">
                    <h3 className="cb-adm-step-title">{step.title}</h3>
                  </div>
                </li>
              ))}
            </ol>
          ) : null}
        </CourseSectionCard>
      ) : null}

      {showFaqs && faqs.length > 0 ? (
        <CourseSectionCard
          id={`${idPrefix}faqs`}
          headingId={`${idPrefix}faqs-heading`}
          title="Frequently asked questions"
        >
          <FaqAccordion faqs={faqs} />
        </CourseSectionCard>
      ) : null}
    </>
  );
}
