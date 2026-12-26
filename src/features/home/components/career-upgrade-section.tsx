import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { PRIMARY_NAV } from "@/config/navigation";

import {
  BriefcaseUpgradeIcon,
  GraduationCapUpgradeIcon,
  GrowthUpgradeIcon,
} from "./career-icons";
import "./career-upgrade-section.css";

const SECTION_COPY = {
  headingStart: "Your Career ",
  headingHighlight: "Doesn't Have to Stop",
  headingEnd: " for Your Education!",
  subtitle:
    "Explore flexible degree programmes from leading universities in Tamil Nadu. Upgrade your qualifications and advance your career without leaving your job.",
  ctaLabel: "Explore Programmes",
  labels: {
    job: "Your job",
    degree: "Your degree",
    growth: "Next level",
  },
} as const;

const COURSES_ROUTE =
  PRIMARY_NAV.find((item) => item.label === "Courses")?.href ?? "/courses/";

export function CareerUpgradeSection() {
  return (
    <section aria-labelledby="career-upgrade-heading" className="cu-section">
      <div className="cu-container">
        <div className="cu-card">
          <div className="cu-copy">
            <h2 id="career-upgrade-heading" className="cu-heading">
              {SECTION_COPY.headingStart}
              <span className="cu-heading-highlight">{SECTION_COPY.headingHighlight}</span>
              {SECTION_COPY.headingEnd}
            </h2>

            <p className="cu-sub">{SECTION_COPY.subtitle}</p>

            <Link href={COURSES_ROUTE} className="cu-cta-btn">
              <span>{SECTION_COPY.ctaLabel}</span>
              <ArrowRight aria-hidden="true" size={17} strokeWidth={2.3} />
            </Link>
          </div>

          <div className="cu-scene-wrap" aria-hidden="true">
            <div className="cu-scene">
              <div className="cu-scene-circle" />

              <svg
                className="cu-scene-path"
                width={560}
                height={340}
                viewBox="0 0 560 340"
                fill="none"
              >
                <path
                  d="M90 250 C 150 120, 230 90, 280 130 S 420 180, 470 80"
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity={0.55}
                  strokeWidth={2.6}
                  strokeDasharray="2 8"
                  strokeLinecap="round"
                />
              </svg>

              <BriefcaseUpgradeIcon className="cu-scene-icon cu-icon-job" />
              <GraduationCapUpgradeIcon className="cu-scene-icon cu-icon-degree" />
              <GrowthUpgradeIcon className="cu-scene-icon cu-icon-growth" />

              <span className="cu-pill cu-pill-job">{SECTION_COPY.labels.job}</span>
              <span className="cu-pill cu-pill-degree">{SECTION_COPY.labels.degree}</span>
              <span className="cu-pill cu-pill-growth">{SECTION_COPY.labels.growth}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
