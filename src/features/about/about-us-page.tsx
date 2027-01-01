import {
  ArrowRight,
  BarChart3,
  ChevronRight,
  GraduationCap,
  Headset,
  Heart,
  Layers,
  Phone,
  Search,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { LinkedinGlyph } from "@/components/brand/social-icons";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ApplyEnquiryDialog } from "@/features/home/components/apply-enquiry-dialog";

import "./about-us.css";

const ABOUT_STATS: readonly { readonly label: string; readonly value: string }[] = [
  { label: "Students guided", value: "" },
  { label: "Counsellors", value: "" },
  { label: "Universities listed", value: "" },
  { label: "Programmes listed", value: "" },
  { label: "States covered", value: "" },
  { label: "Counselling sessions", value: "" },
  { label: "Average rating", value: "" },
  { label: "Reviews", value: "" },
];

const CEO: {
  readonly name: string;
  readonly title: string;
  readonly signOff: string;
  readonly message: readonly string[];
  readonly closingLine: string;
  readonly linkedin: string;
} = {
  name: "John Keats",
  title: "Founder & CEO, CollegeAll",
  signOff: "Warm regards,",
  message: [
    "At CollegeAll, we believe every student deserves the opportunity to build a brighter future through the right education.",
    "Choosing a university or course is one of the most important decisions in a student's life. Our vision is to make that journey simpler by bringing reliable university information, course details, scholarship opportunities and expert guidance together in one place.",
    "We are committed to helping students and parents make informed decisions with greater clarity and confidence. Every student's ambition matters, and we want to be a trusted companion throughout their educational journey.",
  ],
  closingLine: "Your dreams deserve the right direction. We are here to help you find it.",
  linkedin: "",
};

const HERO_POINTS = [
  { line1: "Explore", line2: "Programmes", tone: "blue", icon: GraduationCap },
  { line1: "Compare", line2: "Options", tone: "amber", icon: Layers },
  { line1: "Get", line2: "Guidance", tone: "purple", icon: Users },
  { line1: "Make Informed", line2: "Choices", tone: "green", icon: ShieldCheck },
] as const;

const JOURNEY_STEPS = [
  {
    number: "01",
    title: "Discover",
    description: "Explore universities and UG, PG and online programmes.",
    tone: "blue",
    icon: Search,
  },
  {
    number: "02",
    title: "Compare",
    description:
      "Understand programme details, eligibility, learning modes and other key information.",
    tone: "purple",
    icon: Layers,
  },
  {
    number: "03",
    title: "Find Your Fit",
    description: "Shortlist programmes that match your background and career goals.",
    tone: "green",
    icon: Target,
  },
  {
    number: "04",
    title: "Get Guidance",
    description:
      "Connect with our counsellors for help with eligibility, admission process and document preparation.",
    tone: "orange",
    icon: Headset,
  },
] as const;

const VALUES = [
  {
    title: "Clear Information",
    description:
      "Present relevant university and programme details in an organised, easy-to-understand format.",
    tone: "blue",
    icon: ShieldCheck,
  },
  {
    title: "Informed Decisions",
    description: "Help you explore and compare your options before taking the next step.",
    tone: "purple",
    icon: BarChart3,
  },
  {
    title: "Student-First Guidance",
    description: "Connect you with counsellors who can help explain the admission process.",
    tone: "green",
    icon: Users,
  },
  {
    title: "Respect for Your Choices",
    description:
      "Support you in exploring programmes that align with your interests and goals.",
    tone: "red",
    icon: Heart,
  },
] as const;

