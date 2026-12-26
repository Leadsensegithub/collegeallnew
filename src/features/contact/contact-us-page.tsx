import {
  ArrowRight,
  BookOpen,
  Building2,
  ClipboardCheck,
  Compass,
  Headset,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";

import { SOCIAL_NETWORKS } from "@/components/brand/social-icons";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import {
  CounsellingCtaBand,
  EditorialFaqAccordion,
  EditorialHero,
  MotionReveal,
  type EditorialFaqItem,
} from "@/components/marketing/editorial";
import { Button } from "@/components/ui/button";
import { SOCIAL_LINKS } from "@/config/navigation";
import { ApplyEnquiryDialog } from "@/features/home/components/apply-enquiry-dialog";
import { cn } from "@/utils/cn";

import { ContactEnquiryForm } from "./contact-enquiry-form";

const CONTACT_FAQS: readonly EditorialFaqItem[] = [
  {
    id: "ct-details",
    question: "What details should I include in my enquiry message?",
    answer:
      "Share your highest completed qualification, whether you are looking for UG, PG, or Online study, and any preferred universities or specialisations so guidance can be directly relevant.",
  },
  {
    id: "ct-decided",
    question: "What if I have not finalised my course or university yet?",
    answer:
      "Select 'Undecided / Need Counselling' in the course field or 'Open to Suggestions' for university preference. Our team helps narrow options based on your goals.",
  },
  {
    id: "ct-fee-details",
    question: "Can I ask about fee schedules and admission documents?",
    answer:
      "Yes. You can check verified fee schedules directly on university and course pages or request clarification on registration fees and document checklists through this form.",
  },
];

export function ContactUsPage() {
  return (
    <div className="flex min-h-full flex-col bg-surface-page">
      <Header currentPath="/contact-us/" />

      <main className="flex-1">
        <EditorialHero
          variant="light"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
          eyebrow="Connect With CollegeAll"
          headingLead="Let's Plan Your Future"
          headingHighlight="Together."
          description="Have questions about universities, courses or admissions? Our team is ready to help you take the next step."
          image={{
            src: "/images/universities/bharathidasan.webp",
            alt: "Recognised university entrance and lush green campus",
            objectPositionClass: "object-center",
          }}
        />

        {/* Two-column Contact Intro + Enquiry Form */}
        <section
          aria-labelledby="contact-section-heading"
          className="container-site py-12 sm:py-16"
        >
          <MotionReveal className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Left Info Column */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="text-eyebrow tracking-[0.14em] text-primary uppercase">
                  Student Enquiry & Support
                </p>
                <h2
                  id="contact-section-heading"
                  className="mt-2 text-2xl font-bold text-navy sm:text-3xl"
                >
                  Reach Out to Our Counselling Team
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  Whether you are comparing online degrees for working professionals or selecting an
                  on-campus undergraduate programme, share your questions and we will help bring
                  clarity to your decision.
                </p>
              </div>

              <div className="space-y-4">
                <article className="rounded-2xl border border-border bg-surface p-5 shadow-xs">
                  <div className="flex items-start gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface-sky text-primary">
                      <MessageSquare aria-hidden="true" className="size-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-ink-strong">
                        General Enquiry Information
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                        Use the enquiry form for course comparisons, eligibility clarifications,
                        university fee questions, or document checklist help.
                      </p>
                    </div>
                  </div>
                </article>

                <article className="rounded-2xl border border-border bg-surface p-5 shadow-xs">
                  <div className="flex items-start gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface-sky text-primary">
                      <Headset aria-hidden="true" className="size-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-ink-strong">Counselling Support</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                        Prefer a guided quick request? Use the Talk to a Counsellor dialog anytime
                        from any CollegeAll page to share your preferred programme.
                      </p>
                    </div>
                  </div>
                </article>

                <article className="rounded-2xl border border-brand-200 bg-surface-sky/55 p-5 shadow-2xs">
                  <h3 className="text-sm font-bold tracking-wide text-navy uppercase">
                    Official Social Channels
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    Follow CollegeAll across our verified official channels for announcements and
                    student resources:
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2.5">
                    {SOCIAL_LINKS.map(({ network, href }) => {
                      const { label, Glyph, className: tone } = SOCIAL_NETWORKS[network];
                      return (
                        <li key={network}>
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`CollegeAll on ${label} (opens in a new tab)`}
                            className={cn(
                              "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold text-ink-inverse shadow-xs transition-transform hover:scale-105",
                              tone,
                            )}
                          >
                            <Glyph className="size-3.5" />
                            <span>{label}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              </div>
            </div>

            {/* Right Interactive Form Column */}
            <div className="lg:col-span-7">
              <ContactEnquiryForm />
            </div>
          </MotionReveal>
        </section>

        {/* Contact FAQs */}
        <section
          aria-labelledby="contact-faq-heading"
          className="border-y border-border/80 bg-surface py-12 sm:py-16"
        >
          <div className="container-site">
            <MotionReveal className="mx-auto max-w-3xl">
              <div className="text-center">
                <p className="text-eyebrow tracking-[0.14em] text-primary uppercase">
                  Common Questions
                </p>
                <h2
                  id="contact-faq-heading"
                  className="mt-2 text-2xl font-bold text-navy sm:text-3xl"
                >
                  Enquiry & Counselling FAQs
                </h2>
              </div>

              <EditorialFaqAccordion items={CONTACT_FAQS} className="mt-7" />
            </MotionReveal>
          </div>
        </section>

        {/* Closing Resource Directory Links */}
        <section aria-labelledby="closing-links-heading" className="container-site pt-12 pb-4">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2 id="closing-links-heading" className="text-xl font-bold text-navy sm:text-2xl">
                  Helpful Guides While You Explore
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Jump directly to our curated university directories and student resources.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  label: "Explore Universities",
                  desc: "Browse recognised institutions",
                  href: "/universities/",
                  icon: Building2,
                },
                {
                  label: "Explore All Courses",
                  desc: "Compare UG, PG & online tracks",
                  href: "/courses/",
                  icon: BookOpen,
                },
                {
                  label: "Admission Guide",
                  desc: "6-step process & documents",
                  href: "/admission-guide/",
                  icon: ClipboardCheck,
                },
                {
                  label: "Career Guidance",
                  desc: "Match interests to degrees",
                  href: "/career-guidance/",
                  icon: Compass,
                },
              ].map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4 shadow-xs transition-all hover:border-brand-300 hover:bg-surface-sky/40 hover:shadow-card"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface-sky text-primary">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <span>
                        <span className="block text-sm font-bold text-ink-strong group-hover:text-primary">
                          {link.label}
                        </span>
                        <span className="block text-xs text-ink-muted">{link.desc}</span>
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-ink-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                    />
                  </Link>
                );
              })}
            </div>
          </MotionReveal>
        </section>

        <CounsellingCtaBand
          heading="Ready to Discuss Your Study Options?"
          description="Open our quick counselling request modal or explore recommended university matches right now."
          actions={
            <>
              <ApplyEnquiryDialog
                triggerLabel="Talk to a Counsellor"
                triggerVariant="accent"
                triggerSize="lg"
                title="Talk to a Counsellor"
                description="Share your academic preferences and our team will guide you through university options."
              />
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/55 bg-white/10 text-ink-inverse hover:border-white hover:bg-white/20 hover:text-ink-inverse"
              >
                <Link href="/universities/">
                  Explore Universities <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </>
          }
        />
      </main>

      <Footer />
    </div>
  );
}
