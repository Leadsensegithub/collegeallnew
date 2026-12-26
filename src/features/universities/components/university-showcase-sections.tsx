import { Award, User } from "lucide-react";
import Image from "next/image";

import type {
  UniversityAccreditationItem,
  UniversityEntry,
  UniversityFacultyMember,
  UniversityLearnerProfile,
  UniversityProfile,
} from "../types";
import { AccreditationCard } from "./university-accreditation-card";
import { FacultyCard } from "./university-faculty-card";
import "./university-showcase-sections.css";

interface UniversityShowcaseSectionsProps {
  readonly university: UniversityEntry;
  readonly profile: UniversityProfile;
  readonly idPrefix?: string | undefined;
}

function LinkedInGlyph() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="ush-lrn-li-icon">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

/**
 * Distinguishes the older Amrita-only `UniversityFacultySection` (`tag` / `photoUrl` records)
 * from the generic showcase Faculty section (`photo` / `profileUrl` / `facultyTitle` records).
 */
export function isLegacyFacultySectionUniversity(profile: UniversityProfile): boolean {
  const faculty = profile.faculty ?? [];
  if (faculty.length === 0) return false;
  if (
    profile.facultyTitle ||
    profile.facultySubtitle ||
    (profile.accreditations ?? []).length > 0 ||
    (profile.learnerProfiles ?? []).length > 0
  ) {
    return false;
  }
  return faculty.some(
    (member) =>
      Boolean(member.tag?.trim() || member.photoUrl?.trim()) &&
      !member.background?.trim() &&
      !member.companyLogo?.trim(),
  );
}

function SectionHeader({
  headingId,
  eyebrow,
  title,
  subtitle,
}: {
  readonly headingId: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle?: string | undefined;
}) {
  return (
    <header className="ush-header">
      <p className="ush-eyebrow">{eyebrow}</p>
      <h2 id={headingId} className="ush-title">
        {title}
      </h2>
      <div aria-hidden="true" className="ush-bar" />
      {subtitle ? <p className="ush-subtitle">{subtitle}</p> : null}
    </header>
  );
}