export function AboutUsPage() {
  const visibleStats = ABOUT_STATS.filter((stat) => stat.value.trim().length > 0);
  const showNumbersSection = visibleStats.length >= 4;
  const ceoParagraphs = CEO.message.map((p) => p.trim()).filter((p) => p.length > 0);
  const ceoClosingLine = CEO.closingLine.trim();
  const hasCeoMessage = ceoParagraphs.length > 0 || ceoClosingLine.length > 0;
  const ceoLinkedin = CEO.linkedin.trim();

  return (
    <div className="about-page flex min-h-full flex-col">
      <Header currentPath="/about-us/" />

      <main className="ab-main flex-1">
        {/* ------------------------------------------------- 1) HERO */}
        <section aria-labelledby="about-hero-heading" className="ab-hero">
          <svg
            aria-hidden="true"
            viewBox="0 0 760 150"
            preserveAspectRatio="none"
            className="ab-hero-wave"
          >
            <defs>
              <linearGradient id="ab-hero-wave-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#bcd7fb" />
                <stop offset="100%" stopColor="#e3eefd" />
              </linearGradient>
            </defs>
            <path d="M0 78 C170 42, 340 112, 540 94 C645 84, 710 66, 760 58 V150 H0 Z" fill="#d5e5fb" />
            <path
              d="M0 104 C180 68, 360 132, 565 110 C665 99, 720 82, 760 72 V150 H0 Z"
              fill="url(#ab-hero-wave-grad)"
            />
            <path
              d="M500 138 C590 132, 680 112, 760 88 C760 95, 760 100, 760 104 C676 126, 588 140, 500 138 Z"
              fill="#fdd34a"
            />
          </svg>

          <div className="ab-hero-content">
            <div className="ab-hero-left">
              <p className="ab-hero-eyebrow">
                <span>ABOUT COLLEGEALL</span>
                <span aria-hidden="true" className="ab-hero-eyebrow-line" />
              </p>

              <h1 id="about-hero-heading" className="ab-hero-h1">
                Making Higher{" "}
                <br className="ab-hero-br-mob" />
                Education
                <br className="ab-hero-br-desk" />{" "}
                <span className="ab-hero-blue">Simpler, Clearer</span>{" "}
                <span className="ab-hero-ink">and</span>{" "}
                <span className="ab-hero-blue">Smarter</span>
              </h1>

              <p className="ab-hero-desc">
                A student-first platform that brings university information, course details and
                expert guidance together, so you can choose the right path for your future with
                confidence.
              </p>

              <ul className="ab-hero-points" aria-label="How CollegeAll helps">
                {HERO_POINTS.map((point) => {
                  const Icon = point.icon;
                  return (
                    <li
                      key={`${point.line1}-${point.line2}`}
                      data-tone={point.tone}
                      className="ab-hero-point"
                    >
                      <span aria-hidden="true" className="ab-hero-point-tile">
                        <Icon className="ab-hero-point-icon" strokeWidth={1.9} />
                      </span>
                      <span className="ab-hero-point-label">
                        {point.line1}
                        <br />
                        {point.line2}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="ab-hero-media">
            <Image
              src="/images/about/about-student-hero.jpg"
              alt="A smiling student holding a book"
              width={585}
              height={527}
              preload
              fetchPriority="high"
              unoptimized
              className="ab-hero-img"
            />
          </div>
        </section>

        {/* -------------------------------------------- 2) OUR STORY */}
        <section aria-labelledby="about-story-heading" className="ab-section">
          <div className="ab-container">
            <div className="ab-story-card">
              <div className="ab-story-campus-wrap">
                <Image
                  src="/images/about/about-campus.webp"
                  alt="Recognised university campus building illustration"
                  width={430}
                  height={182}
                  unoptimized
                  className="ab-story-campus-img"
                />
              </div>

              <div className="ab-story-copy">
                <p className="ab-story-eyebrow">
                  <span>OUR STORY</span>
                  <span aria-hidden="true" className="ab-eyebrow-short-line" />
                </p>
                <h2 id="about-story-heading" className="ab-h2">
                  Why CollegeAll?
                </h2>
                <p className="ab-story-p">
                  We realised that students often have to visit multiple websites, remember
                  different details and speak to several sources just to get a clear picture.
                </p>
                <p className="ab-story-p">
                  CollegeAll was built to simplify this experience, by bringing relevant university
                  and programme information together and offering personalised guidance when you
                  need it.
                </p>
              </div>

              <div className="ab-story-cap-wrap">
                <Image
                  src="/images/about/about-cap.webp"
                  alt="Graduation cap emblem"
                  width={336}
                  height={378}
                  unoptimized
                  className="ab-story-cap-img"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------- 3) JOURNEY */}
        <section aria-labelledby="about-journey-heading" className="ab-section">
          <div className="ab-container">
            <div className="ab-centered-head">
              <p className="ab-centered-eyebrow">
                <span aria-hidden="true" className="ab-eyebrow-line" />
                <span className="ab-desk-text">YOUR JOURNEY WITH COLLEGEALL</span>
                <span className="ab-mob-text">YOUR JOURNEY</span>
                <span aria-hidden="true" className="ab-eyebrow-line" />
              </p>
              <h2 id="about-journey-heading" className="ab-h2 ab-h2-centered">
                From Exploration to Admission, All in One Place
              </h2>
              <p className="ab-sub">
                A simple and guided path to help you choose and apply for the right programme.
              </p>
            </div>

            <ol className="ab-journey-grid">
              {JOURNEY_STEPS.map((step, index) => {
                const Icon = step.icon;
                const isLast = index === JOURNEY_STEPS.length - 1;
                return (
                  <li key={step.number} data-tone={step.tone} className="ab-journey-slot">
                    <article className="ab-journey-card">
                      <div className="ab-journey-top">
                        <span aria-hidden="true" className="ab-journey-icon-tile">
                          <Icon className="ab-journey-icon" strokeWidth={1.9} />
                        </span>
                        <span className="ab-journey-num">{step.number}</span>
                      </div>
                      <h3 className="ab-journey-title">{step.title}</h3>
                      <p className="ab-journey-desc">{step.description}</p>
                    </article>

                    {!isLast ? (
                      <span aria-hidden="true" className="ab-journey-chevron">
                        <ChevronRight className="size-4" strokeWidth={2.4} />
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ------------------------------------- 4) MISSION / VISION */}
        <section aria-label="Our mission and vision" className="ab-section">
          <div className="ab-container">
            <div className="ab-mv-card">
              <div className="ab-mv-half ab-mv-mission">
                <div className="ab-mv-target-wrap">
                  <Image
                    src="/images/about/about-target.webp"
                    alt="Target symbolizing CollegeAll mission"
                    width={342}
                    height={270}
                    unoptimized
                    className="ab-mv-target-img"
                  />
                </div>
                <div className="ab-mv-copy">
                  <h2 className="ab-mv-label is-mission">OUR MISSION</h2>
                  <p className="ab-mv-text is-mission">
                    To make higher education information easier to explore and understand,
                    empowering students to make informed programme and university choices.
                  </p>
                </div>
              </div>

              <div className="ab-mv-half ab-mv-vision">
                <div className="ab-mv-mountain-wrap">
                  <Image
                    src="/images/about/about-mountain.webp"
                    alt="Mountain peak symbolizing CollegeAll vision"
                    width={405}
                    height={342}
                    unoptimized
                    className="ab-mv-mountain-img"
                  />
                </div>
                <div className="ab-mv-copy is-vision">
                  <h2 className="ab-mv-label is-vision">OUR VISION</h2>
                  <p className="ab-mv-text is-vision">
                    To become a trusted education guidance platform that helps learners navigate
                    higher education opportunities with greater clarity and confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------ 4b) COLLEGEALL IN NUMBERS */}
        {showNumbersSection ? (
          <section
            aria-labelledby="about-numbers-heading"
            className="ab-section ab-numbers-sec"
          >
            <div className="ab-container">
              <div className="ab-numbers-head">
                <h2 id="about-numbers-heading" className="ab-numbers-title">
                  CollegeAll in Numbers
                </h2>
                <span aria-hidden="true" className="ab-numbers-underline" />
              </div>

              <div className="ab-numbers-grid">
                {visibleStats.map((stat, index) => (
                  <article
                    key={stat.label}
                    data-stripe={index % 4}
                    className="ab-number-card"
                  >
                    <p className="ab-number-value">{stat.value}</p>
                    <p className="ab-number-label">{stat.label}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* ------------------------------------- 4c) A NOTE FROM OUR CEO */}
        <section aria-labelledby="about-ceo-heading" className="ab-section">
          <div className="ab-container">
            <div className="ab-ceo-card">
              <div className="ab-ceo-profile">
                <div className="ab-ceo-photo-wrap">
                  <Image
                    src="/images/about/about-ceo.webp"
                    alt="John Keats, Founder and CEO of CollegeAll"
                    width={1122}
                    height={1402}
                    unoptimized
                    className="ab-ceo-photo"
                  />
                </div>
                <div className="ab-ceo-profile-meta">
                  <p className="ab-ceo-profile-name">{CEO.name}</p>
                  <p className="ab-ceo-profile-role">{CEO.title}</p>
                  {ceoLinkedin.length > 0 ? (
                    <a
                      href={ceoLinkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ab-ceo-linkedin"
                    >
                      <LinkedinGlyph className="ab-ceo-linkedin-icon" />
                      <span>LinkedIn</span>
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="ab-ceo-copy">
                <p className="ab-ceo-eyebrow">FROM OUR CEO</p>

                <h2 id="about-ceo-heading" className="ab-ceo-title">
                  A note from our CEO
                </h2>

                <div aria-hidden="true" className="ab-ceo-divider" />

                {hasCeoMessage ? (
                  <div className="ab-ceo-body">
                    {ceoParagraphs.map((paragraph) => (
                      <p key={paragraph} className="ab-ceo-message">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ) : null}

                {ceoClosingLine.length > 0 ? (
                  <div className="ab-ceo-highlight">
                    <span aria-hidden="true" className="ab-ceo-highlight-icon-wrap">
                      <GraduationCap className="ab-ceo-highlight-icon" strokeWidth={2} />
                    </span>
                    <p className="ab-ceo-highlight-text">{ceoClosingLine}</p>
                  </div>
                ) : null}

                <div className="ab-ceo-sig">
                  {CEO.signOff ? <p className="ab-ceo-signoff">{CEO.signOff}</p> : null}
                  <p className="ab-ceo-name">{CEO.name}</p>
                  <p className="ab-ceo-role">{CEO.title}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------ 5) WHAT WE STAND FOR */}
        <section aria-labelledby="about-values-heading" className="ab-section">
          <div className="ab-container">
            <div className="ab-centered-head">
              <p className="ab-centered-eyebrow">
                <span aria-hidden="true" className="ab-eyebrow-line" />
                <span>WHAT WE STAND FOR</span>
                <span aria-hidden="true" className="ab-eyebrow-line" />
              </p>
              <h2 id="about-values-heading" className="ab-h2 ab-h2-centered">
                Guidance Built Around Students
              </h2>
              <p className="ab-sub">
                Our work is centred on helping you explore, understand and choose with confidence.
              </p>
            </div>

            <div className="ab-values-grid">
              {VALUES.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} data-tone={item.tone} className="ab-value-card">
                    <span aria-hidden="true" className="ab-value-icon-wrap">
                      <Icon className="ab-value-icon" strokeWidth={1.9} />
                    </span>
                    <h3 className="ab-value-title">{item.title}</h3>
                    <p className="ab-value-desc">{item.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ----------------------------------------- 6) CLOSING BAND */}
        <section aria-labelledby="about-closing-heading" className="ab-section ab-closing-sec">
          <div className="ab-container">
            <div className="ab-closing-band">
              <div className="ab-closing-media">
                <Image
                  src="/images/about/about-graduate.webp"
                  alt="Smiling university graduate holding a degree"
                  width={504}
                  height={310}
                  unoptimized
                  className="ab-closing-img"
                />
              </div>

              <div className="ab-closing-copy">
                <h2 id="about-closing-heading" className="ab-closing-title">
                  Your Next Chapter
                  <br />
                  Starts with the Right Choice.
                </h2>
                <p className="ab-closing-desc">
                  Explore programmes, understand your options, and get guidance when you need it.
                </p>
              </div>

              <div className="ab-closing-actions">
                <Link href="/universities/" className="ab-btn-yellow ab-closing-btn">
                  <GraduationCap aria-hidden="true" className="ab-btn-icon" strokeWidth={2} />
                  <span>Explore Universities</span>
                  <ArrowRight aria-hidden="true" className="ab-btn-icon" strokeWidth={2.2} />
                </Link>

                <ApplyEnquiryDialog
                  triggerLabel="Talk to a Counsellor"
                  title="Talk to a Counsellor"
                  description="Share your academic preferences and get personalised guidance from our team."
                  placement="about_closing"
                  triggerClassName="ab-btn-outline-white ab-closing-btn"
                  customTrigger={
                    <>
                      <Phone aria-hidden="true" className="ab-btn-icon" strokeWidth={2} />
                      <span>Talk to a Counsellor</span>
                    </>
                  }
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
