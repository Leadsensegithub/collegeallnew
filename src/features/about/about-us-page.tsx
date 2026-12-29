import {
  ArrowRight,
  Check,
  ChevronRight,
  Compass,
  Eye,
  Heart,
  IndianRupee,
  ListChecks,
  Scale,
  Search,
  Send,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MotionReveal } from "@/components/marketing/editorial";
import { AnimatedStatValue } from "@/features/home/components/animated-stat-value";
import { ApplyEnquiryDialog } from "@/features/home/components/apply-enquiry-dialog";

import "./about-us.css";

// CONTENT TO CONFIRM BEFORE LAUNCH:
// - "15,000+ admissions" and "500+ partner universities" come from the current home page.
// - "Recognised universities only" and "Free counselling" must be true. If they are not, the owner will remove them.

const DESKTOP_STATS = [
  { value: "15,000+", label: "Admissions guided across India" },
  { value: "500+", label: "Partner universities" },
  { value: "UG · PG · Online", label: "Programme levels covered" },
  { value: "Free", label: "Admission counselling" },
] as const;

const MOBILE_STATS = [
  { value: "15,000+", label: "Admissions guided" },
  { value: "500+", label: "Partner universities" },
  { value: "UG·PG", label: "& Online levels" },
] as const;

const HELP_STEPS = [
  {
    number: "01",
    shortNumber: "1",
    title: "Discover",
    description: "Browse verified UG, PG and online programmes in one place.",
    icon: Search,
    isFinal: false,
  },
  {
    number: "02",
    shortNumber: "2",
    title: "Compare",
    description: "See fees, eligibility and approvals side by side.",
    icon: ListChecks,
    isFinal: false,
  },
  {
    number: "03",
    shortNumber: "3",
    title: "Check your fit",
    description: "Counsellors confirm eligibility and documents for you.",
    icon: Check,
    isFinal: false,
  },
  {
    number: "04",
    shortNumber: "4",
    title: "Apply with support",
    description: "Get guided through admission, start to finish.",
    icon: Send,
    isFinal: true,
  },
] as const;

const TRUST_ITEMS = [
  {
    title: "Verified information",
    desktopDesc: "Every university detail is checked before we publish it.",
    mobileDesc: "Details checked before we publish them.",
    tone: "green",
    icon: ShieldCheck,
  },
  {
    title: "Transparent fees",
    desktopDesc: "Clear fee structures so there are no surprises later.",
    mobileDesc: "Clear fee structures so there are no surprises later.",
    tone: "amber",
    icon: IndianRupee,
  },
  {
    title: "Unbiased advice",
    desktopDesc: "Your goals decide the shortlist, not commissions.",
    mobileDesc: "Your goals decide, not commissions.",
    tone: "blue",
    icon: Scale,
  },
  {
    title: "Student-first support",
    desktopDesc: "Real counsellors who answer, explain and follow up.",
    mobileDesc: "Real counsellors who answer, explain and follow up.",
    tone: "red",
    icon: Heart,
  },
] as const;