export function UniversityShowcaseFacultySection({
  university,
  profile,
  headingId = "university-showcase-faculty-heading",
}: {
  readonly university: UniversityEntry;
  readonly profile: UniversityProfile;
  readonly headingId?: string | undefined;
}) {
  if (isLegacyFacultySectionUniversity(profile)) return null;

  const rawItems: readonly UniversityFacultyMember[] =
    profile.faculty ?? university.faculty ?? [];
  const items = rawItems.filter((member) => member.name.trim().length > 0);
  if (items.length === 0) return null;

  const title =
    (profile.facultyTitle ?? university.facultyTitle)?.trim() ||
    "Learn from great academics and industry leaders";
  const subtitle =
    (profile.facultySubtitle ?? university.facultySubtitle)?.trim() ||
    `Teaching faculty of the programme at ${university.name}.`;

  return (
    <section aria-labelledby={headingId} className="ush-section ush-fac-section">
      <div className="ush-inner">
        <SectionHeader
          headingId={headingId}
          eyebrow="FACULTY"
          title={title}
          subtitle={subtitle}
        />

        <ul className="ush-fac-list">
          {items.map((member, index) => (
            <FacultyCard
              key={`${member.name}-${index}`}
              member={member}
              defaultOrganization={university.name}
              defaultOrganizationLogo={university.logo ?? undefined}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

export function UniversityShowcaseAccreditationSection({
  university,
  profile,
  headingId = "university-showcase-accreditation-heading",
}: {
  readonly university: UniversityEntry;
  readonly profile: UniversityProfile;
  readonly headingId?: string | undefined;
}) {
  const rawItems: readonly UniversityAccreditationItem[] =
    profile.accreditations ?? university.accreditations ?? [];
  const items = rawItems.filter((item) => item.name.trim().length > 0);
  if (items.length === 0) return null;

  const title =
    (profile.accreditationTitle ?? university.accreditationTitle)?.trim() ||
    "Quality assured and globally accredited";

  return (
    <section aria-labelledby={headingId} className="ush-section ush-acc-section">
      <div className="ush-inner">
        <SectionHeader
          headingId={headingId}
          eyebrow="ACCREDITATION"
          title={title}
        />

        <ul className="ush-acc-list">
          {items.map((item, index) => (
            <AccreditationCard key={`${item.name}-${index}`} item={item} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export function UniversityShowcaseLearnerProfilesSection({
  university,
  profile,
  headingId = "university-showcase-learners-heading",
}: {
  readonly university: UniversityEntry;
  readonly profile: UniversityProfile;
  readonly headingId?: string | undefined;
}) {
  const rawItems: readonly UniversityLearnerProfile[] =
    profile.learnerProfiles ?? university.learnerProfiles ?? [];
  const items = rawItems.filter((item) => item.name.trim().length > 0);
  if (items.length === 0) return null;

  const title =
    (profile.learnerTitle ?? university.learnerTitle)?.trim() ||
    "Meet learners from the programme";
  const subtitle =
    (profile.learnerSubtitle ?? university.learnerSubtitle)?.trim() ||
    "Professionals who joined the programme and agreed to share their profile.";

  return (
    <section aria-labelledby={headingId} className="ush-section ush-lrn-section">
      <div className="ush-inner">
        <SectionHeader
          headingId={headingId}
          eyebrow="LEARNER PROFILES"
          title={title}
          subtitle={subtitle}
        />

        <ul className="ush-lrn-list">
          {items.map((item, index) => {
            const photoSrc = item.photo?.trim();
            const company = item.company?.trim();
            const background = item.background?.trim();
            const linkedinUrl = item.linkedinUrl?.trim();

            return (
              <li key={`${item.name}-${index}`} className="ush-card ush-lrn-card">
                <div className="ush-lrn-top">
                  <div className="ush-lrn-avatar" aria-hidden={photoSrc ? undefined : true}>
                    {photoSrc ? (
                      <Image
                        src={photoSrc}
                        alt={item.name}
                        fill
                        sizes="60px"
                        unoptimized
                        className="ush-img-cover"
                      />
                    ) : (
                      <User aria-hidden="true" className="ush-lrn-avatar-icon" />
                    )}
                  </div>

                  <div className="ush-lrn-identity">
                    <h3 className="ush-lrn-name">{item.name}</h3>
                    {company ? <p className="ush-lrn-company">{company}</p> : null}
                  </div>
                </div>

                <hr aria-hidden="true" className="ush-lrn-divider" />

                <div className="ush-lrn-rows">
                  <p className="ush-lrn-row">
                    <User aria-hidden="true" className="ush-lrn-row-icon is-pink" />
                    <span className="ush-lrn-job">{item.title}</span>
                  </p>

                  {background ? (
                    <p className="ush-lrn-row">
                      <Award aria-hidden="true" className="ush-lrn-row-icon is-gold" />
                      <span className="ush-lrn-bg">{background}</span>
                    </p>
                  ) : null}
                </div>

                {linkedinUrl ? (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="ush-lrn-li-link"
                  >
                    <LinkedInGlyph />
                    <span>LinkedIn profile</span>
                  </a>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/**
 * Reusable, data-driven university Faculty, Accreditation, and Learner Profiles sections.
 * Each section renders only when its corresponding array has valid entries.
 */
export function UniversityShowcaseSections({
  university,
  profile,
  idPrefix = "",
}: UniversityShowcaseSectionsProps) {
  return (
    <div className="ush-stack">
      <UniversityShowcaseFacultySection
        university={university}
        profile={profile}
        headingId={`${idPrefix}university-showcase-faculty-heading`}
      />
      <UniversityShowcaseAccreditationSection
        university={university}
        profile={profile}
        headingId={`${idPrefix}university-showcase-accreditation-heading`}
      />
      <UniversityShowcaseLearnerProfilesSection
        university={university}
        profile={profile}
        headingId={`${idPrefix}university-showcase-learners-heading`}
      />
    </div>
  );
}
