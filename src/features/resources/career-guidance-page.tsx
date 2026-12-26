import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Calculator,
  CheckCircle2,
  Compass,
  Cpu,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  Laptop,
  Palette,
} from "lucide-react";
import Link from "next/link";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { CounsellingCtaBand, EditorialHero, MotionReveal } from "@/components/marketing/editorial";
import { Button } from "@/components/ui/button";
import { ApplyEnquiryDialog } from "@/features/home/components/apply-enquiry-dialog";

import { CAREER_AREAS, CAREER_GUIDANCE_PROCESS, DIRECTION_STEPS } from "./data/resources-data";

const AREA_ICONS = {
  management: BriefcaseBusiness,
  computing: Laptop,
  engineering: Cpu,
  science: FlaskConical,
  commerce: Calculator,
  arts: Palette,
  healthcare: HeartPulse,
  education: GraduationCap,
} as const;

export function CareerGuidancePage() {
  return (
    <div className="flex min-h-full flex-col bg-surface-page">
      <Header currentPath="/career-guidance/" />

      <main className="flex-1">
        <EditorialHero
          variant="light"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Resources" },
            { label: "Career Guidance" },
          ]}
          eyebrow="Career Exploration & Pathways"
          headingLead="Discover Your Path."
          headingHighlight="Build Your Future."
          description="Explore career possibilities, understand your interests and find educational pathways that match your ambitions."
          image={{
            src: "/images/universities/campus.webp",
            alt: "Three college students carrying books and smiling outdoors on campus",
            objectPositionClass: "object-[center_20%]",
          }}
          actions={
            <>
              <Button asChild variant="primary" size="lg" className="shadow-button">
                <Link href="/courses/">
                  Explore Courses <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <ApplyEnquiryDialog
                triggerLabel="Talk to an Expert"
                triggerVariant="accent"
                triggerSize="lg"
                title="Career Counselling Support"
                description="Discuss your academic interests and let our team help you compare suitable course paths."
              />
            </>
          }
        />

        {/* Explore Career Areas */}
        <section aria-labelledby="career-areas-heading" className="container-site py-12 sm:py-16">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-eyebrow tracking-[0.14em] text-primary uppercase">
                  Disciplines & Pathways
                </p>
                <h2
                  id="career-areas-heading"
                  className="mt-2 text-2xl font-bold text-navy sm:text-3xl"
                >
                  Explore Career Areas
                </h2>
                <p className="mt-2 text-sm text-ink-muted sm:text-base">
                  Browse eight core educational fields to understand how degree choices connect to
                  long-term career tracks.
                </p>
              </div>
              <Button asChild variant="outline" size="sm" className="w-fit">
                <Link href="/courses/">
                  View All Courses <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CAREER_AREAS.map((area) => {
                const Icon = AREA_ICONS[area.id];
                return (
                  <article
                    key={area.id}
                    className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card-hover"
                  >
                    <div>
                      <span className="inline-flex size-11 items-center justify-center rounded-xl bg-surface-sky text-primary">
                        <Icon aria-hidden="true" className="size-5.5" />
                      </span>
                      <h3 className="mt-4 text-base font-bold text-ink-strong sm:text-lg">
                        {area.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {area.description}
                      </p>
                    </div>
                    <Link
                      href={area.href}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                    >
                      Explore Courses <ArrowRight aria-hidden="true" className="size-3.5" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </MotionReveal>
        </section>

        {/* Find Your Direction */}
        <section
          aria-labelledby="find-direction-heading"
          className="border-y border-border/80 bg-surface py-12 sm:py-16"
        >
          <div className="container-site">
            <MotionReveal className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent-soft text-navy">
                  <Compass aria-hidden="true" className="size-5.5" />
                </span>
                <h2
                  id="find-direction-heading"
                  className="mt-4 text-2xl font-bold text-navy sm:text-3xl"
                >
                  Find Your Direction
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  Making a thoughtful education choice starts with self-reflection before rushing
                  into applications. Use these five checkpoints to evaluate your next degree
                  confidently.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild variant="primary" size="md">
                    <Link href="/universities/">
                      Compare Universities <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>

              <ul className="space-y-3 lg:col-span-7">
                {DIRECTION_STEPS.map((item, idx) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-border bg-surface-page/75 p-4 shadow-2xs"
                  >
                    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className="flex items-center gap-2 text-sm font-bold text-ink-strong sm:text-base">
                        <span className="capitalize">{item.title}</span>
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </MotionReveal>
          </div>
        </section>

        {/* Career Guidance Process */}
        <section aria-labelledby="career-process-heading" className="container-site py-12 sm:py-16">
          <MotionReveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-eyebrow tracking-[0.14em] text-primary uppercase">
                How Planning Works
              </p>
              <h2
                id="career-process-heading"
                className="mt-2 text-2xl font-bold text-navy sm:text-3xl"
              >
                Career Guidance Process
              </h2>
            </div>

            <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CAREER_GUIDANCE_PROCESS.map((stage) => (
                <li
                  key={stage.step}
                  className="rounded-2xl border border-border bg-surface p-6 shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-accent px-3 py-1 text-xs font-extrabold text-accent-foreground">
                      Step {stage.step}
                    </span>
                    <BookOpen aria-hidden="true" className="size-4.5 text-primary" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-ink-strong">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{stage.detail}</p>
                </li>
              ))}
            </ol>

            <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-ink-subtle sm:text-sm">
              <CheckCircle2 aria-hidden="true" className="size-4 shrink-0 text-primary" />
              Course and university choices support career preparation; individual outcomes depend
              on personal effort and industry conditions.
            </p>
          </MotionReveal>
        </section>

        <CounsellingCtaBand
          heading="Not Sure Which Career to Choose?"
          description="Talk with our counsellors to align your academic interests with suitable UG, PG, or online degree tracks."
          actions={
            <ApplyEnquiryDialog
              triggerLabel="Talk to an Expert"
              triggerVariant="accent"
              triggerSize="lg"
              title="Talk to a Career & Admission Expert"
              description="Share your background and our counsellors will walk you through fitting study pathways."
            />
          }
        />
      </main>

      <Footer />
    </div>
  );
}
