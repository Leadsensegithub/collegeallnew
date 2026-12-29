import {
  ArrowRight,
  Clock,
  Coins,
  FileText,
  GraduationCap,
  Handshake,
  Headset,
  IdCard,
  Image as ImageIcon,
  Info,
  ReceiptIndianRupee,
  Users,
  Zap,
} from "lucide-react";
import Image from "next/image";

import {
  ScholarshipCategoryCardTrigger,
  ScholarshipFaqAccordion,
  ScholarshipHeroEligibilityCard,
  ScholarshipModalTriggerButton,
} from "./scholarship-interactive";
import {
  SCHOLARSHIP_CATEGORIES,
  SCHOLARSHIP_CATEGORIES_HEADER,
  SCHOLARSHIP_CTA_DATA,
  SCHOLARSHIP_DOCUMENTS_DATA,
  SCHOLARSHIP_FAQ_HEADER,
  SCHOLARSHIP_FAQS,
  SCHOLARSHIP_HERO_DATA,
  SCHOLARSHIP_HERO_STATS,
  SCHOLARSHIP_HERO_STRIP,
  SCHOLARSHIP_PROCESS_HEADER,
  SCHOLARSHIP_PROCESS_STEPS,
  type ScholarshipDocumentId,
} from "./scholarship-page-data";
import "./scholarship-page.css";

const DOCUMENT_ICONS: Record<ScholarshipDocumentId, typeof IdCard> = {
  "id-proof": IdCard,
  marksheets: GraduationCap,
  "passport-photo": ImageIcon,
  "income-certificate": ReceiptIndianRupee,
  "category-certificate": Users,
};

const PROCESS_STEP_COLORS = ["#0b6df0", "#7b3fe4", "#0f8f5a", "#f26a1b", "#f5a623"] as const;
const PROCESS_PATH_MARKERS = [
  { cx: 145, cy: 476 },
  { cx: 383, cy: 468 },
  { cx: 621, cy: 460 },
  { cx: 859, cy: 452 },
  { cx: 1097, cy: 444 },
] as const;

const HERO_STAT_ICONS = {
  "grant-categories": GraduationCap,
  "eligible-levels": Coins,
  "documents-required": FileText,
} as const;

const STRIP_ICONS = {
  "quick-check": Zap,
  "counsellor-call": Headset,
  "admission-support": Handshake,
} as const;

