import {
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Globe,
  GraduationCap,
  Handshake,
  Landmark,
  Laptop,
  Layers,
  Megaphone,
  Plane,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

import { ApplyEnquiryDialog } from "@/features/home/components/apply-enquiry-dialog";
import { ScholarshipEligibilityCta } from "@/features/scholarships/components/scholarship-eligibility-cta";
import { buildScholarshipProgrammeContext } from "@/features/scholarships/programme-context";
import { cn } from "@/utils/cn";

import {
  type AccreditationVerificationStatus,
  resolveUniversityAccreditation,
} from "../data/accreditations";
import { formatInr, resolveProgramLevel } from "../data/sources-data";
import { buildSuggestedCourses } from "../data/suggested-courses";
import type {
  AboutProgramFeatureIcon,
  CourseDoctoralJourneySection,
  DegreeBenefitIcon,
  EligibilityRecord,
  PostDoctorateIcon,
  ResolvedCourseBundle,
} from "../types";
import "./course-bento-body.css";
import {
  CourseCareerOutcomesCard,
  CourseFeesAccordion,
  CourseFeesAccordionProvider,
  CourseFeesCollapsedOnly,
  CourseIntroDescription,
  CurriculumAccordion,
} from "./course-detail-accordions";
import { CourseSectionCard } from "./course-section-card";
import { CourseSuggestedCarousel } from "./course-suggested-carousel";
import { CourseTabBar, type CourseTabItem } from "./course-tab-bar";

interface CourseBentoBodyProps {
  bundle: ResolvedCourseBundle;
  idPrefix?: string;
  admissionSection?: ReactNode;
  faqSection?: ReactNode;
  extraSections?: ReactNode;
}

interface WhyItem {
  readonly key: string;
  readonly Icon: typeof Laptop;
  readonly title: string;
  readonly text?: string | undefined;
}

const HIGHLIGHT_ICONS: Record<string, typeof Laptop> = {
  laptop: Laptop,
  layers: Layers,
  calendar: Calendar,
  target: Target,
  globe: Globe,
  award: Award,
  users: Users,
  "trending-up": TrendingUp,
  "graduation-cap": GraduationCap,
};

const FALLBACK_WHY_ICONS = [Sparkles, Target, Calendar, Award] as const;

function getSpecializationIcon(name: string) {
  const lower = name.toLowerCase();
  if (/analytics|data|ai|tech|cyber|computer|quant/.test(lower)) return BarChart3;
  if (/finance|account|invest|bank|tax/.test(lower)) return Landmark;
  if (/leadership|strategy|management|hr|human|operations|logistics|supply/.test(lower)) {
    return Compass;
  }
  if (/marketing|brand|sales/.test(lower)) return Megaphone;
  if (/health|hospital/.test(lower)) return Briefcase;
  return Layers;
}

function renderAudienceOrCareerIcon(
  icon:
    | "briefcase"
    | "compass"
    | "rocket"
    | "graduation-cap"
    | "trending-up"
    | "sparkles"
    | "users"
    | "award"
    | undefined,
  className: string,
) {
  switch (icon) {
    case "compass":
      return <Compass className={className} strokeWidth={1.85} />;
    case "rocket":
      return <Rocket className={className} strokeWidth={1.85} />;
    case "graduation-cap":
      return <GraduationCap className={className} strokeWidth={1.85} />;
    case "trending-up":
      return <TrendingUp className={className} strokeWidth={1.85} />;
    case "sparkles":
      return <Sparkles className={className} strokeWidth={1.85} />;
    case "users":
      return <Users className={className} strokeWidth={1.85} />;
    case "award":
      return <Award className={className} strokeWidth={1.85} />;
    case "briefcase":
    default:
      return <Briefcase className={className} strokeWidth={1.85} />;
  }
}

function renderAboutFeatureIcon(icon: AboutProgramFeatureIcon) {
  switch (icon) {
    case "award":
      return <Award className="cb-about-feature-icon" strokeWidth={1.85} />;
    case "landmark":
      return <Landmark className="cb-about-feature-icon" strokeWidth={1.85} />;
    case "plane":
      return <Plane className="cb-about-feature-icon" strokeWidth={1.85} />;
    case "sparkles":
      return <Sparkles className="cb-about-feature-icon" strokeWidth={1.85} />;
    case "users":
    default:
      return <Users className="cb-about-feature-icon" strokeWidth={1.85} />;
  }
}

function renderDegreeBenefitIcon(icon: DegreeBenefitIcon) {
  switch (icon) {
    case "award":
      return <Award className="cb-degree-icon" strokeWidth={1.85} />;
    case "star":
      return <Star className="cb-degree-icon" strokeWidth={1.85} />;
    case "shield":
      return <ShieldCheck className="cb-degree-icon" strokeWidth={1.85} />;
    case "clock":
      return <Clock className="cb-degree-icon" strokeWidth={1.85} />;
    case "certificate":
    default:
      return <GraduationCap className="cb-degree-icon" strokeWidth={1.85} />;
  }
}

function renderPostDoctorateIcon(icon: PostDoctorateIcon) {
  switch (icon) {
    case "book":
      return <BookOpen className="cb-after-icon" strokeWidth={1.85} />;
    case "cap":
      return <GraduationCap className="cb-after-icon" strokeWidth={1.85} />;
    case "laptop":
      return <Laptop className="cb-after-icon" strokeWidth={1.85} />;
    case "shield":
      return <ShieldCheck className="cb-after-icon" strokeWidth={1.85} />;
    case "handshake":
      return <Handshake className="cb-after-icon" strokeWidth={1.85} />;
    case "award":
    default:
      return <Award className="cb-after-icon" strokeWidth={1.85} />;
  }
}

function getAccreditationStatusClass(status: AccreditationVerificationStatus): string {
  switch (status) {
    case "Accredited":
      return "is-accredited";
    case "Credential Service":
      return "is-credential";
    case "Institutional Member":
      return "is-member";
    case "Framework Alignment":
      return "is-framework";
    default:
      return "is-neutral";
  }
}

function parseHighlightItem(raw: string): { title: string; description?: string } {
  const trimmed = raw.trim();
  const colonIdx = trimmed.indexOf(": ");
  if (colonIdx > 0) {
    return {
      title: trimmed.slice(0, colonIdx).trim(),
      description: trimmed.slice(colonIdx + 2).trim(),
    };
  }
  const dashIdx = trimmed.indexOf(" — ");
  if (dashIdx > 0) {
    return {
      title: trimmed.slice(0, dashIdx).trim(),
      description: trimmed.slice(dashIdx + 3).trim(),
    };
  }
  return { title: trimmed };
}

function splitEligibilityClauses(raw: string): readonly string[] {
  const parts = raw
    .split(/\s*;\s*/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
  return parts.length > 0 ? parts : [raw.trim()];
}

function isVerifyNotice(text: string): boolean {
  return /not specified|verify with/i.test(text);
}

function buildEligibilityDisplay(eligibility: EligibilityRecord | undefined): readonly string[] {
  const bullets: string[] = [];

  if (eligibility) {
    const qualParts = splitEligibilityClauses(eligibility.minimumQualification);
    if (
      eligibility.minimumMarks &&
      !eligibility.minimumQualification
        .toLowerCase()
        .includes(eligibility.minimumMarks.toLowerCase())
    ) {
      qualParts.forEach((part, idx) => {
        if (idx === 0) {
          bullets.push(`${part} (${eligibility.minimumMarks})`);
        } else {
          bullets.push(part);
        }
      });
    } else {
      bullets.push(...qualParts);
    }

    if (
      eligibility.entranceExamRequirement &&
      !isVerifyNotice(eligibility.entranceExamRequirement)
    ) {
      bullets.push(...splitEligibilityClauses(eligibility.entranceExamRequirement));
    }

    if (
      eligibility.workExperienceRequirement &&
      !isVerifyNotice(eligibility.workExperienceRequirement)
    ) {
      bullets.push(...splitEligibilityClauses(eligibility.workExperienceRequirement));
    }

    if (eligibility.prerequisiteSubjects) {
      bullets.push(...splitEligibilityClauses(eligibility.prerequisiteSubjects));
    }

    if (eligibility.foreignEducationRequirement) {
      bullets.push(...splitEligibilityClauses(eligibility.foreignEducationRequirement));
    }

    if (eligibility.notes) {
      for (const note of eligibility.notes) {
        if (!isVerifyNotice(note)) {
          bullets.push(note);
        }
      }
    }
  }

  return Array.from(new Set(bullets.filter(Boolean)));
}

function ProgrammeDetailsCard({
  bundle,
  placementPrefix,
}: {
  readonly bundle: ResolvedCourseBundle;
  readonly placementPrefix: string;
}) {
  const { university, profile, program } = bundle;
  const shortDuration = program.duration.split("(")[0]?.trim() || program.duration;
  const modeValue =
    program.mode ??
    program.deliveryFormat ??
    (program.learningMode.split("(")[0]?.trim() || program.learningMode);
  const recognitionValue = (
    program.accreditation?.[0] ??
    profile.recognitionAndAccreditation[0] ??
    university.universityType ??
    ""
  ).trim();
  const resolvedLevel = resolveProgramLevel(program);
  const countryValue = university.country?.trim() ?? "";

  const detailRows = [
    { label: "Duration", value: shortDuration, Icon: Calendar },
    { label: "Learning Mode", value: modeValue, Icon: Laptop },
    { label: "Recognition", value: recognitionValue, Icon: Award },
    { label: "Level", value: resolvedLevel, Icon: GraduationCap },
    { label: "Country", value: countryValue, Icon: Globe },
  ].filter((row) => row.value.trim().length > 0);

  const scholarshipContext = buildScholarshipProgrammeContext(bundle);

  return (
    <div className="cb-details-card">
      <div className="cb-details-head">
        <h3 className="cb-details-title">Programme Details</h3>
      </div>

      <div className="cb-details-body">
        {detailRows.length > 0 ? (
          <dl className="cb-details-rows">
            {detailRows.map((row) => {
              const RowIcon = row.Icon;
              return (
                <div key={row.label} className="cb-details-row">
                  <div className="cb-details-row-left">
                    <RowIcon
                      aria-hidden="true"
                      size={18}
                      strokeWidth={1.85}
                      className="cb-details-row-icon"
                    />
                    <dt className="cb-details-row-label">{row.label}</dt>
                  </div>
                  <dd className="cb-details-row-value">{row.value}</dd>
                </div>
              );
            })}
          </dl>
        ) : null}

        <div className="cb-details-actions">
          <ApplyEnquiryDialog
            variant="apply"
            programShortName={program.shortCode}
            defaultUniversity={university.name}
            defaultCourse={program.name}
            universityId={university.id}
            courseId={program.id}
            placement={`${placementPrefix}_apply`}
            triggerLabel="Apply Now"
            triggerVariant="accent"
            showArrow
            triggerClassName="cb-details-btn-apply"
          />
        </div>

        <CourseFeesCollapsedOnly>
          <ScholarshipEligibilityCta
            programme={scholarshipContext}
            variant="compact"
            className="cb-details-sch"
          />
        </CourseFeesCollapsedOnly>
      </div>
    </div>
  );
}

export function CourseBentoStickyBar({ bundle }: { bundle: ResolvedCourseBundle }) {
  const { university, program } = bundle;

  return (
    <div className="cb-sticky-bar" role="region" aria-label="Course quick actions">
      <ApplyEnquiryDialog
        variant="apply"
        programShortName={program.shortCode}
        defaultUniversity={university.name}
        defaultCourse={program.name}
        universityId={university.id}
        courseId={program.id}
        placement="course_mobile_sticky_apply"
        triggerLabel="Apply Now"
        triggerVariant="accent"
        showArrow
        triggerClassName="cb-sticky-apply-btn"
      />
      <ApplyEnquiryDialog
        defaultUniversity={university.name}
        defaultCourse={program.name}
        universityId={university.id}
        courseId={program.id}
        placement="course_mobile_sticky_counsellor"
        triggerLabel=""
        triggerAriaLabel="Talk to a Counsellor"
        triggerVariant="outline"
        triggerLeadingIcon="headset"
        showArrow={false}
        triggerClassName="cb-sticky-counsellor-btn"
      />
    </div>
  );
}

function CourseDoctoralJourneyBlock({
  sectionId,
  journey,
}: {
  readonly sectionId: string;
  readonly journey: CourseDoctoralJourneySection;
}) {
  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
      className="cb-card cb-section-anchor"
    >
      <div className="cb-journey-head">
        <span aria-hidden="true" className="cb-degree-bar" />
        <h2 id={`${sectionId}-heading`} className="cb-journey-title">
          {journey.headingPrefix}
          <span className="cb-journey-title-highlight">{journey.headingHighlight}</span>
          {journey.headingSuffix}
        </h2>
      </div>

      <ol className="cb-journey-timeline">
        {journey.steps.map((step, index) => {
          const isLeft = index % 2 === 0;
          const isFirst = index === 0;
          const isLast = index === journey.steps.length - 1;
          return (
            <li
              key={step.stepNumber}
              className={cn("cb-journey-step", isLeft ? "is-left" : "is-right")}
            >
              <div className="cb-journey-axis" aria-hidden="true">
                {!isFirst ? <span className="cb-journey-line-top" /> : null}
                {!isLast ? <span className="cb-journey-line-bottom" /> : null}
                <span className="cb-journey-arm" />
                <span className="cb-journey-node">{step.stepNumber}</span>
              </div>

              <article className="cb-journey-card">
                <h3 className="cb-journey-card-title">
                  <span className="cb-journey-step-label">Step {step.stepNumber}: </span>
                  {step.title}
                </h3>
                <ul className="cb-journey-points">
                  {step.points.map((point) => (
                    <li key={point} className="cb-journey-point">
                      <CheckCircle2
                        aria-hidden="true"
                        size={16}
                        strokeWidth={2}
                        className="cb-journey-check"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function CourseBentoBody({
  bundle,
  idPrefix = "",
  admissionSection,
  faqSection,
  extraSections,
}: CourseBentoBodyProps) {
  const {
    university,
    program,
    specializations,
    curriculum,
    eligibility,
    admissions,
    faqs,
  } = bundle;

  const resolvedLevel = resolveProgramLevel(program);
  const isDoctorateProgram = resolvedLevel === "Doctorate";

  // Course introduction / overview text (metadata rows stay exclusively in Programme Details card)
  const programIntro = program.programIntro;
  const overviewText = (program.overviewText ?? program.overview)?.trim() || "";
  const hasTopIntro = Boolean(programIntro || overviewText);

  const aboutProgram = program.aboutProgram;
  const hasAboutProgram = Boolean(
    aboutProgram &&
      (aboutProgram.highlights.length > 0 || aboutProgram.features.length > 0),
  );

  // Why choose lines (omit generic fallback summary cards when a rich aboutProgram section is provided)
  const doctorateHighlights =
    isDoctorateProgram && !hasAboutProgram
      ? [
          program.mode,
          program.duration,
          university.country ? `Country: ${university.country}` : undefined,
        ].filter((item): item is string => Boolean(item))
      : [];
  const plainHighlights = (
    program.highlights.length > 0 ? program.highlights : doctorateHighlights
  ).filter((item) => item.trim().length > 0);

  const whyItems: readonly WhyItem[] =
    program.highlightCards && program.highlightCards.length > 0
      ? program.highlightCards
          .filter((card) => card.title.trim().length > 0)
          .map((card, idx) => ({
            key: `${card.title}-${idx}`,
            Icon:
              (card.icon ? HIGHLIGHT_ICONS[card.icon.trim().toLowerCase()] : undefined) ??
              FALLBACK_WHY_ICONS[idx % FALLBACK_WHY_ICONS.length]!,
            title: card.title.trim(),
            text: card.text.trim() || undefined,
          }))
      : plainHighlights.map((item, idx) => {
          const parsed = parseHighlightItem(item);
          return {
            key: `${item}-${idx}`,
            Icon: FALLBACK_WHY_ICONS[idx % FALLBACK_WHY_ICONS.length]!,
            title: parsed.title,
            text: parsed.description,
          };
        });
  const hasWhyChoose = whyItems.length > 0;

  const accreditationItems = program.accreditation ?? [];
  const hasSpecializations = specializations.length > 0;
  const hasEligibility = Boolean(
    eligibility || program.classSchedule || program.certificateAwarded,
  );
  const hasCurriculum = curriculum.length > 0;
  const hasAccreditation = accreditationItems.length > 0;
  const hasAdmissions = Boolean(admissions && (admissions.steps.length > 0 || admissions.overview));
  const hasFaqs = faqs.length > 0;

  const gstSuffix = program.tuitionSummaryText.includes("+ GST") ? " + GST" : "";
  const specTotalFees = specializations
    .map((spec) => spec.totalTuitionFee)
    .filter((fee): fee is number => typeof fee === "number" && fee > 0);

  const totalTuitionDisplay = (() => {
    if (program.tracks && program.tracks.length > 0) {
      const totals = program.tracks.map((track) => track.totalFee);
      const min = Math.min(...totals);
      const max = Math.max(...totals);
      const range = min === max ? formatInr(min) : `${formatInr(min)} – ${formatInr(max)}`;
      return `${range}${gstSuffix}`;
    }
    if (specTotalFees.length > 1) {
      const minSpec = Math.min(...specTotalFees);
      const maxSpec = Math.max(...specTotalFees);
      if (minSpec < maxSpec) {
        return `${formatInr(minSpec)} – ${formatInr(maxSpec)}${gstSuffix}`;
      }
    }
    if (program.verifiedTotalTuition !== undefined) {
      return `${formatInr(program.verifiedTotalTuition)}${gstSuffix}`;
    }
    return program.tuitionSummaryText.trim();
  })();
  const isTotalTuitionNumeric = Boolean(
    totalTuitionDisplay &&
      (totalTuitionDisplay.includes("₹") || /\d/.test(totalTuitionDisplay)),
  );

  const hasFeeData = Boolean(totalTuitionDisplay);
  const scholarshipContext = buildScholarshipProgrammeContext(bundle);

  const targetAudience = program.targetAudience ?? [];
  const hasTargetAudience = targetAudience.length > 0;
  const targetAudienceHeading =
    program.targetAudienceTitle?.trim() || "Who should pursue doctoral studies?";
  const degreeHighlight = program.degreeHighlight;
  const hasDegreeHighlight = Boolean(degreeHighlight && degreeHighlight.benefits.length > 0);
  const postDoctorateOutcomes = program.postDoctorateOutcomes;
  const hasPostDoctorateOutcomes = Boolean(
    postDoctorateOutcomes && postDoctorateOutcomes.items.length > 0,
  );
  const doctoralJourney = program.doctoralJourney;
  const hasDoctoralJourney = Boolean(doctoralJourney && doctoralJourney.steps.length > 0);
  const careerOutcomesSection = program.careerOutcomesSection;
  const hasCareerOutcomesSection = Boolean(
    careerOutcomesSection && careerOutcomesSection.items.length > 0,
  );
  const careerOpportunitiesSection = program.careerOpportunitiesSection;
  const hasCareerOpportunities = Boolean(
    careerOpportunitiesSection && careerOpportunitiesSection.items.length > 0,
  );

  const overviewId = `${idPrefix}overview`;
  const aboutProgramId = `${idPrefix}about-programme`;
  const specializationsId = `${idPrefix}specializations`;
  const journeyId = `${idPrefix}doctoral-journey`;
  const careerOutcomesId = `${idPrefix}career-outcomes`;
  const careerOpportunitiesId = `${idPrefix}career-opportunities`;
  const audienceId = `${idPrefix}who-should-pursue`;
  const degreeId = `${idPrefix}degree-recognition`;
  const afterDoctorateId = `${idPrefix}after-doctorate`;
  const feesId = `${idPrefix}fees`;
  const accreditationId = `${idPrefix}accreditation`;
  const eligibilityId = `${idPrefix}eligibility`;
  const curriculumId = `${idPrefix}curriculum`;
  const admissionId = `${idPrefix}admission`;
  const faqsId = `${idPrefix}faqs`;

  const tabs: readonly CourseTabItem[] = [
    { id: overviewId, label: "Overview", icon: "overview" },
    ...(hasSpecializations
      ? [{ id: specializationsId, label: "Specialisations", icon: "specializations" as const }]
      : []),
    ...(hasAccreditation
      ? [{ id: accreditationId, label: "Accreditation", icon: "accreditation" as const }]
      : []),
    ...(hasEligibility
      ? [{ id: eligibilityId, label: "Eligibility", icon: "eligibility" as const }]
      : []),
    ...(hasCurriculum
      ? [{ id: curriculumId, label: "Curriculum", icon: "curriculum" as const }]
      : []),
    ...(hasAdmissions
      ? [{ id: admissionId, label: "Admission", icon: "admission" as const }]
      : []),
    ...(hasFeeData ? [{ id: feesId, label: "Fees", icon: "fees" as const }] : []),
    ...(hasFaqs ? [{ id: faqsId, label: "FAQs", icon: "faqs" as const }] : []),
  ];

  const eligibilityBullets = buildEligibilityDisplay(eligibility);
  const primaryQualification = eligibilityBullets[0];
  const extraEligibilityBullets = eligibilityBullets.slice(1);
  const suggestedCourses = buildSuggestedCourses(bundle);
  const suggestedHeading = `Explore More ${resolvedLevel} Programmes`;

  return (
    <div className="cb-root">
      <CourseTabBar tabs={tabs} initialTabId={overviewId} />

      <div className="cb-body-shell">
        <CourseFeesAccordionProvider>
          <div className="cb-layout-grid">
          {/* LEFT: Course introduction followed directly by Why Choose This Programme */}
          <div className="cb-main-col">
            {/* 1) Top Course Introduction / Description (when present; no duplicate Programme Overview metadata) */}
            {programIntro ? (
              <section
                id={overviewId}
                aria-labelledby={`${overviewId}-heading`}
                className="cb-card cb-intro-section cb-section-anchor"
              >
                <h2 id={`${overviewId}-heading`} className="cb-intro-title">
                  {programIntro.headingPrefix ? `${programIntro.headingPrefix.trimEnd()} ` : null}
                  <span
                    className={cn(
                      "cb-intro-highlight",
                      programIntro.highlightTone === "blue" && "is-blue",
                    )}
                  >
                    {programIntro.headingHighlight}
                  </span>
                  {programIntro.headingSuffix?.trim()
                    ? ` ${programIntro.headingSuffix.trimStart()}`
                    : null}
                </h2>
                {programIntro.expandableDescription ? (
                  <CourseIntroDescription
                    panelId={`${overviewId}-intro-desc`}
                    description={programIntro.description}
                  />
                ) : (
                  <p className="cb-intro-desc">{programIntro.description}</p>
                )}
                {programIntro.stats && programIntro.stats.length > 0 ? (
                  <ul className="cb-intro-stats" aria-label="Programme key facts">
                    {programIntro.stats.map((stat) => (
                      <li key={stat} className="cb-intro-stat-pill">
                        {stat}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ) : overviewText ? (
              <section
                id={overviewId}
                aria-label="Course introduction"
                className="cb-card cb-intro-section cb-section-anchor"
              >
                <p className="cb-overview-text">{overviewText}</p>
              </section>
            ) : null}

            {/* 2) Why Choose This Programme? */}
            {hasWhyChoose ? (
              <CourseSectionCard
                id={hasTopIntro ? undefined : overviewId}
                headingId={`${overviewId}-why-heading`}
                title="Why Choose This Programme?"
              >
                <ul className={cn("cb-why-grid", whyItems.length === 6 && "is-cols-3")}>
                  {whyItems.map((item) => {
                    const ItemIcon = item.Icon;
                    return (
                      <li key={item.key} className="cb-why-card">
                        <span aria-hidden="true" className="cb-why-icon-tile">
                          <ItemIcon className="cb-why-icon" strokeWidth={1.85} />
                        </span>
                        <div className="cb-why-copy">
                          <h3 className="cb-why-title">{item.title}</h3>
                          {item.text ? <p className="cb-why-text">{item.text}</p> : null}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </CourseSectionCard>
            ) : !hasTopIntro ? (
              <div id={overviewId} aria-hidden="true" className="cb-section-anchor" />
            ) : null}

            {/* Mobile only: Programme Details card */}
            <div className="cb-mobile-details-slot">
              <ProgrammeDetailsCard
                bundle={bundle}
                placementPrefix="course_mobile_details_card"
              />
            </div>

            {/* 2b) Dedicated About Programme Section (e.g. Paris School of Business) */}
            {hasAboutProgram && aboutProgram ? (
              <section
                id={aboutProgramId}
                aria-labelledby={`${aboutProgramId}-heading`}
                className="cb-card cb-about-section cb-section-anchor"
              >
                <div className="cb-about-grid">
                  <div className="cb-about-main">
                    <div className="cb-about-head">
                      <span aria-hidden="true" className="cb-about-bar" />
                      <h2 id={`${aboutProgramId}-heading`} className="cb-about-title">
                        {aboutProgram.headingPrefix ?? ""}
                        <span className="cb-about-title-highlight">
                          {aboutProgram.headingHighlight}
                        </span>
                        {aboutProgram.headingSuffix ?? ""}
                      </h2>
                    </div>

                    {aboutProgram.highlights.length > 0 ? (
                      <dl className="cb-about-stats">
                        {aboutProgram.highlights.map((stat) => (
                          <div key={stat.value} className="cb-about-stat">
                            <dt className="cb-about-stat-value">{stat.value}</dt>
                            <dd className="cb-about-stat-label">{stat.label}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}

                    {aboutProgram.features.length > 0 ? (
                      <ul className="cb-about-features">
                        {aboutProgram.features.map((feature) => (
                          <li key={feature.title} className="cb-about-feature">
                            <span aria-hidden="true" className="cb-about-feature-icon-tile">
                              {renderAboutFeatureIcon(feature.icon)}
                            </span>
                            <div className="cb-about-feature-copy">
                              <h3 className="cb-about-feature-title">{feature.title}:</h3>
                              <p className="cb-about-feature-desc">{feature.description}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>

                  <div className="cb-about-media-col">
                    <div className="cb-about-photo-frame">
                      <Image
                        src={aboutProgram.image}
                        alt={aboutProgram.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 300px, (min-width: 768px) 38vw, 100vw"
                        className="cb-about-photo"
                      />
                    </div>
                  </div>
                </div>
              </section>
            ) : null}

            {/* Place Learning Journey directly after About Programme when About Programme is present */}
            {hasAboutProgram && hasDoctoralJourney && doctoralJourney ? (
              <CourseDoctoralJourneyBlock sectionId={journeyId} journey={doctoralJourney} />
            ) : null}

            {/* 3) Specializations */}
            {hasSpecializations ? (
              <CourseSectionCard
                id={specializationsId}
                headingId={`${specializationsId}-heading`}
                title="Specialisations"
              >
                <ul className="cb-spec-pills">
                  {specializations.map((spec) => {
                    const SpecIcon = getSpecializationIcon(spec.name);
                    return (
                      <li key={spec.id} className="cb-spec-item">
                        <ApplyEnquiryDialog
                          variant="apply"
                          programShortName={spec.name}
                          defaultUniversity={university.name}
                          defaultCourse={`${program.name} — ${spec.name}`}
                          universityId={university.id}
                          courseId={program.id}
                          placement={`course_specialization_${spec.id}`}
                          title={`${spec.name} — ${program.shortCode}`}
                          description={
                            spec.summary ||
                            `Share your details to explore the ${spec.name} specialization at ${university.name}.`
                          }
                          triggerAriaLabel={`Explore or apply for ${spec.name} specialization`}
                          triggerClassName="cb-spec-pill"
                          customTrigger={
                            <>
                              <span aria-hidden="true" className="cb-spec-icon-wrap">
                                <SpecIcon className="cb-spec-icon" strokeWidth={1.9} />
                              </span>
                              <span className="cb-spec-name">{spec.name}</span>
                              <ChevronRight
                                aria-hidden="true"
                                size={16}
                                strokeWidth={2.2}
                                className="cb-spec-arrow"
                              />
                            </>
                          }
                        />
                      </li>
                    );
                  })}
                </ul>
              </CourseSectionCard>
            ) : null}

            {/* 3a-0) Doctoral Learning Journey (e.g. Edgewood DBA 4-stage timeline after Specializations) */}
            {!hasAboutProgram && hasDoctoralJourney && doctoralJourney ? (
              <CourseDoctoralJourneyBlock sectionId={journeyId} journey={doctoralJourney} />
            ) : null}

            {/* 3b) Who should pursue doctoral studies? */}
            {hasTargetAudience ? (
              <CourseSectionCard
                id={audienceId}
                headingId={`${audienceId}-heading`}
                title={targetAudienceHeading}
              >
                <ul className="cb-aud-grid">
                  {targetAudience.map((card) => (
                    <li
                      key={card.title}
                      className={cn("cb-aud-card", !card.image && "is-icon-only")}
                    >
                      {card.image ? (
                        <div className="cb-aud-photo-wrap">
                          <Image
                            src={card.image}
                            alt={card.alt || card.title}
                            fill
                            sizes="(min-width: 1024px) 244px, (min-width: 640px) 46vw, 100vw"
                            className="cb-aud-img"
                          />
                        </div>
                      ) : null}
                      <div className="cb-aud-body">
                        {card.image ? (
                          <span aria-hidden="true" className="cb-aud-accent" />
                        ) : (
                          <span aria-hidden="true" className="cb-aud-icon-tile">
                            {renderAudienceOrCareerIcon(card.icon, "cb-aud-icon")}
                          </span>
                        )}
                        <h3 className="cb-aud-title">{card.title}</h3>
                        <p className="cb-aud-desc">{card.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </CourseSectionCard>
            ) : null}

            {/* 3c) Earn a Prestigious DBA Degree (Certificate & Recognition) */}
            {hasDegreeHighlight && degreeHighlight ? (
              <section
                id={degreeId}
                aria-labelledby={`${degreeId}-heading`}
                className="cb-card cb-section-anchor"
              >
                <div
                  className={cn(
                    "cb-degree-box",
                    degreeHighlight.splitLayout === "55-45" && "is-split-55-45",
                    degreeHighlight.splitLayout === "50-50" && "is-split-50-50",
                    degreeHighlight.variant === "clean-white" && "is-clean-white",
                    degreeHighlight.highlightTone === "blue" && "is-highlight-blue",
                    degreeHighlight.iconShape === "circle" && "is-icon-circle",
                  )}
                >
                  <div className="cb-degree-head">
                    <span aria-hidden="true" className="cb-degree-bar" />
                    <h2 id={`${degreeId}-heading`} className="cb-degree-title">
                      {degreeHighlight.headingPrefix}
                      <span className="cb-degree-title-highlight">
                        {degreeHighlight.headingHighlight}
                      </span>
                      {degreeHighlight.headingSuffix}
                    </h2>
                  </div>

                  <div className="cb-degree-grid">
                    <ul className="cb-degree-benefits">
                      {degreeHighlight.benefits.map((benefit) => (
                        <li key={benefit.title} className="cb-degree-benefit">
                          <span aria-hidden="true" className="cb-degree-icon-tile">
                            {renderDegreeBenefitIcon(benefit.icon)}
                          </span>
                          <div className="cb-degree-benefit-copy">
                            <h3 className="cb-degree-benefit-title">{benefit.title}</h3>
                            <p className="cb-degree-benefit-desc">{benefit.description}</p>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <div className="cb-degree-cert-col">
                      <figure className="cb-degree-cert-figure">
                        <div className="cb-degree-cert-frame">
                          <Image
                            src={degreeHighlight.certificateImage}
                            alt={degreeHighlight.certificateAlt}
                            width={640}
                            height={460}
                            sizes="(max-width: 768px) 100vw, 480px"
                            className="cb-degree-cert-img"
                          />
                        </div>
                        {degreeHighlight.certificateCaption ? (
                          <figcaption className="cb-degree-cert-caption">
                            {degreeHighlight.certificateCaption}
                          </figcaption>
                        ) : null}
                      </figure>
                    </div>
                  </div>
                </div>
              </section>
            ) : null}

            {/* 3d) What Happens After You Earn Your Doctorate? */}
            {hasPostDoctorateOutcomes && postDoctorateOutcomes ? (
              <section
                id={afterDoctorateId}
                aria-labelledby={`${afterDoctorateId}-heading`}
                className="cb-card cb-section-anchor"
              >
                <div
                  className={cn(
                    "cb-after-head",
                    postDoctorateOutcomes.highlightTone === "blue" && "is-highlight-blue",
                  )}
                >
                  <span aria-hidden="true" className="cb-degree-bar" />
                  <h2 id={`${afterDoctorateId}-heading`} className="cb-degree-title">
                    {postDoctorateOutcomes.headingPrefix}
                    <span className="cb-degree-title-highlight">
                      {postDoctorateOutcomes.headingHighlight}
                    </span>
                    {postDoctorateOutcomes.headingSuffix}
                  </h2>
                </div>

                <ul className="cb-after-grid">
                  {postDoctorateOutcomes.items.map((item) => (
                    <li key={item.text} className="cb-after-card">
                      <span aria-hidden="true" className="cb-after-circle">
                        {renderPostDoctorateIcon(item.icon)}
                      </span>
                      <p className="cb-after-text">{item.text}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {/* 3e) Career Outcomes (Edgewood DBA expandable card) */}
            {hasCareerOutcomesSection && careerOutcomesSection ? (
              <section
                id={careerOutcomesId}
                aria-labelledby={`${careerOutcomesId}-heading`}
                className="cb-card cb-section-anchor"
              >
                <CourseCareerOutcomesCard
                  headingId={`${careerOutcomesId}-heading`}
                  panelId={`${careerOutcomesId}-panel`}
                  outcomes={careerOutcomesSection}
                />
              </section>
            ) : null}

            {/* 3f) Career Opportunities Grid (e.g. LSMT Online DBA) */}
            {hasCareerOpportunities && careerOpportunitiesSection ? (
              <section
                id={careerOpportunitiesId}
                aria-labelledby={`${careerOpportunitiesId}-heading`}
                className="cb-card cb-section-anchor"
              >
                <div className="cb-after-head is-highlight-blue">
                  <span aria-hidden="true" className="cb-degree-bar" />
                  <h2 id={`${careerOpportunitiesId}-heading`} className="cb-degree-title">
                    {careerOpportunitiesSection.headingPrefix ?? ""}
                    <span className="cb-degree-title-highlight">
                      {careerOpportunitiesSection.headingHighlight}
                    </span>
                    {careerOpportunitiesSection.headingSuffix ?? ""}
                  </h2>
                </div>

                <ul className="cb-career-grid">
                  {careerOpportunitiesSection.items.map((item) => (
                    <li key={item.title} className="cb-career-card">
                      <span aria-hidden="true" className="cb-career-icon-tile">
                        {renderAudienceOrCareerIcon(item.icon, "cb-career-icon")}
                      </span>
                      <div className="cb-career-copy">
                        <h3 className="cb-career-title">{item.title}</h3>
                        <p className="cb-career-desc">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {/* 4) Accreditation & Recognition */}
            {hasAccreditation ? (
              <CourseSectionCard
                id={accreditationId}
                headingId={`${accreditationId}-heading`}
                title="Accreditation & Recognition"
              >
                <ul className="cb-acc-grid">
                  {accreditationItems.map((item) => {
                    const meta = resolveUniversityAccreditation(university.slug, item);
                    const statusClass = getAccreditationStatusClass(meta.verificationStatus);
                    const logoAssets =
                      meta.officialLogos && meta.officialLogos.length > 0
                        ? meta.officialLogos
                        : meta.officialLogo?.trim()
                          ? [{ src: meta.officialLogo.trim(), alt: `${meta.fullTitle} (${item}) logo` }]
                          : [];

                    return (
                      <li key={item} className="cb-acc-card">
                        <div className="cb-acc-logo-box">
                          {logoAssets.length > 1 ? (
                            <div className="cb-acc-logo-pair">
                              {logoAssets.map((asset) => (
                                <span key={asset.src} className="cb-acc-logo-slot">
                                  <Image
                                    src={asset.src}
                                    alt={asset.alt}
                                    fill
                                    loading="lazy"
                                    sizes="100px"
                                    className="cb-acc-logo-img"
                                  />
                                </span>
                              ))}
                            </div>
                          ) : logoAssets[0] ? (
                            <span className="cb-acc-logo-single">
                              <Image
                                src={logoAssets[0].src}
                                alt={logoAssets[0].alt}
                                fill
                                loading="lazy"
                                sizes="140px"
                                className="cb-acc-logo-img"
                              />
                            </span>
                          ) : (
                            <span className="cb-acc-shortword">{meta.shortWordmark}</span>
                          )}
                        </div>
                        <div className="cb-acc-copy">
                          <span className="cb-acc-name">{item}</span>
                          <span className={cn("cb-acc-status", statusClass)}>
                            {meta.verificationStatus}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </CourseSectionCard>
            ) : null}

            {/* 5) Eligibility */}
            {hasEligibility ? (
              <CourseSectionCard
                id={eligibilityId}
                headingId={`${eligibilityId}-heading`}
                title="Eligibility"
              >
                <div className="cb-elig-content">
                  {primaryQualification ? (
                    <div className="cb-elig-lead-row">
                      <span aria-hidden="true" className="cb-elig-check">
                        <Check size={14} strokeWidth={2.6} />
                      </span>
                      <p className="cb-elig-main-text">{primaryQualification}</p>
                    </div>
                  ) : null}

                  {extraEligibilityBullets.length > 0 ? (
                    <ul className="cb-elig-extra-list">
                      {extraEligibilityBullets.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}

                  <div className="cb-elig-link-wrap">
                    <ApplyEnquiryDialog
                      variant="counsellor"
                      programShortName={program.shortCode}
                      defaultUniversity={university.name}
                      defaultCourse={program.name}
                      universityId={university.id}
                      courseId={program.id}
                      placement="course_eligibility_helper"
                      triggerLabel="Not sure you qualify? Ask a counsellor"
                      triggerVariant="link"
                      showArrow
                      triggerClassName="cb-elig-ask-link"
                      title={`Check Eligibility — ${program.shortCode}`}
                      description={`Share your details and an advisor will verify your eligibility for ${program.name} at ${university.name}.`}
                    />
                  </div>
                </div>
              </CourseSectionCard>
            ) : null}

            {/* 6) Curriculum */}
            {hasCurriculum ? (
              <CourseSectionCard
                id={curriculumId}
                headingId={`${curriculumId}-heading`}
                title="Curriculum"
              >
                <CurriculumAccordion
                  curriculum={curriculum}
                  fallbackNote={program.curriculumStatusNote ?? program.officialBrochureNote}
                />
              </CourseSectionCard>
            ) : null}

            {/* 7) Admission process */}
            {admissionSection}

            {/* 8) Fees & Tuition (immediately before FAQs) */}
            {hasFeeData ? (
              <section
                id={feesId}
                aria-labelledby={`${feesId}-heading`}
                className="cb-card cb-section-anchor cb-fee-section"
              >
                <CourseFeesAccordion
                  headingId={`${feesId}-heading`}
                  panelId={`${feesId}-panel`}
                  title="Fees & Tuition"
                  totalTuitionDisplay={totalTuitionDisplay}
                  strikeTuition={isTotalTuitionNumeric}
                  scholarshipProgramme={scholarshipContext}
                />
              </section>
            ) : null}

            {/* 9) FAQs */}
            {faqSection ?? extraSections}
          </div>

          {/* RIGHT: Sticky Programme Details card (desktop >= 1024px) */}
          <aside aria-label="Programme details and actions" className="cb-side-col">
            <div className="cb-side-sticky">
              <ProgrammeDetailsCard bundle={bundle} placementPrefix="course_sidebar" />
            </div>
          </aside>
          </div>
        </CourseFeesAccordionProvider>

        {/* Full-width Suggested Courses Carousel below Fees & Programme Details */}
        <CourseSuggestedCarousel
          heading={suggestedHeading}
          subtitle="Discover similar programmes from other universities on CollegeAll."
          items={suggestedCourses}
        />
      </div>
    </div>
  );
}
