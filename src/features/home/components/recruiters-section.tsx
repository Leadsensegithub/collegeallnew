import {
  Briefcase,
  Building2,
  Cog,
  Compass,
  Factory,
  GraduationCap,
  Handshake,
  HeartPulse,
  Landmark,
  Laptop,
  ShoppingBag,
  Trophy,
  Truck,
  Users,
} from "lucide-react";
import Image from "next/image";

import { cn } from "@/utils/cn";

import {
  RECRUITERS_SECTION_DATA,
  type RecruiterBandData,
  type RecruiterLogoItem,
  type RecruiterSectorIcon,
  type RecruiterStatIcon,
  type RecruitersSectionData,
} from "../data/recruiters";
import { LogoMarquee, type LogoMarqueeRowSetting } from "./logo-marquee";
import "./recruiters-section.css";

interface RecruitersSectionProps {
  readonly data?: RecruitersSectionData;
}

type BandVariant = "top" | "leading" | "industry";

interface BandDefinition {
  readonly variant: BandVariant;
  readonly band: RecruiterBandData;
  readonly rows: number;
  readonly rowSettings: readonly LogoMarqueeRowSetting[];
}

function renderStatIcon(icon: RecruiterStatIcon) {
  switch (icon) {
    case "briefcase":
      return <Briefcase className="hp-rec-stat-icon" strokeWidth={1.8} />;
    case "people":
      return <Users className="hp-rec-stat-icon" strokeWidth={1.8} />;
    case "collab":
    default:
      return <Handshake className="hp-rec-stat-icon" strokeWidth={1.8} />;
  }
}

function renderBandIcon(variant: BandVariant) {
  switch (variant) {
    case "top":
      return <Trophy className="hp-rec-band-icon" strokeWidth={2} />;
    case "leading":
      return <Users className="hp-rec-band-icon" strokeWidth={2} />;
    case "industry":
    default:
      return <Cog className="hp-rec-band-icon" strokeWidth={2} />;
  }
}

function renderSectorIcon(icon: RecruiterSectorIcon) {
  switch (icon) {
    case "technology":
      return <Laptop className="hp-rec-sector-chip-icon" strokeWidth={2} />;
    case "consulting":
      return <Compass className="hp-rec-sector-chip-icon" strokeWidth={2} />;
    case "banking":
      return <Landmark className="hp-rec-sector-chip-icon" strokeWidth={2} />;
    case "healthcare":
      return <HeartPulse className="hp-rec-sector-chip-icon" strokeWidth={2} />;
    case "retail":
      return <ShoppingBag className="hp-rec-sector-chip-icon" strokeWidth={2} />;
    case "manufacturing":
      return <Factory className="hp-rec-sector-chip-icon" strokeWidth={2} />;
    case "education":
      return <GraduationCap className="hp-rec-sector-chip-icon" strokeWidth={2} />;
    case "logistics":
    default:
      return <Truck className="hp-rec-sector-chip-icon" strokeWidth={2} />;
  }
}