export function ScholarshipPageView() {
  return (
    <div className="sp-page">
      {/* 0. ANNOUNCEMENT BAR */}
      <div role="region" aria-label="Scholarship announcement" className="sp-announce-bar">
        <div className="sp-announce-inner">
          <Clock aria-hidden="true" className="sp-announce-icon" strokeWidth={2.2} />
          <p className="sp-announce-text">{SCHOLARSHIP_HERO_DATA.announcement}</p>
        </div>
      </div>

      {/* 1. HERO SECTION */}
      <section aria-labelledby="sp-hero-heading" className="sp-hero">
        <div aria-hidden="true" className="sp-hero-table-glow" />

        <div className="sp-hero-inner">
          {/* Left Copy & Stats */}
          <div className="sp-hero-left">
            <span className="sp-hero-pill">
              <GraduationCap aria-hidden="true" className="sp-hero-pill-icon" strokeWidth={2.2} />
              <span>{SCHOLARSHIP_HERO_DATA.pill}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 22 22"
                fill="none"
                className="sp-hero-pill-sparkle"
              >
                <path d="M5 12 L2 3" stroke="#ffd21f" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M11 10 L13 2" stroke="#ffd21f" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M14 15 L20 11" stroke="#ffd21f" strokeWidth="2.6" strokeLinecap="round" />
              </svg>
            </span>

            <h1 id="sp-hero-heading" className="sp-hero-title">
              {SCHOLARSHIP_HERO_DATA.titleLine1}
              <br />
              {SCHOLARSHIP_HERO_DATA.titleLine2Prefix}
              <span className="sp-hero-title-accent">
                {SCHOLARSHIP_HERO_DATA.titleHighlight}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 210 14"
                  fill="none"
                  preserveAspectRatio="none"
                  className="sp-hero-title-swoosh"
                >
                  <path
                    d="M3 10.5 C58 2.5, 146 2, 207 9.5"
                    stroke="#ffd21f"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="sp-hero-desc">{SCHOLARSHIP_HERO_DATA.description}</p>

            <ul className="sp-hero-stats">
              {SCHOLARSHIP_HERO_STATS.map((stat) => {
                const Icon = HERO_STAT_ICONS[stat.id];
                return (
                  <li key={stat.id} className="sp-hero-stat">
                    <span aria-hidden="true" className="sp-hero-stat-icon">
                      <Icon className="sp-hero-stat-svg" strokeWidth={2} />
                    </span>
                    <div className="sp-hero-stat-copy">
                      <p className="sp-hero-stat-value">{stat.value}</p>
                      <p className="sp-hero-stat-label">{stat.label}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Center Scholarship Jar Illustration */}
          <div className="sp-hero-center">
            <Image
              src={SCHOLARSHIP_HERO_DATA.jarImageSrc}
              alt={SCHOLARSHIP_HERO_DATA.jarImageAlt}
              width={400}
              height={626}
              preload
              fetchPriority="high"
              unoptimized
              className="sp-hero-jar-img"
            />
          </div>

          {/* Right Glass Eligibility Form Card */}
          <div className="sp-hero-right">
            <ScholarshipHeroEligibilityCard />
          </div>
        </div>
      </section>

      {/* Hero Benefit Strip */}
      <div className="sp-strip-band">
        <div className="sp-strip-outer">
          <div className="sp-hero-strip">
            {SCHOLARSHIP_HERO_STRIP.map((item) => {
              const Icon = STRIP_ICONS[item.id];
              return (
                <div key={item.id} data-benefit={item.id} className="sp-strip-item">
                  <span aria-hidden="true" className="sp-strip-icon">
                    <Icon className="sp-strip-svg" strokeWidth={2.1} />
                  </span>
                  <div className="sp-strip-copy">
                    <p className="sp-strip-title">{item.title}</p>
                    <p className="sp-strip-sub">{item.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. WHO CAN APPLY */}
      <section aria-labelledby="sp-categories-heading" className="sp-section sp-categories-sec">
        <div aria-hidden="true" className="sp-categories-ellipse sp-categories-ellipse-left" />
        <div aria-hidden="true" className="sp-categories-ellipse sp-categories-ellipse-right" />

        <div className="sp-categories-container">
          <div className="sp-sec-head">
            <span className="sp-sec-pill">{SCHOLARSHIP_CATEGORIES_HEADER.pill}</span>
            <h2 id="sp-categories-heading" className="sp-sec-title">
              {SCHOLARSHIP_CATEGORIES_HEADER.title}
            </h2>
            <p className="sp-sec-sub">{SCHOLARSHIP_CATEGORIES_HEADER.subtitle}</p>
          </div>

          <div className="sp-categories-grid">
            {SCHOLARSHIP_CATEGORIES.map((category) => (
              <ScholarshipCategoryCardTrigger
                key={category.id}
                accent={category.accent}
                className="sp-cat-card"
              >
                <div className="sp-cat-content">
                  <div className="sp-cat-top">
                    <span className="sp-cat-icon-wrap">
                      <Image
                        src={category.imageSrc}
                        alt={category.title}
                        width={76}
                        height={76}
                        unoptimized
                        className="sp-cat-icon-img"
                      />
                    </span>
                    <h3 className="sp-cat-title">{category.title}</h3>
                    <span className="sp-cat-tag">{category.tag}</span>
                  </div>
                  <p className="sp-cat-desc">{category.description}</p>
                </div>

                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 56"
                  preserveAspectRatio="none"
                  className="sp-cat-wave"
                >
                  <path d="M0 40 C60 20 110 52 170 38 S260 20 300 14 V56 H0Z" />
                </svg>
              </ScholarshipCategoryCardTrigger>
            ))}
          </div>
        </div>
      </section>

      {/* 3. THE PROCESS */}
      <section id="process" aria-labelledby="sp-process-heading" className="sp-process-sec">
        <div aria-hidden="true" className="sp-process-ellipse sp-process-ellipse-left" />
        <div aria-hidden="true" className="sp-process-ellipse sp-process-ellipse-right" />

        <div className="sp-process-stage">
          {/* Connecting Rising Path (Wide Desktop >= 1280px) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1280 560"
            preserveAspectRatio="xMidYMid slice"
            className="sp-proc-path-svg"
          >
            <path
              d="M -240 489 L 145 476 L 383 468 L 621 460 L 859 452 L 1097 444 L 1520 430"
              fill="none"
              stroke="#bcd3fa"
              strokeWidth="9"
              strokeLinecap="round"
              strokeOpacity="0.7"
            />
            <path
              d="M -240 489 L 145 476 L 383 468 L 621 460 L 859 452 L 1097 444 L 1520 430"
              fill="none"
              stroke="#2f6fe0"
              strokeWidth="2.5"
              strokeDasharray="7 7"
              strokeLinecap="round"
            />
            {PROCESS_PATH_MARKERS.map((pt, idx) => (
              <circle
                key={`${pt.cx}-${pt.cy}`}
                cx={pt.cx}
                cy={pt.cy}
                r="11"
                fill="#ffffff"
                stroke={PROCESS_STEP_COLORS[idx] ?? "#0b6df0"}
                strokeWidth="4.5"
              />
            ))}
          </svg>

          {/* Header Block */}
          <div className="sp-proc-head">
            <span className="sp-proc-pill">
              <GraduationCap aria-hidden="true" className="sp-proc-pill-icon" strokeWidth={2.2} />
              <span>{SCHOLARSHIP_PROCESS_HEADER.pill}</span>
            </span>

            <h2 id="sp-process-heading" className="sp-proc-title">
              {SCHOLARSHIP_PROCESS_HEADER.titleLine1}{" "}
              <br className="sp-proc-title-br" />
              <span className="sp-proc-title-accent">
                {SCHOLARSHIP_PROCESS_HEADER.titleHighlight}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 18"
                  fill="none"
                  preserveAspectRatio="none"
                  className="sp-proc-title-underline"
                >
                  <path
                    d="M3 13 C74 3, 194 2.5, 277 11.5"
                    stroke="#fbbf1d"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="sp-proc-sub">{SCHOLARSHIP_PROCESS_HEADER.subtitle}</p>
          </div>

          {/* Cap Doodle (Desktop only) */}
          <div aria-hidden="true" className="sp-proc-doodle">
            <Image
              src={SCHOLARSHIP_PROCESS_HEADER.doodleSrc}
              alt=""
              width={130}
              height={100}
              unoptimized
              className="sp-proc-doodle-img"
            />
          </div>

          {/* 5 Steps */}
          <ol className="sp-process-track">
            {SCHOLARSHIP_PROCESS_STEPS.map((step, index) => (
              <li
                key={step.number}
                data-step-index={index}
                className="sp-process-slot"
              >
                <span aria-hidden="true" className="sp-step-badge">
                  {step.number}
                </span>

                <article className="sp-step-card">
                  <div className="sp-step-icon-wrap">
                    <Image
                      src={step.imageSrc}
                      alt=""
                      width={78}
                      height={78}
                      unoptimized
                      className="sp-step-icon-img"
                    />
                  </div>
                  <div className="sp-step-copy">
                    <h3 className="sp-step-title">{step.title}</h3>
                    <p className="sp-step-desc">{step.description}</p>
                  </div>

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 46 26"
                    className="sp-step-pointer"
                  >
                    <path d="M2 0 H44 L26.5 21.5 Q23 25.5 19.5 21.5 Z" />
                  </svg>
                </article>
              </li>
            ))}
          </ol>

          {/* CTA Button */}
          <div className="sp-proc-cta-wrap">
            <ScholarshipModalTriggerButton className="sp-proc-cta">
              <GraduationCap aria-hidden="true" className="sp-proc-cta-cap" strokeWidth={2.2} />
              <span>{SCHOLARSHIP_PROCESS_HEADER.ctaLabel}</span>
              <ArrowRight aria-hidden="true" className="sp-proc-cta-arrow" strokeWidth={2.4} />
            </ScholarshipModalTriggerButton>
          </div>
        </div>
      </section>

      {/* 4. DOCUMENTS */}
      <section aria-labelledby="sp-docs-heading" className="sp-docs-sec">
        <div className="sp-docs-inner">
          <span className="sp-docs-pill">
            <FileText aria-hidden="true" className="sp-docs-pill-icon" strokeWidth={1.8} />
            <span>{SCHOLARSHIP_DOCUMENTS_DATA.pill}</span>
          </span>

          <h2 id="sp-docs-heading" className="sp-docs-title">
            {SCHOLARSHIP_DOCUMENTS_DATA.title}
          </h2>

          <p className="sp-docs-sub">{SCHOLARSHIP_DOCUMENTS_DATA.subtitle}</p>

          <ul className="sp-docs-grid">
            {SCHOLARSHIP_DOCUMENTS_DATA.items.map((docItem) => {
              const Icon = DOCUMENT_ICONS[docItem.id];
              return (
                <li key={docItem.id} className="sp-doc-card">
                  <span aria-hidden="true" className="sp-doc-icon-tile">
                    <Icon className="sp-doc-icon" strokeWidth={1.8} />
                  </span>
                  <div className="sp-doc-copy">
                    <h3 className="sp-doc-title">{docItem.title}</h3>
                    <p className="sp-doc-desc">{docItem.description}</p>
                  </div>
                  <span aria-hidden="true" className="sp-doc-bar" />
                </li>
              );
            })}
          </ul>

          <div className="sp-docs-note">
            <span aria-hidden="true" className="sp-docs-note-icon-wrap">
              <Info className="sp-docs-note-icon" strokeWidth={1.8} />
            </span>
            <span aria-hidden="true" className="sp-docs-note-divider" />
            <p className="sp-docs-note-text">
              <strong className="sp-docs-note-label">{SCHOLARSHIP_DOCUMENTS_DATA.noteLabel}</strong>{" "}
              {SCHOLARSHIP_DOCUMENTS_DATA.noteText}
            </p>
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section aria-labelledby="sp-faq-heading" className="sp-section sp-faq-sec">
        <div className="sp-container sp-faq-container">
          <div className="sp-sec-head">
            <span className="sp-sec-pill">{SCHOLARSHIP_FAQ_HEADER.pill}</span>
            <h2 id="sp-faq-heading" className="sp-sec-title">
              {SCHOLARSHIP_FAQ_HEADER.title}
            </h2>
          </div>

          <ScholarshipFaqAccordion items={SCHOLARSHIP_FAQS} />
        </div>
      </section>

      {/* 6. CTA BAND */}
      <section aria-labelledby="sp-cta-heading" className="sp-section sp-cta-sec">
        <div className="sp-container">
          <div className="sp-cta-band">
            <div aria-hidden="true" className="sp-cta-glow" />
            <div className="sp-cta-copy">
              <h2 id="sp-cta-heading" className="sp-cta-title">
                {SCHOLARSHIP_CTA_DATA.title}
              </h2>
              <p className="sp-cta-sub">
                Call{" "}
                <a href={SCHOLARSHIP_CTA_DATA.phoneHref} className="sp-cta-contact-link">
                  {SCHOLARSHIP_CTA_DATA.phoneDisplay}
                </a>{" "}
                or write to{" "}
                <a href={SCHOLARSHIP_CTA_DATA.emailHref} className="sp-cta-contact-link">
                  {SCHOLARSHIP_CTA_DATA.emailDisplay}
                </a>
              </p>
            </div>

            <ScholarshipModalTriggerButton className="sp-cta-yellow-btn">
              <span>{SCHOLARSHIP_CTA_DATA.buttonLabel}</span>
              <ArrowRight aria-hidden="true" size={18} strokeWidth={2.4} />
            </ScholarshipModalTriggerButton>
          </div>
        </div>
      </section>
    </div>
  );
}
