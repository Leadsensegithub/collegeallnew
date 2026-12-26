"use client";

import { Briefcase } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import type { UniversityEntry, UniversityProfile, UniversityRecruiterItem } from "../types";
import "./university-recruiters-section.css";

interface UniversityRecruitersSectionProps {
  university: UniversityEntry;
  profile: UniversityProfile;
  headingId?: string | undefined;
}

interface NormalizedRecruiter {
  readonly name: string;
  readonly logo?: string | undefined;
  readonly logoScale: number;
}

function normalizeRecruiters(
  raw: readonly (string | UniversityRecruiterItem)[] | undefined,
): NormalizedRecruiter[] {
  if (!raw || raw.length === 0) return [];
  const result: NormalizedRecruiter[] = [];

  for (const entry of raw) {
    if (typeof entry === "string") {
      const name = entry.trim();
      if (name) result.push({ name, logoScale: 1 });
    } else if (entry && entry.name.trim()) {
      const trimmedLogo = entry.logo?.trim();
      const validScale =
        typeof entry.logoScale === "number" &&
        Number.isFinite(entry.logoScale) &&
        entry.logoScale > 0
          ? entry.logoScale
          : 1;
      result.push({
        name: entry.name.trim(),
        ...(trimmedLogo ? { logo: trimmedLogo } : {}),
        logoScale: validScale,
      });
    }
  }

  return result;
}

function splitSummaryHeadline(summary: string): { stat: string; rest: string } | null {
  const match = summary.trim().match(/^(\d+\+)\s+(.+)$/);
  if (!match) return null;
  return { stat: match[1]!, rest: match[2]! };
}

function RecruiterLogoTile({ recruiter }: { readonly recruiter: NormalizedRecruiter }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showLogoImage = Boolean(recruiter.logo && !imageFailed);
  const initial = recruiter.name.charAt(0).toUpperCase() || "C";

  return (
    <div className="urs-tile">
      <div className="urs-logo-box">
        {showLogoImage && recruiter.logo ? (
          <Image
            src={recruiter.logo}
            alt={recruiter.name}
            fill
            sizes="132px"
            unoptimized
            onError={() => setImageFailed(true)}
            style={{
              objectFit: "contain",
              objectPosition: "center",
              transform: `scale(${recruiter.logoScale})`,
              transformOrigin: "center",
            }}
          />
        ) : (
          <span aria-hidden="true" className="urs-fallback-box">
            {initial}
          </span>
        )}
      </div>
      <p className="urs-company-name" title={recruiter.name}>
        {recruiter.name}
      </p>
    </div>
  );
}

export function UniversityRecruitersSection({
  university,
  profile,
  headingId = "university-recruiters-heading",
}: UniversityRecruitersSectionProps) {
  const recruiters = normalizeRecruiters(profile.recruiters ?? profile.hiringPartners);

  if (recruiters.length === 0) {
    return null;
  }

  const summaryText = profile.recruitersSummary?.trim();
  const parsedSummary = summaryText ? splitSummaryHeadline(summaryText) : null;

  return (
    <section aria-labelledby={headingId} className="urs-wrapper">
      <div className="urs-card">
        <div className="urs-header">
          <div className="urs-header-left">
            <span aria-hidden="true" className="urs-header-icon">
              <Briefcase size={19} strokeWidth={2} />
            </span>
            <div className="urs-header-text">
              <h2 id={headingId} className="urs-title">
                Recruiters &amp; Hiring Partners
              </h2>
              <p className="urs-subtitle">Companies that hire from {university.shortName}</p>
            </div>
          </div>

          {summaryText ? (
            <div className="urs-summary-pill">
              {parsedSummary ? (
                <>
                  <span className="urs-summary-stat">{parsedSummary.stat}</span>
                  <span className="urs-summary-rest">{parsedSummary.rest}</span>
                </>
              ) : (
                <span className="urs-summary-rest">{summaryText}</span>
              )}
            </div>
          ) : null}
        </div>

        <div className="urs-grid">
          {recruiters.map((recruiter) => (
            <RecruiterLogoTile key={recruiter.name} recruiter={recruiter} />
          ))}
        </div>
      </div>
    </section>
  );
}