export function AboutUsPage() {
  return (
    <div className="about-page flex min-h-full flex-col">
      <Header currentPath="/about-us/" />

      <main className="flex-1">
        {/* ------------------------------------------------- Section 1: Hero */}
        <section aria-labelledby="about-hero-heading" className="ab-hero">
          <div aria-hidden="true" className="ab-hero-glow" />
          <div aria-hidden="true" className="ab-hero-dots" />

          {/* Mobile Full-Bleed Top Students Banner */}
          <div className="ab-mob-only ab-mob-photo-banner relative">
            <Image
              src="/images/universities/campus.webp"
              alt="College students smiling together on a university campus"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1023px) 100vw, 1px"
              className="object-cover object-[50%_25%]"
            />
            <div aria-hidden="true" className="ab-mob-photo-scrim" />
            <div className="ab-mob-photo-top">
              <nav aria-label="Breadcrumb" className="ab-mob-crumb-pill">
                <Link href="/">Home</Link>
                <span aria-hidden="true">›</span>
                <strong>About Us</strong>
              </nav>
              <span className="ab-mob-hero-tag">
                <span>
                  <AnimatedStatValue value="15,000+" /> admissions guided
                </span>
              </span>
            </div>
          </div>

          <div className="ab-container ab-hero-grid">
            <div className="ab-hero-copy">
              <nav aria-label="Breadcrumb" className="ab-breadcrumb ab-desk-tab-only">
                <ol>
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight strokeWidth={1.8} className="size-3.5" />
                  </li>
                  <li aria-current="page" className="ab-breadcrumb-current">
                    About Us
                  </li>
                </ol>
              </nav>

              <h1 id="about-hero-heading" className="ab-hero-h1">
                Empowering Your{" "}
                <span className="ab-hero-highlight">
                  Education Journey
                  <span aria-hidden="true" className="ab-hero-underline" />
                </span>
              </h1>

              <p className="ab-hero-desc ab-desk-tab-only">
                Every student&apos;s future deserves the right direction. CollegeAll helps you
                discover opportunities, compare recognised universities and make confident
                educational decisions.
              </p>

              <p className="ab-hero-desc ab-mob-only">
                Every student&apos;s future deserves the right direction. We help you discover,
                compare and choose recognised universities with confidence.
              </p>

              <div className="ab-hero-actions">
                <Link href="/universities/" className="ab-btn-primary">
                  <span>Explore Universities</span>
                  <ArrowRight aria-hidden="true" strokeWidth={1.8} className="size-4.5" />
                </Link>

                <span className="ab-desk-tab-only">
                  <ApplyEnquiryDialog
                    triggerLabel="Talk to a Counsellor"
                    triggerVariant="accent"
                    triggerSize="lg"
                    triggerClassName="ab-btn-yellow"
                    title="Talk to a Counsellor"
                    description="Share your academic preferences and get personalised guidance from our team."
                  />
                </span>

                <span className="ab-mob-only-btn">
                  <ApplyEnquiryDialog
                    triggerLabel="Talk to us"
                    triggerVariant="accent"
                    triggerSize="md"
                    showArrow={false}
                    triggerClassName="ab-btn-yellow"
                    title="Talk to a Counsellor"
                    description="Share your academic preferences and get personalised guidance from our team."
                  />
                </span>
              </div>

              <ul className="ab-hero-checks" aria-label="CollegeAll assurances">
                <li className="ab-hero-check-item">
                  <Check aria-hidden="true" strokeWidth={1.8} className="size-4 shrink-0" />
                  <span>Recognised universities</span>
                </li>
                <li className="ab-hero-check-item">
                  <Check aria-hidden="true" strokeWidth={1.8} className="size-4 shrink-0" />
                  <span>Verified details</span>
                </li>
                <li className="ab-hero-check-item">
                  <Check aria-hidden="true" strokeWidth={1.8} className="size-4 shrink-0" />
                  <span>Free counselling</span>
                </li>
              </ul>

              {/* Mobile Hero 3-Tile Stats */}
              <div className="ab-mob-only ab-mob-stat-grid" aria-label="CollegeAll highlights">
                {MOBILE_STATS.map((stat) => (
                  <div key={stat.label} className="ab-mob-stat-card">
                    <div className="ab-mob-stat-val">
                      <AnimatedStatValue value={stat.value} />
                    </div>
                    <div className="ab-mob-stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Mobile Hero Navy Counselling Highlight */}
              <div className="ab-mob-only ab-mob-counselling-card">
                <span aria-hidden="true" className="ab-mob-counselling-icon">
                  <Heart strokeWidth={1.8} className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="ab-mob-counselling-title">Free, student-first counselling</p>
                  <p className="ab-mob-counselling-sub">
                    Verified details. Clear fees. No hidden agenda.
                  </p>
                </div>
              </div>
            </div>

            {/* Desktop & Tablet Photo Stack */}
            <div className="ab-hero-media ab-desk-tab-only">
              <div aria-hidden="true" className="ab-deco-yellow" />
              <div aria-hidden="true" className="ab-deco-dashed" />

              <div className="ab-hero-photo-frame">
                <Image
                  src="/images/universities/campus.webp"
                  alt="College students smiling together on a university campus"
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 580px, (min-width: 768px) 45vw, 1px"
                  className="object-cover object-[50%_30%]"
                />
              </div>

              <div className="ab-hero-float-left">
                <span aria-hidden="true" className="ab-float-shield">
                  <ShieldCheck strokeWidth={1.8} className="size-5" />
                </span>
                <div>
                  <p className="ab-float-left-title">Verified information</p>
                  <p className="ab-float-left-sub">before we publish</p>
                </div>
              </div>

              <div className="ab-hero-float-right">
                <p className="ab-float-right-num">
                  <AnimatedStatValue value="15,000+" />
                </p>
                <p className="ab-float-right-sub">admissions guided</p>
              </div>
            </div>
          </div>
        </section>

        {/* --------------------------- Section 2: Stats Band (Desktop & Tablet) */}
        <section aria-label="Key CollegeAll metrics" className="ab-desk-tab-only ab-stats-wrap">
          <div className="ab-container">
            <MotionReveal>
              <div className="ab-stats-band">
                {DESKTOP_STATS.map((item) => (
                  <div key={item.label} className="ab-stat-col">
                    <p className="ab-stat-val">
                      <AnimatedStatValue value={item.value} />
                    </p>
                    <p className="ab-stat-label">{item.label}</p>
                  </div>
                ))}
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* -------------------------------------------- Section 3: Our Story */}
        <section aria-labelledby="our-story-heading" className="ab-section">
          <div className="ab-container ab-story-grid">
            <MotionReveal className="ab-story-photo-wrap">
              <div className="ab-story-photo">
                <Image
                  src="/images/about/our-story.webp"
                  alt="Academic counsellor guiding university students with course options and admission plans"
                  fill
                  sizes="(max-width: 768px) 100vw, 520px"
                  className="object-cover object-center"
                />
                <div aria-hidden="true" className="ab-mob-only ab-story-mob-caption-scrim" />
                <p className="ab-mob-only ab-story-mob-caption">
                  Real students. Real guidance. No hidden agenda.
                </p>
              </div>

              <div className="ab-desk-tab-only ab-story-float-note">
                <p className="ab-story-float-bold">Real students. Real guidance.</p>
                <p className="ab-story-float-muted">No hidden agenda.</p>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.1} className="ab-story-text">
              <p className="ab-eyebrow">OUR STORY</p>
              <h2 id="our-story-heading" className="ab-section-title">
                Built to make higher education decisions clearer
              </h2>
              <div className="ab-story-copy">
                <p>
                  Choosing a university or degree programme is one of the most consequential steps a
                  student takes, yet families often piece together fragmented details across dozens
                  of portals.
                </p>
                <p>
                  <strong>CollegeAll exists to simplify that.</strong> We bring together verified
                  information on UG, PG and online programmes, and connect students with admission
                  counsellors who help check eligibility, clarify fees and prepare documents.
                </p>
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* ------------------------------------------ Section 4: How We Help */}
        <section aria-labelledby="how-we-help-heading" className="ab-section">
          <div className="ab-container">
            <MotionReveal>
              <p className="ab-eyebrow">HOW WE HELP</p>
              <h2 id="how-we-help-heading" className="ab-section-title">
                From first search to confirmed admission
              </h2>

              {/* Desktop & Tablet 4-Column Step Cards */}
              <ol className="ab-desk-tab-only ab-steps-grid">
                {HELP_STEPS.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <li key={step.number}>
                      <MotionReveal delay={index * 0.08} className="ab-step-card h-full">
                        <div className="ab-step-top">
                          <span
                            aria-hidden="true"
                            className={step.isFinal ? "ab-step-icon is-yellow" : "ab-step-icon"}
                          >
                            <Icon strokeWidth={1.8} className="size-5.5" />
                          </span>
                          <span aria-hidden="true" className="ab-step-num">
                            {step.number}
                          </span>
                        </div>
                        <h3 className="ab-step-title">{step.title}</h3>
                        <p className="ab-step-desc">{step.description}</p>
                      </MotionReveal>
                    </li>
                  );
                })}
              </ol>

              {/* Mobile Unified Step Card */}
              <div className="ab-mob-only ab-mob-steps-card">
                <p className="ab-mob-steps-head">How we help you</p>
                <ol className="ab-mob-steps-list">
                  {HELP_STEPS.map((step) => {
                    const Icon = step.icon;
                    return (
                      <li key={`mob-${step.number}`} className="ab-mob-step-row">
                        <span
                          aria-hidden="true"
                          className={
                            step.isFinal ? "ab-mob-step-icon is-yellow" : "ab-mob-step-icon"
                          }
                        >
                          <Icon strokeWidth={1.8} className="size-4.5" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="ab-mob-step-title">
                            {step.shortNumber}. {step.title}
                          </h3>
                          <p className="ab-mob-step-desc">{step.description}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* ------------------------------------- Section 5: Mission & Vision */}
        <section aria-label="Our Mission and Vision" className="ab-section">
          <div className="ab-container">
            <MotionReveal>
              <div className="ab-mv-grid">
                <article className="ab-mission-card">
                  <span aria-hidden="true" className="ab-mv-icon is-blue">
                    <Compass strokeWidth={1.8} className="size-6" />
                  </span>
                  <h2 className="ab-mv-title">Our Mission</h2>
                  <p className="ab-mission-copy">
                    To empower students and working professionals with accessible, accurate
                    university information and attentive, student-first admission counselling—so
                    every applicant chooses a programme aligned with their strengths and
                    aspirations.
                  </p>
                </article>

                <article className="ab-vision-card">
                  <span aria-hidden="true" className="ab-mv-icon is-yellow">
                    <Eye strokeWidth={1.8} className="size-6" />
                  </span>
                  <h2 className="ab-mv-title">Our Vision</h2>
                  <p className="ab-vision-copy">
                    To be a trusted higher-education guidance partner across India—bridging the gap
                    between ambitious learners and recognised universities through clarity,
                    transparency, and dedicated guidance.
                  </p>
                </article>
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* -------------------------------- Section 6: Why Students Trust Us */}
        <section aria-labelledby="trust-heading" className="ab-section">
          <div className="ab-container">
            <MotionReveal>
              <p className="ab-eyebrow">WHY STUDENTS TRUST US</p>
              <h2 id="trust-heading" className="ab-section-title ab-desk-tab-only">
                Guidance you can rely on
              </h2>

              <div className="ab-trust-grid">
                {TRUST_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <article key={item.title} className="ab-trust-card">
                      <span aria-hidden="true" className={`ab-trust-icon is-${item.tone}`}>
                        <Icon strokeWidth={1.8} className="size-5" />
                      </span>
                      <h3 className="ab-trust-title">{item.title}</h3>
                      <p className="ab-trust-desc ab-desk-tab-only">{item.desktopDesc}</p>
                      <p className="ab-trust-desc ab-mob-only">{item.mobileDesc}</p>
                    </article>
                  );
                })}
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* ------------------------------------------ Section 7: Closing CTA */}
        <section aria-labelledby="about-cta-heading" className="ab-cta-wrap">
          <div className="ab-container">
            <MotionReveal>
              <div className="ab-cta-card">
                <div>
                  <h2 id="about-cta-heading" className="ab-cta-title">
                    Not sure where to start?
                  </h2>
                  <p className="ab-cta-sub">
                    Talk to a counsellor. It&apos;s free, and there is no pressure to apply.
                  </p>
                </div>

                <div className="ab-cta-actions">
                  <ApplyEnquiryDialog
                    triggerLabel="Talk to a Counsellor"
                    triggerVariant="accent"
                    triggerSize="lg"
                    triggerClassName="ab-cta-btn-yellow"
                    title="Talk to a Counsellor"
                    description="Share your academic preferences and our counselling team will help you explore university options."
                  />
                  <Link href="/universities/" className="ab-cta-btn-outline">
                    Explore Universities
                  </Link>
                </div>
              </div>
            </MotionReveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