function AccessibleCompanyList({
  headingId,
  title,
  items,
}: {
  readonly headingId: string;
  readonly title: string;
  readonly items: readonly RecruiterLogoItem[];
}) {
  return (
    <div className="sr-only">
      <h3 id={headingId}>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item.name}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Home page "Our Recruiters & Hiring Partners" section featuring dynamic
 * multi-row pure-CSS logo marquees, headline stats card, sector chips, and CTA.
 */
export function RecruitersSection({
  data = RECRUITERS_SECTION_DATA,
}: RecruitersSectionProps) {
  const {
    stats,
    topRecruiters,
    leadingRecruiters,
    industryPartners,
    sectors,
  } = data;

  const visibleStats = stats.filter(
    (item) => item.value.trim().length > 0 && item.label.trim().length > 0,
  );

  const bands: readonly BandDefinition[] = [
    ...(topRecruiters.length > 0
      ? [
          {
            variant: "top" as const,
            band: {
              id: "top-recruiters",
              titleLineOne: "Top",
              titleLineTwo: "Recruiters",
              pillValue: "60+",
              pillLabel: "Fortune 500 & MNC Recruiters",
              items: topRecruiters,
            },
            rows: 1,
            rowSettings: [{ direction: "left" as const, duration: 30, mobileDuration: 28 }],
          },
        ]
      : []),
    ...(leadingRecruiters.length > 0
      ? [
          {
            variant: "leading" as const,
            band: {
              id: "leading-recruiters",
              titleLineOne: "Leading",
              titleLineTwo: "Recruiters",
              items: leadingRecruiters,
            },
            rows: 2,
            rowSettings: [
              { direction: "left" as const, duration: 36, mobileDuration: 34 },
              { direction: "right" as const, duration: 40, mobileDuration: 38 },
            ],
          },
        ]
      : []),
    ...(industryPartners.length > 0
      ? [
          {
            variant: "industry" as const,
            band: {
              id: "industry-partners",
              titleLineOne: "Industry",
              titleLineTwo: "Partners",
              items: industryPartners,
            },
            rows: 3,
            rowSettings: [
              { direction: "left" as const, duration: 44, mobileDuration: 42 },
              { direction: "right" as const, duration: 48, mobileDuration: 46 },
              { direction: "left" as const, duration: 40, mobileDuration: 38 },
            ],
          },
        ]
      : []),
  ];

  if (bands.length === 0) return null;

  return (
    <section
      id="recruiters"
      aria-labelledby="recruiters-heading"
      className="hp-rec-section"
    >
      {/* Decorative soft gold corner wave accents */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 180"
        fill="none"
        className="hp-rec-wave is-left"
      >
        <path
          d="M0 180V44C62 56 112 96 164 128C214 159 278 172 360 180H0Z"
          fill="#ffc22a"
          fillOpacity="0.14"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 360 180"
        fill="none"
        className="hp-rec-wave is-right"
      >
        <path
          d="M360 180V44C298 56 248 96 196 128C146 159 82 172 0 180H360Z"
          fill="#ffc22a"
          fillOpacity="0.14"
        />
      </svg>

      <div className="hp-rec-container">
        {/* 1) Header Row: Left copy + Right stats card */}
        <div className="hp-rec-header-row">
          <div className="hp-rec-header-copy">
            <div className="hp-rec-eyebrow-row">
              <span className="hp-rec-eyebrow">CAREER OPPORTUNITIES</span>
              <span aria-hidden="true" className="hp-rec-eyebrow-dash" />
            </div>

            <h2 id="recruiters-heading" className="hp-rec-heading">
              Our Recruiters &amp;{" "}
              <span className="hp-rec-heading-accent">Hiring Partners</span>
            </h2>

            <p className="hp-rec-subtitle">
              Top companies and industry partners that collaborate with our university network for
              placements, internships and industry exposure.
            </p>
          </div>

          {visibleStats.length > 0 ? (
            <dl className="hp-rec-stats-card" aria-label="Recruiter network highlights">
              {visibleStats.map((stat) => (
                <div key={`${stat.value}-${stat.label}`} className="hp-rec-stat-cell">
                  <span aria-hidden="true" className="hp-rec-stat-icon-wrap">
                    {renderStatIcon(stat.icon)}
                  </span>
                  <dt className="hp-rec-stat-value">{stat.value}</dt>
                  <dd className="hp-rec-stat-label">{stat.label}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        {/* 2) Three Marquee Bands */}
        <div className="hp-rec-bands">
          {bands.map(({ variant, band, rows, rowSettings }) => {
            const headingId = `recruiters-${band.id}-heading`;
            const hasPill = Boolean(band.pillValue && band.pillLabel);
            const fullTitle = `${band.titleLineOne} ${band.titleLineTwo}`;

            return (
              <article
                key={band.id}
                aria-labelledby={headingId}
                className={cn(
                  "hp-rec-band",
                  `is-${variant}`,
                  hasPill && "has-pill",
                )}
              >
                <AccessibleCompanyList
                  headingId={headingId}
                  title={fullTitle}
                  items={band.items}
                />

                {/* Left/Top Slanted Gold Edge + Colored Label Panel */}
                <div className="hp-rec-panel-wrapper" aria-hidden="true">
                  <div className="hp-rec-panel-gold" />
                  <div className={cn("hp-rec-panel", `is-${variant}`)}>
                    <span className="hp-rec-panel-photo-wrap">
                      <Image
                        src="/images/heroes/hero-campus.webp"
                        alt=""
                        fill
                        sizes="(max-width: 1023px) 104px, 210px"
                        className="hp-rec-panel-photo"
                      />
                    </span>

                    <div className="hp-rec-panel-inner">
                      <div className="hp-rec-panel-head">
                        <span className={cn("hp-rec-band-icon-tile", `is-${variant}`)}>
                          {renderBandIcon(variant)}
                        </span>

                        <div className="hp-rec-panel-title-wrap">
                          <span className="hp-rec-panel-title">
                            <span>{band.titleLineOne}</span>{" "}
                            <span className="hp-rec-panel-title-break">
                              {band.titleLineTwo}
                            </span>
                          </span>
                          <span className="hp-rec-panel-bar" />
                        </div>
                      </div>

                      {hasPill ? (
                        <div className="hp-rec-top-pill">
                          <span className="hp-rec-top-pill-gold">{band.pillValue}</span>{" "}
                          <span>{band.pillLabel}</span>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>

                {/* Sliding Marquee Logo Rows */}
                <div className="hp-rec-marquee-area">
                  <LogoMarquee
                    items={band.items}
                    rows={rows}
                    rowSettings={rowSettings}
                    variant={variant}
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* 3) Industry Exposure Across Row */}
        {sectors.length > 0 ? (
          <div className="hp-rec-sectors-row">
            <div className="hp-rec-sectors-label-group">
              <Building2
                aria-hidden="true"
                size={30}
                strokeWidth={1.8}
                className="hp-rec-sectors-heading-icon"
              />
              <span className="hp-rec-sectors-title">Industry Exposure Across</span>
              <span aria-hidden="true" className="hp-rec-sectors-divider" />
            </div>

            <ul className="hp-rec-sectors-list" aria-label="Industry sectors">
              {sectors.map((sector) => (
                <li key={sector.label} className="hp-rec-sector-chip">
                  <span aria-hidden="true" className="hp-rec-sector-chip-icon-wrap">
                    {renderSectorIcon(sector.icon)}
                  </span>
                  <span className="hp-rec-sector-chip-label">{sector.label}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
