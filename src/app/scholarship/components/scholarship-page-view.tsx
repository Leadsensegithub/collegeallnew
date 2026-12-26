import {
  ArrowRight,
  Award,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  GraduationCap,
  Heart,
  HeartHandshake,
  PhoneCall,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  University,
} from "lucide-react";

import { ScholarshipHeroSvg } from "./scholarship-hero-illustration";
import {
  ScholarshipCardLearnMoreButton,
  ScholarshipFaqAccordion,
  ScholarshipModalTriggerButton,
  ScholarshipProcessScrollButton,
  ScholarshipQuickCheckCard,
} from "./scholarship-interactive";
import {
  SCHOLARSHIP_CATEGORIES,
  SCHOLARSHIP_CATEGORIES_HEADER,
  SCHOLARSHIP_CTA_DATA,
  SCHOLARSHIP_DOCUMENTS_DATA,
  SCHOLARSHIP_FAQ_HEADER,
  SCHOLARSHIP_FAQS,
  SCHOLARSHIP_HERO_DATA,
  SCHOLARSHIP_HERO_STRIP,
  SCHOLARSHIP_PROCESS_HEADER,
  SCHOLARSHIP_PROCESS_STEPS,
  type ScholarshipCategoryAccent,
} from "./scholarship-page-data";
import "./scholarship-page.css";

const CATEGORY_ICONS: Record<ScholarshipCategoryAccent, typeof Award> = {
  blue: Award,
  red: HeartHandshake,
  amber: CalendarClock,
  green: ShieldCheck,
};

const STRIP_ICONS = {
  "quick-check": Clock,
  "counsellor-call": PhoneCall,
  "admission-support": GraduationCap,
} as const;

const PROCESS_ICONS = [FileText, PhoneCall, SearchCheck, University, Award] as const;

