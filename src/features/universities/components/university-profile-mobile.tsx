"use client";

import { ChevronDown, ChevronRight, Home, MapPin, Search } from "lucide-react";
import { OptimizedPicture } from "@/components/ui/optimized-picture";
import Link from "next/link";
import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { ApplyEnquiryDialog } from "@/features/home/components/apply-enquiry-dialog";
import { getUniversityMedia } from "@/lib/university-media";
import { cn } from "@/utils/cn";

import { isVerifiedAccreditationStatus, resolveUniversityAccreditation } from "../data/accreditations";
import type { ResolvedUniversityBundle } from "../types";
import { CourseCatalogCard } from "./course-catalog-card";
import { UniversityFacultySection } from "./university-faculty-section";
import { UniversityLogo } from "./university-logo";
import { UniversityPartnerSections } from "./university-partner-sections";
import { UniversityShowcaseSections } from "./university-showcase-sections";
import { UniversityTestimonialsSection } from "./university-testimonials-section";
import {
  buildProgramFilterChips,
  filterAndSortUniversityPrograms,
  groupSpecializationsByProgram,
  type ProgramFilterKey,
} from "./university-program-filters";
import { UniversityRecruitersSection } from "./university-recruiters-section";
import { UniversitySampleCertificateSection } from "./university-sample-certificate-section";
import { UniversityStudentStoriesSection } from "./university-student-stories-section";
import { UniversityVisionLeadershipSection } from "./university-vision-leadership";

interface UniversityProfileMobileProps {
  bundle: ResolvedUniversityBundle;
  videoSlot?: ReactNode | undefined;
}

function getHeroLocationText(
  address: string,
  city: string,
  state: string,
  country?: string | null,
): string {
  if (city && state) {
    const parts = address
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    const cityIndex = parts.findIndex((part) => part.toLowerCase().includes(city.toLowerCase()));
    if (cityIndex > 0) {
      const locality = parts[cityIndex - 1];
      if (locality && !/^\d+$/.test(locality)) {
        return `${locality}, ${city}, ${state}`;
      }
    }
    return `${city}, ${state}`;
  }
  return country ?? "";
}

function splitApprovalCard(
  raw: string,
  fallbackSubtitle: string,
): { title: string; subtitle: string } {
  const match = raw.match(/^([^(]+)\(([^)]+)\)(.*)$/);
  if (match) {
    const prefix = match[1]!.trim();
    const inside = match[2]!.trim();
    const suffix = match[3]?.trim();
    return {
      title: prefix,
      subtitle: suffix ? `${inside} · ${suffix}` : inside,
    };
  }
  return { title: raw, subtitle: fallbackSubtitle };
}

/**
 * Mobile-only University Profile experience rendered strictly below 769px via CSS.
 * Reuses all catalog records, filters, search, sort, and enquiry dialogs without touching desktop.
 */
