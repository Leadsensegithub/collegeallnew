import { Award, Handshake, Headset, MonitorPlay, UsersRound, type LucideIcon } from "lucide-react";

import { MotionReveal } from "@/components/marketing/editorial/motion-reveal";

interface PartnerHighlightItem {
  readonly title: string;
  readonly subtitle: string;
  readonly icon: LucideIcon;
}

const TRUSTED_PARTNER_HIGHLIGHTS: readonly PartnerHighlightItem[] = [
  {
    title: "UGC & AICTE Approved Programmes",
    subtitle: "100% Verified & Trusted",
    icon: Award,
  },
  {
    title: "Expert Counselling",
    subtitle: "Get Personalised Guidance",
    icon: UsersRound,
  },
  {
    title: "Flexible Learning",
    subtitle: "Study Anytime, Anywhere",
    icon: MonitorPlay,
  },
  {
    title: "Career Support",
    subtitle: "Build a Better Future",
    icon: Handshake,
  },
  {
    title: "Dedicated Support",
    subtitle: "We're Here to Help",
    icon: Headset,
  },
];

/**
 * Light-blue 5-card "Why Choose CollegeAll? — Your Trusted Partner for Higher Education"
 * section placed directly below Top Courses from Leading Universities.
 */
export function TrustedPartnerSection() {
  return (
    <section
      id="trusted-partner"
      aria-labelledby="trusted-partner-heading"
      className="relative overflow-hidden bg-linear-to-b from-surface-sky/85 via-brand-100/55 to-surface-sky/85 py-10 sm:py-14 lg:py-16"
    >
      {/* Subtle soft white top arch curve */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-8 overflow-hidden sm:h-12"
      >
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="h-full w-full text-white">
          <path d="M0,0 L1440,0 L1440,48 Q720,0 0,48 Z" fill="currentColor" />
        </svg>
      </div>

      <div className="relative z-10 container-site">
        <MotionReveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-brand-200/70 bg-white/90 px-4 py-1 text-[0.6875rem] font-bold tracking-[0.14em] text-primary uppercase shadow-xs sm:text-xs">
            WHY CHOOSE COLLEGEALL?
          </span>

          <h2
            id="trusted-partner-heading"
            className="mt-3 text-[clamp(1.5rem,2.9vw,2.25rem)] leading-tight font-bold tracking-tight text-ink-strong"
          >
            Your Trusted Partner for{" "}
            <span className="relative inline-block pb-2 text-primary">
              Higher Education
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 280 18"
                preserveAspectRatio="none"
                className="absolute right-0 -bottom-0.5 left-0 h-2.5 w-full text-accent sm:h-3"
              >
                <path
                  d="M4 13C84 4 196 2 276 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mt-2.5 text-sm font-medium text-ink-muted sm:text-base">
            Get expert guidance, verified information and personalised support — all in one place.
          </p>
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <ul
            aria-label="Higher education partner highlights"
            className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:mt-9 lg:grid-cols-5 lg:gap-4"
          >
            {TRUSTED_PARTNER_HIGHLIGHTS.map(({ title, subtitle, icon: Icon }) => (
              <li
                key={title}
                className="flex items-center gap-3 rounded-2xl border border-brand-200/70 bg-white px-4 py-4 shadow-card transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-sky text-primary">
                  <Icon aria-hidden="true" className="size-5.5" strokeWidth={1.9} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm leading-snug font-bold text-ink-strong">{title}</h3>
                  <p className="mt-0.5 text-xs leading-snug font-medium text-ink-muted">
                    {subtitle}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </MotionReveal>
      </div>
    </section>
  );
}
