"use client";

import { ArrowRight, Check, Eye, Flag, Gem, Quote } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import type { UniversityEntry, UniversityProfile } from "../types";
import "./university-vision-leadership.css";

interface UniversityVisionLeadershipSectionProps {
  university: UniversityEntry;
  profile: UniversityProfile;
  headingId?: string | undefined;
  compactTopSpacing?: boolean | undefined;
}

function DirectorPlaceholderPortrait() {
  return (
    <div aria-hidden="true" className="uvl-portrait-placeholder">
      <svg viewBox="0 0 120 140" fill="none" className="uvl-portrait-silhouette">
        <circle cx="60" cy="46" r="22" fill="#90aee8" />
        <path
          d="M22 126C24 96 39 80 60 80C81 80 96 96 98 126"
          fill="#90aee8"
        />
      </svg>
    </div>
  );
}

export function UniversityVisionLeadershipSection({
  university,
  profile,
  headingId = "university-vision-leadership-heading",
  compactTopSpacing = false,
}: UniversityVisionLeadershipSectionProps) {
  const [imageError, setImageError] = useState(false);

  const vision = profile.vision?.trim() || "";
  const mission = profile.mission?.trim() || "";
  const coreValues = (profile.coreValues ?? []).map((item) => item.trim()).filter(Boolean);
  const director = profile.director;
  const hasDirector = Boolean(director && director.name.trim());

  if (!vision && !mission && coreValues.length === 0 && !hasDirector) {
    return null;
  }

  const isJesuit = /jesuit/i.test(
    `${profile.detailedOverview} ${vision} ${university.overview}`,
  );
  const subtitle =
    profile.visionSubtitle?.trim() ||
    (isJesuit
      ? "Our Jesuit values, and a word from the person who leads the school."
      : "What the school stands for, and a word from the person who leads it.");

  const hasCards = Boolean(vision || mission || coreValues.length > 0);
  const pillarCount = [Boolean(vision), Boolean(mission), coreValues.length > 0].filter(
    Boolean,
  ).length;
  const showPhoto = Boolean(director?.photoUrl && !imageError);

  return (
    <section
      aria-labelledby={headingId}
      className={compactTopSpacing ? "uvl-section is-mobile" : "uvl-section"}
    >
      <header className="uvl-header">
        <span className="uvl-pill">LEADERSHIP &amp; VISION</span>
        <h2 id={headingId} className="uvl-title">
          Vision and leadership at {university.shortName}
        </h2>
        <p className="uvl-subtitle">{subtitle}</p>
      </header>

      {hasCards ? (
        <div className="uvl-pillars-grid" data-count={pillarCount}>
          {vision ? (
            <article className="uvl-pillar-card" data-tone="vision">
              <div aria-hidden="true" className="uvl-pillar-bar" />
              <div className="uvl-pillar-head">
                <span aria-hidden="true" className="uvl-pillar-icon">
                  <Eye size={20} strokeWidth={2} />
                </span>
                <h3 className="uvl-pillar-title">Vision</h3>
              </div>
              <p className="uvl-pillar-body">{vision}</p>
            </article>
          ) : null}

          {mission ? (
            <article className="uvl-pillar-card" data-tone="mission">
              <div aria-hidden="true" className="uvl-pillar-bar" />
              <div className="uvl-pillar-head">
                <span aria-hidden="true" className="uvl-pillar-icon">
                  <Flag size={20} strokeWidth={2} />
                </span>
                <h3 className="uvl-pillar-title">Mission</h3>
              </div>
              <p className="uvl-pillar-body">{mission}</p>
            </article>
          ) : null}

          {coreValues.length > 0 ? (
            <article className="uvl-pillar-card" data-tone="values">
              <div aria-hidden="true" className="uvl-pillar-bar" />
              <div className="uvl-pillar-head">
                <span aria-hidden="true" className="uvl-pillar-icon">
                  <Gem size={20} strokeWidth={2} />
                </span>
                <h3 className="uvl-pillar-title">Core values</h3>
              </div>
              <ul className="uvl-values-list">
                {coreValues.map((value) => (
                  <li key={value} className="uvl-value-chip">
                    <Check aria-hidden="true" size={13} strokeWidth={2.5} className="uvl-value-check" />
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </article>
          ) : null}
        </div>
      ) : null}

      {hasDirector && director ? (
        <article className="uvl-director-card">
          <div className="uvl-portrait-wrap">
            {showPhoto && director.photoUrl ? (
              <Image
                src={director.photoUrl}
                alt={director.name}
                width={250}
                height={310}
                unoptimized
                onError={() => setImageError(true)}
                className="uvl-portrait-img"
              />
            ) : (
              <DirectorPlaceholderPortrait />
            )}
            <div aria-hidden="true" className="uvl-portrait-scrim" />
            <div className="uvl-portrait-meta">
              <p className="uvl-portrait-name">{director.name}</p>
              <p className="uvl-portrait-title">{director.title}</p>
            </div>
          </div>

          <div className="uvl-director-content">
            <div className="uvl-director-head">
              <span aria-hidden="true" className="uvl-quote-tile">
                <Quote size={20} strokeWidth={2} />
              </span>
              <h3 className="uvl-director-heading">A message from our Director</h3>
            </div>

            {director.message.length > 0 ? (
              <div className="uvl-director-paragraphs">
                {director.message.map((paragraph, idx) => (
                  <p key={idx} className="uvl-director-paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : null}

            {director.quote ? (
              <blockquote className="uvl-pull-quote">
                <p className="uvl-pull-quote-text">{director.quote}</p>
                <footer className="uvl-pull-quote-attr">
                  <span className="uvl-pull-quote-name">{director.name}</span>
                  <span className="uvl-pull-quote-role">{director.title}</span>
                </footer>
              </blockquote>
            ) : null}

            {director.fullMessageUrl ? (
              <a
                href={director.fullMessageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="uvl-full-msg-link"
              >
                <span>Read full message</span>
                <ArrowRight aria-hidden="true" size={16} strokeWidth={2.3} />
              </a>
            ) : null}
          </div>
        </article>
      ) : null}
    </section>
  );
}