export function UniversityProfileMobile({ bundle, videoSlot }: UniversityProfileMobileProps) {
  const { university, profile, programs, specializations } = bundle;
  const media = getUniversityMedia(university);
  const resolvedCampusImage = media.cover;
  const resolvedLogo = media.logo;

  const [activeFilter, setActiveFilter] = useState<ProgramFilterKey>("ALL");
  const [courseSearch, setCourseSearch] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "fee-asc" | "fee-desc">("default");

  const filterChips = useMemo(() => buildProgramFilterChips(programs), [programs]);
  const specsByProgramId = useMemo(
    () => groupSpecializationsByProgram(specializations),
    [specializations],
  );
  const filteredPrograms = useMemo(
    () =>
      filterAndSortUniversityPrograms({
        programs,
        filterChips,
        activeFilter,
        courseSearch,
        sortBy,
        specsByProgramId,
      }),
    [programs, filterChips, activeFilter, courseSearch, sortBy, specsByProgramId],
  );
  const onSelectFilter = (key: string) => setActiveFilter(key as ProgramFilterKey);
  const onSearchChange = setCourseSearch;
  const onSortChange = setSortBy;

  const programNames = useMemo(() => programs.map((p) => p.name), [programs]);
  const [inProgrammesViewport, setInProgrammesViewport] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  const programmesRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const programmesEl = programmesRef.current;
    if (!programmesEl || typeof IntersectionObserver === "undefined") return;

    const hideBarObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInProgrammesViewport(entry.isIntersecting);
      },
      { rootMargin: "-70px 0px -90px 0px", threshold: 0 },
    );

    hideBarObserver.observe(programmesEl);
    return () => hideBarObserver.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.visualViewport) return;
    const vv = window.visualViewport;
    const checkViewport = () => {
      setKeyboardOpen(vv.height < window.innerHeight * 0.76);
    };
    vv.addEventListener("resize", checkViewport);
    return () => vv.removeEventListener("resize", checkViewport);
  }, []);

  const heroLocation = getHeroLocationText(
    profile.campusAddress,
    university.city,
    university.state,
    university.country,
  );
  const heroBadge = profile.heroBadgeText ?? university.universityType;
  const hasVisionLeadership = Boolean(
    profile.vision?.trim() ||
      profile.mission?.trim() ||
      (profile.coreValues ?? []).some((item) => item.trim().length > 0) ||
      (profile.director && profile.director.name.trim()),
  );
  const hasFaculty = (profile.faculty ?? []).length > 0;

  const hideBottomBar = inProgrammesViewport || searchFocused || keyboardOpen;
  const admissionCtaCard = (
    <div className="m-cta-navy-card">
      <p className="m-cta-navy-title">Take the next step towards a successful career.</p>
      <div className="m-cta-navy-actions">
        <ApplyEnquiryDialog
          defaultUniversity={university.name}
          universityId={university.id}
          triggerLabel="Talk to a Counsellor"
          triggerVariant="accent"
          triggerClassName="m-btn-apply"
          placement="university_mobile_counsellor"
        />
      </div>
    </div>
  );

  return (
    <div className="m-mobile-only m-page">
      {/* A) Hero */}
      <section className="m-hero" aria-label={`${university.name} overview`}>
        {resolvedCampusImage ? (
          <div className="m-hero-bg relative" aria-hidden="true">
            <OptimizedPicture
              src={resolvedCampusImage}
              alt=""
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1023px) 100vw, 1px"
              className="object-cover object-center"
            />
          </div>
        ) : null}
        <div className="m-hero-scrim" aria-hidden="true" />

        <div className="m-hero-inner">
          <nav aria-label="Breadcrumb" className="m-breadcrumb">
            <ol>
              <li>
                <Link href="/">
                  <Home aria-hidden="true" className="mr-1 size-3 shrink-0" />
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3" />
              </li>
              <li>
                <Link href="/universities/">Universities</Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3" />
              </li>
              <li aria-current="page" className="font-semibold text-white">
                {university.shortName}
              </li>
            </ol>
          </nav>

          <div className="m-hero-brand-row">
            <UniversityLogo
              src={resolvedLogo}
              universitySlug={university.slug}
              name={university.name}
              shortName={university.shortName}
              variant="hero"
              priority
              className="m-hero-logo-box"
              fallbackClassName="m-hero-logo-box text-base"
            />
            {heroBadge ? <span className="m-hero-badge">{heroBadge}</span> : null}
          </div>

          <h1 className="m-hero-title">{university.name}</h1>

          {heroLocation ? (
            <p className="m-hero-location">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>{heroLocation}</span>
            </p>
          ) : null}
        </div>
      </section>

      {/* Rounded content sheet overlapping Hero */}
      <div className="m-sheet">
        {/* B) Approvals & rankings */}
        {profile.recognitionAndAccreditation.length > 0 ? (
          <section aria-label="Approvals and rankings">
            <div className="m-section-head">
              <h2 className="m-section-title">Approvals & rankings</h2>
              <span className="m-swipe-hint">
                Swipe <ChevronRight aria-hidden="true" className="size-3.5" />
              </span>
            </div>

            <div className="m-approvals-track">
              {profile.recognitionAndAccreditation.map((item) => {
                const { title, subtitle } = splitApprovalCard(item, university.shortName);
                const meta = resolveUniversityAccreditation(university.slug, item);
                const isVerified = isVerifiedAccreditationStatus(meta.verificationStatus);
                const statusText =
                  meta.verificationStatus !== "Verified Listing"
                    ? meta.verificationStatus
                    : "Recognized";
                const cardSub =
                  meta.verificationStatus !== "Verified Listing"
                    ? meta.fullTitle.toLowerCase() !== item.toLowerCase()
                      ? meta.fullTitle
                      : meta.relationshipDescription
                    : subtitle;

                return (
                  <article key={item} className="m-approval-card">
                    <div className="m-approval-top">
                      <h3 className="m-approval-title">{title}</h3>
                      <span
                        className={cn(
                          "m-approval-badge",
                          isVerified ? "is-verified" : "is-neutral",
                        )}
                      >
                        {statusText}
                      </span>
                    </div>
                    <p className="m-approval-sub">{cardSub}</p>
                  </article>
                );
              })}
            </div>
          </section>
        ) : null}

        {/* C) Quick stats */}
        {profile.keyMetrics.length > 0 ? (
          <section aria-label="Key university statistics">
            <div className="m-stats-grid">
              {profile.keyMetrics.map((metric) => (
                <div key={metric.label} className="m-stat-card">
                  <p className="m-stat-val">{metric.value}</p>
                  <p className="m-stat-label">{metric.label}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* D) Programme list */}
        <section
          id="m-section-programmes"
          ref={programmesRef}
          aria-labelledby="m-programmes-heading"
          className="m-scroll-section"
        >
          <h2 id="m-programmes-heading" className="m-section-title mb-3">
            Programmes
          </h2>

          <div className="m-filter-track" role="group" aria-label="Filter programmes">
            {filterChips.map((chip) => {
              const isSelected = activeFilter === chip.key;
              return (
                <button
                  key={chip.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectFilter(chip.key)}
                  className={cn("m-filter-chip", isSelected && "is-active")}
                >
                  {chip.label} ({chip.count})
                </button>
              );
            })}
          </div>

          <div className="m-search-sort-row">
            <div className="m-search-box">
              <Search aria-hidden="true" className="m-search-icon size-4" />
              <input
                type="search"
                aria-label="Search courses"
                value={courseSearch}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder="Search courses..."
                className="m-search-input"
              />
            </div>

            <div className="m-sort-wrap">
              <label htmlFor="m-course-sort" className="sr-only">
                Sort programmes
              </label>
              <select
                id="m-course-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as "default" | "fee-asc" | "fee-desc")}
                className="m-sort-select"
              >
                <option value="default">Sort: Popular</option>
                <option value="fee-asc">Fee: Low–High</option>
                <option value="fee-desc">Fee: High–Low</option>
              </select>
              <ChevronDown aria-hidden="true" className="m-sort-chevron size-4" />
            </div>
          </div>

          <p className="m-results-count">
            Showing {filteredPrograms.length} programmes from {university.shortName}
          </p>

          <div className="m-course-list">
            {filteredPrograms.length === 0 ? (
              <div className="m-card text-center">
                <p className="m-card-heading">No matching courses found</p>
                <p className="mt-1 text-xs text-ink-muted">
                  Clear your search query or select another filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onSelectFilter("ALL");
                    onSearchChange("");
                  }}
                  className="m-btn-apply mt-3"
                >
                  Show All Programmes
                </button>
              </div>
            ) : (
              filteredPrograms.map((program) => (
                <CourseCatalogCard
                  key={program.id}
                  universitySlug={university.slug}
                  universityName={university.name}
                  campusImage={resolvedCampusImage}
                  universityLogo={resolvedLogo}
                  program={program}
                  specializations={specsByProgramId.get(program.id) ?? []}
                  programOptions={programNames}
                />
              ))
            )}
          </div>
        </section>

        <UniversityVisionLeadershipSection
          university={university}
          profile={profile}
          headingId="m-vision-leadership-heading"
          compactTopSpacing
        />

        {hasVisionLeadership ? (
          <UniversityFacultySection profile={profile} headingId="m-faculty-heading" />
        ) : null}

        {hasVisionLeadership && hasFaculty ? (
          <UniversitySampleCertificateSection
            university={university}
            profile={profile}
            headingId="m-sample-certificate-heading"
          />
        ) : null}

        {hasVisionLeadership && hasFaculty ? (
          <UniversityStudentStoriesSection
            profile={profile}
            headingId="m-student-stories-heading"
          />
        ) : null}

        {videoSlot ? <Fragment key="m-video-slot">{videoSlot}</Fragment> : null}

        <UniversityRecruitersSection
          university={university}
          profile={profile}
          headingId="m-recruiters-heading"
        />

        {!hasVisionLeadership ? (
          <UniversityFacultySection profile={profile} headingId="m-faculty-heading" />
        ) : null}

        {!(hasVisionLeadership && hasFaculty) ? (
          <UniversitySampleCertificateSection
            university={university}
            profile={profile}
            headingId="m-sample-certificate-heading"
          />
        ) : null}

        {!(hasVisionLeadership && hasFaculty) ? (
          <UniversityStudentStoriesSection
            profile={profile}
            headingId="m-student-stories-heading"
          />
        ) : null}

        <UniversityPartnerSections
          university={university}
          profile={profile}
          idPrefix="m-"
        />

        <UniversityTestimonialsSection
          university={university}
          profile={profile}
          headingId="m-student-testimonials-heading"
        />

        <UniversityShowcaseSections
          university={university}
          profile={profile}
          idPrefix="m-"
        />

        <section aria-label="Admission assistance" className="m-scroll-section">
          {admissionCtaCard}
        </section>
      </div>

      {/* J) Fixed bottom action bar (hidden inside course-list section & when keyboard/search active) */}
      <div className={cn("m-bottom-bar", hideBottomBar && "is-hidden")}>
        <ApplyEnquiryDialog
          variant="apply"
          defaultUniversity={university.name}
          universityId={university.id}
          placement="university_mobile_bottom_apply"
          triggerLabel="Apply Now"
          triggerVariant="accent"
          triggerClassName="m-bottom-apply-btn"
          title={`Apply to ${university.shortName}`}
        />
      </div>
    </div>
  );
}