export function ScholarshipPageView() {
  return (
    <div className="sp-page">
      {/* 1. HERO SECTION */}
      <section aria-labelledby="sp-hero-heading" className="sp-hero">
        <div aria-hidden="true" className="sp-hero-dots" />
        <div aria-hidden="true" className="sp-hero-yellow-orb" />

        <div className="sp-container sp-hero-grid">
          {/* Left Copy */}
          <div className="sp-hero-left">
            <span className="sp-hero-pill">
              <GraduationCap aria-hidden="true" size={16} strokeWidth={2.2} />
              <span>{SCHOLARSHIP_HERO_DATA.pill}</span>
            </span>

            <h1 id="sp-hero-heading" className="sp-hero-title">
              {SCHOLARSHIP_HERO_DATA.titlePrefix}
              <span className="sp-hero-title-accent">{SCHOLARSHIP_HERO_DATA.titleHighlight}</span>
            </h1>

            <p className="sp-hero-desc">{SCHOLARSHIP_HERO_DATA.description}</p>

            <div className="sp-hero-actions">
              <ScholarshipModalTriggerButton className="sp-btn-primary">
                <span>{SCHOLARSHIP_HERO_DATA.primaryCtaLabel}</span>
                <ArrowRight aria-hidden="true" size={17} strokeWidth={2.3} />
              </ScholarshipModalTriggerButton>

              <ScholarshipProcessScrollButton targetId="process" className="sp-btn-outline">
                {SCHOLARSHIP_HERO_DATA.secondaryCtaLabel}
              </ScholarshipProcessScrollButton>
            </div>

            <ul className="sp-hero-ticks">
              {SCHOLARSHIP_HERO_DATA.ticks.map((tick) => (
                <li key={tick} className="sp-hero-tick-item">
                  <span aria-hidden="true" className="sp-hero-tick-dot">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>{tick}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Blue Illustration Panel */}
          <div className="sp-hero-right">
            <div className="sp-hero-visual-panel">
              <ScholarshipHeroSvg />

              <div aria-hidden="true" className="sp-hero-chip sp-hero-chip-top">
                <span className="sp-hero-chip-badge is-green">
                  <Check size={13} strokeWidth={3} />
                </span>
                <span>Eligibility checked</span>
              </div>

              <div aria-hidden="true" className="sp-hero-chip sp-hero-chip-bottom">
                <span className="sp-hero-chip-badge is-red">
                  <Heart size={13} strokeWidth={2.4} fill="currentColor" />
                </span>
                <span>Counsellor support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Bottom Overlapping Strip */}
      <div className="sp-container sp-strip-wrap">
        <div className="sp-hero-strip">
          {SCHOLARSHIP_HERO_STRIP.map((item) => {
            const Icon = STRIP_ICONS[item.id];
            return (
              <div key={item.id} className="sp-strip-item">
                <span aria-hidden="true" className="sp-strip-icon">
                  <Icon size={20} strokeWidth={2.1} />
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

      {/* 2. WHO CAN APPLY */}
      <section aria-labelledby="sp-categories-heading" className="sp-section sp-categories-sec">
        <div className="sp-container">
          <div className="sp-sec-head">
            <span className="sp-sec-pill">{SCHOLARSHIP_CATEGORIES_HEADER.pill}</span>
            <h2 id="sp-categories-heading" className="sp-sec-title">
              {SCHOLARSHIP_CATEGORIES_HEADER.title}
            </h2>
            <p className="sp-sec-sub">{SCHOLARSHIP_CATEGORIES_HEADER.subtitle}</p>
          </div>

          <div className="sp-categories-grid">
            {SCHOLARSHIP_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.accent];
              return (
                <article
                  key={category.id}
                  data-accent={category.accent}
                  className="sp-cat-card"
                >
                  <div aria-hidden="true" className="sp-cat-topbar" />
                  <div className="sp-cat-body">
                    <span aria-hidden="true" className="sp-cat-icon">
                      <Icon size={22} strokeWidth={2} />
                    </span>
                    <h3 className="sp-cat-title">{category.title}</h3>
                    <p className="sp-cat-desc">{category.description}</p>
                    <ScholarshipCardLearnMoreButton
                      label={category.ctaLabel}
                      className="sp-cat-link"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. THE PROCESS */}
      <section id="process" aria-labelledby="sp-process-heading" className="sp-section sp-process-sec">
        <div className="sp-container">
          <div className="sp-sec-head">
            <span className="sp-sec-pill is-blue">
              <Sparkles aria-hidden="true" size={13} strokeWidth={2.2} />
              <span>STEP BY STEP</span>
            </span>
            <h2 id="sp-process-heading" className="sp-sec-title">
              {SCHOLARSHIP_PROCESS_HEADER.title}
            </h2>
            <p className="sp-sec-sub">{SCHOLARSHIP_PROCESS_HEADER.subtitle}</p>
          </div>

          <ol className="sp-process-track">
            {SCHOLARSHIP_PROCESS_STEPS.map((step, index) => {
              const Icon = PROCESS_ICONS[index] ?? ClipboardCheck;
              const isLast = index === SCHOLARSHIP_PROCESS_STEPS.length - 1;
              return (
                <li key={step.number} className="sp-process-slot">
                  <article className={step.isFinal ? "sp-step-card is-final" : "sp-step-card"}>
                    <span aria-hidden="true" className="sp-step-num">
                      {step.number}
                    </span>
                    <span aria-hidden="true" className="sp-step-icon">
                      <Icon size={22} strokeWidth={2} />
                    </span>
                    <div className="sp-step-copy">
                      <h3 className="sp-step-title">{step.title}</h3>
                      <p className="sp-step-desc">{step.description}</p>
                    </div>
                  </article>
                  {!isLast ? (
                    <span aria-hidden="true" className="sp-step-arrow">
                      <ArrowRight size={16} strokeWidth={2.4} />
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 4. DOCUMENTS + QUICK FORM */}
      <section aria-labelledby="sp-docs-heading" className="sp-section sp-docs-sec">
        <div className="sp-container sp-docs-grid">
          <div className="sp-docs-left">
            <span className="sp-sec-pill">{SCHOLARSHIP_DOCUMENTS_DATA.pill}</span>
            <h2 id="sp-docs-heading" className="sp-sec-title is-left">
              {SCHOLARSHIP_DOCUMENTS_DATA.title}
            </h2>
            <p className="sp-sec-sub is-left">{SCHOLARSHIP_DOCUMENTS_DATA.subtitle}</p>

            <ul className="sp-docs-list">
              {SCHOLARSHIP_DOCUMENTS_DATA.items.map((docItem) => (
                <li key={docItem} className="sp-docs-item">
                  <span aria-hidden="true" className="sp-docs-check">
                    <CheckCircle2 size={18} strokeWidth={2.2} />
                  </span>
                  <span className="sp-docs-text">{docItem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sp-docs-right">
            <ScholarshipQuickCheckCard />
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
