import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  GraduationCap,
  Laptop,
  Lightbulb,
} from "lucide-react";
import Link from "next/link";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import {
  CounsellingCtaBand,
  EditorialFaqAccordion,
  EditorialHero,
  MotionReveal,
} from "@/components/marketing/editorial";
import { Button } from "@/components/ui/button";
import { ApplyEnquiryDialog } from "@/features/home/components/apply-enquiry-dialog";

import {
  ADMISSION_GUIDE_FAQS,
  ADMISSION_PROCESS_STEPS,
  ADMISSION_TIPS,
  ELIGIBILITY_GROUPS,
  REQUIRED_DOCUMENT_ITEMS,
} from "./data/resources-data";

export function AdmissionGuidePage() {
  return (
    <div className="flex min-h-full flex-col bg-surface-page">
      <Header currentPath="/admission-guide/" />

      <main className="flex-1">
        <EditorialHero
          variant="navy"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Resources" },
            { label: "Admission Guide" },
          ]}
          eyebrow="Student Admission Guide"
          headingLead="Your Admission Journey"
          headingHighlight="Starts Here"
          description="Understand the admission process, prepare your documents and take your next step towards the right university."
          image={{
            src: "/images/universities/amrita/campus.webp",
            alt: "Recognised university campus building against clear blue sky",
            objectPositionClass: "object-center",
          }}
          actions={
            <>
              <ApplyEnquiryDialog
                triggerLabel="Get Free Guidance"
                triggerVariant="accent"
                triggerSize="lg"
                title="Get Free Admission Guidance"
                description="Share your academic details to get step-by-step admission guidance."
              />
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/55 bg-white/10 text-ink-inverse hover:border-white hover:bg-white/20 hover:text-ink-inverse"
              >
                <Link href="/courses/">
                  Explore Courses <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </>
          }
        />

        {/* 6-Step Connected Admission Process */}
        <section
          aria-labelledby="admission-process-heading"
          className="container-site py-12 sm:py-16"
        >
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="text-eyebrow tracking-[0.14em] text-primary uppercase">
                Step-by-Step Timeline
              </p>
              <h2
                id="admission-process-heading"
                className="mt-2 text-2xl font-bold text-navy sm:text-3xl"
              >
                Admission Process
              </h2>
              <p className="mt-2 text-sm text-ink-muted sm:text-base">
                Follow these six connected stages from initial enquiry to confirmed enrolment.
              </p>
            </div>

            {/* Connected vertical/grid timeline */}
            <ol className="relative mt-9 grid gap-5 lg:grid-cols-3 lg:gap-6">
              {ADMISSION_PROCESS_STEPS.map((step, index) => (
                <li
                  key={step.number}
                  className="group relative flex gap-4 rounded-2xl border border-border bg-surface p-6 shadow-card transition-all duration-200 hover:border-brand-300 hover:shadow-card-hover lg:flex-col lg:gap-3"
                >
                  {/* Vertical mobile connector */}
                  {index < ADMISSION_PROCESS_STEPS.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute top-14 -bottom-5 left-10.5 w-0.5 bg-brand-200 lg:hidden"
                    />
                  ) : null}

                  <div className="flex shrink-0 items-center gap-3">
                    <span className="relative z-10 inline-flex size-10 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-primary-foreground shadow-button">
                      {step.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden h-0.5 flex-1 rounded-full bg-brand-100 lg:block"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-ink-strong sm:text-lg">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </MotionReveal>
        </section>

        {/* Eligibility Requirements */}
        <section
          aria-labelledby="eligibility-heading"
          className="border-y border-border/80 bg-surface py-12 sm:py-16"
        >
          <div className="container-site">
            <MotionReveal>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-2xl">
                  <p className="text-eyebrow tracking-[0.14em] text-primary uppercase">
                    Academic Criteria
                  </p>
                  <h2
                    id="eligibility-heading"
                    className="mt-2 text-2xl font-bold text-navy sm:text-3xl"
                  >
                    Eligibility Requirements
                  </h2>
                </div>
                <p className="inline-flex items-center gap-2 rounded-xl border border-brand-200 bg-surface-sky px-3.5 py-2 text-xs font-semibold text-navy">
                  Exact eligibility varies by university and programme.
                </p>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {ELIGIBILITY_GROUPS.map((group) => {
                  const Icon =
                    group.badge === "UG" ? BookOpen : group.badge === "PG" ? GraduationCap : Laptop;
                  return (
                    <article
                      key={group.badge}
                      className="flex flex-col rounded-2xl border border-border bg-surface-page/75 p-6 shadow-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-surface-sky text-primary">
                          <Icon aria-hidden="true" className="size-5" />
                        </span>
                        <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-navy">
                          {group.badge}
                        </span>
                      </div>
                      <h3 className="mt-4 text-lg font-bold text-ink-strong">{group.title}</h3>
                      <p className="mt-1.5 text-sm text-ink-muted">{group.summary}</p>
                      <ul className="mt-4 space-y-2.5 border-t border-border/80 pt-4 text-sm text-ink-muted">
                        {group.points.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <CheckCircle2
                              aria-hidden="true"
                              className="mt-0.5 size-4 shrink-0 text-primary"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* Required Documents Checklist */}
        <section
          id="required-documents"
          aria-labelledby="documents-heading"
          className="container-site scroll-mt-24 py-12 sm:py-16"
        >
          <MotionReveal className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-eyebrow tracking-[0.14em] text-primary uppercase">
                Document Preparation
              </p>
              <h2 id="documents-heading" className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
                Required Documents
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Keeping standard academic records and identity proofs ready makes application review
                and enrolment smooth. Specific document checklists may vary by institution.
              </p>
              <div className="mt-5 rounded-2xl border border-brand-200 bg-surface-sky/70 p-4 text-xs leading-relaxed font-medium text-navy sm:text-sm">
                <strong className="font-bold">Important Note:</strong> Requirements may vary by
                institution, degree level, or study mode. Our counsellors share the exact checklist
                for your chosen university.
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul className="space-y-3 rounded-3xl border border-border bg-surface p-5 shadow-card sm:p-7">
                {REQUIRED_DOCUMENT_ITEMS.map((doc) => (
                  <li
                    key={doc.title}
                    className="flex items-start gap-3.5 rounded-xl border border-border/70 bg-surface-page/70 p-4"
                  >
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <FileCheck2 aria-hidden="true" className="size-4.5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-ink-strong sm:text-base">
                        {doc.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                        {doc.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>
        </section>

        {/* Admission Tips */}
        <section
          aria-labelledby="tips-heading"
          className="border-y border-border/80 bg-surface py-12 sm:py-16"
        >
          <div className="container-site">
            <MotionReveal>
              <div className="max-w-2xl">
                <p className="text-eyebrow tracking-[0.14em] text-primary uppercase">
                  Practical Advice
                </p>
                <h2 id="tips-heading" className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
                  Admission Tips
                </h2>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {ADMISSION_TIPS.map((tip) => (
                  <article
                    key={tip.title}
                    className="rounded-2xl border border-border bg-surface-page/70 p-5 shadow-xs transition-colors hover:border-brand-300 hover:bg-surface-sky/35"
                  >
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent-soft text-navy">
                      <Lightbulb aria-hidden="true" className="size-5" />
                    </span>
                    <h3 className="mt-3.5 text-base font-bold text-ink-strong">{tip.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{tip.description}</p>
                  </article>
                ))}
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="admission-faq-heading" className="container-site py-12 sm:py-16">
          <MotionReveal className="mx-auto max-w-3xl">
            <div className="text-center">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-surface-sky text-primary">
                <ClipboardCheck aria-hidden="true" className="size-5.5" />
              </span>
              <h2
                id="admission-faq-heading"
                className="mt-3 text-2xl font-bold text-navy sm:text-3xl"
              >
                Frequently Asked Questions
              </h2>
            </div>

            <EditorialFaqAccordion items={ADMISSION_GUIDE_FAQS} className="mt-7" />
          </MotionReveal>
        </section>

        <CounsellingCtaBand
          heading="Need Help With Your Admission?"
          description="Speak with our team for guidance on eligibility, timelines, and university document preparation."
          actions={
            <ApplyEnquiryDialog
              triggerLabel="Get Free Guidance"
              triggerVariant="accent"
              triggerSize="lg"
              title="Get Free Admission Guidance"
              description="Share your preferred course and academic stage for personalised guidance."
            />
          }
        />
      </main>

      <Footer />
    </div>
  );
}
