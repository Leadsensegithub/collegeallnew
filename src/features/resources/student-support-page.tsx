import {
  ArrowRight,
  BookOpen,
  Building2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Headset,
  HelpCircle,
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

import { HOW_WE_HELP_STEPS, STUDENT_SUPPORT_FAQS, SUPPORT_CATEGORIES } from "./data/resources-data";

const SUPPORT_ICONS = [BookOpen, Building2, ClipboardCheck, FileText, FileCheck2, Headset] as const;

export function StudentSupportPage() {
  return (
    <div className="flex min-h-full flex-col bg-surface-page">
      <Header currentPath="/student-support/" />

      <main className="flex-1">
        <EditorialHero
          variant="navy"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Resources" },
            { label: "Student Support" },
          ]}
          eyebrow="Student Support Centre"
          headingLead="We're Here to Support"
          headingHighlight="Your Journey."
          description="From choosing a course to completing your admission, find the guidance you need at every step."
          image={{
            src: "/images/universities/liba-c.webp",
            alt: "Modern academic block on a partner university campus",
            objectPositionClass: "object-center",
          }}
          actions={
            <>
              <Button asChild variant="accent" size="lg" className="shadow-sm">
                <Link href="/contact-us/">
                  Contact Our Team <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <ApplyEnquiryDialog
                triggerLabel="Talk to a Counsellor"
                triggerVariant="outline"
                triggerSize="lg"
                triggerClassName="border-white/55 bg-white/10 text-ink-inverse hover:border-white hover:bg-white/20 hover:text-ink-inverse"
                title="Student Support Enquiry"
                description="Let us know where you need assistance and a counsellor will connect with you."
              />
            </>
          }
        />

        {/* Support Categories */}
        <section
          aria-labelledby="support-categories-heading"
          className="container-site py-12 sm:py-16"
        >
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="text-eyebrow tracking-[0.14em] text-primary uppercase">
                Support Services
              </p>
              <h2
                id="support-categories-heading"
                className="mt-2 text-2xl font-bold text-navy sm:text-3xl"
              >
                How Can We Help You Today?
              </h2>
              <p className="mt-2 text-sm text-ink-muted sm:text-base">
                Select an area below to explore helpful resources or reach our student counselling
                desk directly.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SUPPORT_CATEGORIES.map((category, index) => {
                const Icon = SUPPORT_ICONS[index] ?? Headset;
                return (
                  <article
                    key={category.title}
                    className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card-hover"
                  >
                    <div>
                      <span className="inline-flex size-11 items-center justify-center rounded-xl bg-surface-sky text-primary">
                        <Icon aria-hidden="true" className="size-5.5" />
                      </span>
                      <h3 className="mt-4 text-lg font-bold text-ink-strong">{category.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {category.description}
                      </p>
                    </div>
                    <Link
                      href={category.href}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                    >
                      {category.cta} <ArrowRight aria-hidden="true" className="size-3.5" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </MotionReveal>
        </section>

        {/* How We Help */}
        <section
          aria-labelledby="how-we-help-heading"
          className="border-y border-border/80 bg-surface py-12 sm:py-16"
        >
          <div className="container-site">
            <MotionReveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-eyebrow tracking-[0.14em] text-primary uppercase">
                  Simple Support Flow
                </p>
                <h2
                  id="how-we-help-heading"
                  className="mt-2 text-2xl font-bold text-navy sm:text-3xl"
                >
                  How We Help
                </h2>
              </div>

              <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {HOW_WE_HELP_STEPS.map((item) => (
                  <li
                    key={item.step}
                    className="rounded-2xl border border-border bg-surface-sky/45 p-6 shadow-2xs"
                  >
                    <span className="inline-flex rounded-full bg-primary px-3 py-1 text-xs font-extrabold text-primary-foreground">
                      {item.step}
                    </span>
                    <h3 className="mt-4 text-base font-bold text-ink-strong">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
                  </li>
                ))}
              </ol>
            </MotionReveal>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section aria-labelledby="support-faq-heading" className="container-site py-12 sm:py-16">
          <MotionReveal className="mx-auto max-w-3xl">
            <div className="text-center">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-surface-sky text-primary">
                <HelpCircle aria-hidden="true" className="size-5.5" />
              </span>
              <h2
                id="support-faq-heading"
                className="mt-3 text-2xl font-bold text-navy sm:text-3xl"
              >
                Frequently Asked Questions
              </h2>
            </div>

            <EditorialFaqAccordion items={STUDENT_SUPPORT_FAQS} className="mt-7" />
          </MotionReveal>
        </section>

        <CounsellingCtaBand
          heading="Your Questions Deserve the Right Guidance."
          description="Send us your enquiry or talk to a counsellor to resolve questions about courses, universities, or applications."
          actions={
            <Button asChild variant="accent" size="lg" className="shadow-sm">
              <Link href="/contact-us/">
                Contact Our Team <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          }
        />
      </main>

      <Footer />
    </div>
  );
}
