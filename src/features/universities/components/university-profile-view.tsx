import {
  Building2,
  Calendar,
  ChevronRight,
  Coins,
  GraduationCap,
  MapPin,
  Users,
} from "lucide-react";
import { OptimizedPicture } from "@/components/ui/optimized-picture";
import Link from "next/link";

import { Suspense } from "react";

import { UniversityViewTracker } from "@/components/analytics/view-trackers";
import { VideoPlayerSkeleton } from "@/components/ui/skeletons";
import { ApplyEnquiryDialog } from "@/features/home/components/apply-enquiry-dialog";
import { getUniversityMedia } from "@/lib/university-media";

import {
  isVerifiedAccreditationStatus,
  resolveUniversityAccreditation,
} from "../data/accreditations";
import type { ResolvedUniversityBundle } from "../types";
import { UniversityLogo } from "./university-logo";
import "./university-profile-mobile.css";
import { UniversityProfileMobile } from "./university-profile-mobile";
import { UniversityFacultySection } from "./university-faculty-section";
import { UniversityPartnerSections } from "./university-partner-sections";
import { UniversityShowcaseSections } from "./university-showcase-sections";
import { UniversityTestimonialsSection } from "./university-testimonials-section";
import { UniversityProgramCatalog } from "./university-program-catalog";
import { UniversityRecruitersSection } from "./university-recruiters-section";
import { UniversitySampleCertificateSection } from "./university-sample-certificate-section";
import { FaqListSection } from "./university-shared-sections";
import { UniversityStudentStoriesSection } from "./university-student-stories-section";
import { UniversityVideoSection } from "./university-video-section";
import { UniversityVisionLeadershipSection } from "./university-vision-leadership";

interface UniversityProfileViewProps {
  bundle: ResolvedUniversityBundle;
}

export function UniversityProfileView({ bundle }: UniversityProfileViewProps) {
  const { university, profile, programs, specializations, faqs } = bundle;
  const media = getUniversityMedia(university);
  const resolvedCampusImage = media.cover;
  const resolvedLogo = media.logo;

  const programNames = programs.map((p) => p.name);
  const heroBadge = profile.heroBadgeText ?? university.universityType;
  const heroLocation =
    profile.campusAddress ||
    (university.city && university.state
      ? `${university.city}, ${university.state}`
      : (university.country ?? ""));
  const hasAccreditation = profile.recognitionAndAccreditation.length > 0;
  const hasVisionLeadership = Boolean(
    profile.vision?.trim() ||
      profile.mission?.trim() ||
      (profile.coreValues ?? []).some((item) => item.trim().length > 0) ||
      (profile.director && profile.director.name.trim()),
  );
  const hasFaculty = (profile.faculty ?? []).length > 0;

  return (
    <>
      <UniversityViewTracker
        universityId={university.id}
        universitySlug={university.slug}
        name={university.name}
      />
      <div className="m-desktop-only">
        <div className="space-y-10 pb-14">
          <div className="relative">
            {/* University Hero Section */}
            <section className="relative isolate overflow-hidden bg-linear-to-r from-navy-deep via-brand-900 to-brand-700 text-ink-inverse">
              {/* Subtle left-side curved atmospheric glow */}
              <svg
                aria-hidden="true"
                viewBox="0 0 800 500"
                preserveAspectRatio="none"
                focusable="false"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-25"
              >
                <path d="M0,0 H520 C360,180 390,340 240,500 H0 Z" className="fill-brand-600/35" />
                <path d="M0,120 C190,210 250,350 180,500 H0 Z" className="fill-navy/50" />
              </svg>

              {/* Desktop Right-Side Campus Photograph clipped seamlessly to curved golden-yellow crescent */}
              {resolvedCampusImage ? (
                <div className="pointer-events-none hidden lg:absolute lg:inset-y-0 lg:right-0 lg:z-0 lg:block lg:w-[49%] xl:w-[50%]">
                  <svg aria-hidden="true" className="absolute size-0">
                    <defs>
                      <clipPath id="uni-hero-campus-clip" clipPathUnits="objectBoundingBox">
                        <path d="M 0.26,0 C 0.10,0.34 0.04,0.68 0.04,1 L 1,1 L 1,0 Z" />
                      </clipPath>
                    </defs>
                  </svg>

                  <div
                    style={{ clipPath: "url(#uni-hero-campus-clip)" }}
                    className="relative h-full w-full"
                  >
                    <OptimizedPicture
                      src={resolvedCampusImage}
                      alt={`${university.name} campus`}
                      fill
                      loading="eager"
                      fetchPriority="high"
                      sizes="(min-width: 1024px) 50vw, 1px"
                      className="object-cover object-[center_35%]"
                    />
                  </div>

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    focusable="false"
                    className="absolute inset-0 h-full w-full"
                  >
                    {/* Thin golden-yellow crescent framing the campus curve without any flat blue seam */}
                    <path
                      d="M 26,0 C 10,34 4,68 4,100 L 6.5,100 C 6.5,68 12.5,34 28.5,0 Z"
                      className="fill-accent"
                    />
                  </svg>
                </div>
              ) : null}

              <div className="relative z-10 container-site pt-5 pb-12 sm:pt-8 sm:pb-16 lg:pb-20">
                {/* Breadcrumb */}
                <nav
                  aria-label="Breadcrumb"
                  className="mb-4 text-xs text-ink-inverse-muted sm:mb-6 sm:text-sm"
                >
                  <ol className="flex flex-wrap items-center gap-1.5">
                    <li>
                      <Link href="/" className="hover:text-ink-inverse hover:underline">
                        Home
                      </Link>
                    </li>
                    <li aria-hidden="true">
                      <ChevronRight className="size-3.5 text-ink-inverse-muted" />
                    </li>
                    <li>
                      <Link
                        href="/universities/"
                        className="hover:text-ink-inverse hover:underline"
                      >
                        Universities
                      </Link>
                    </li>
                    <li aria-hidden="true">
                      <ChevronRight className="size-3.5 text-ink-inverse-muted" />
                    </li>
                    <li aria-current="page" className="font-semibold text-ink-inverse">
                      {university.shortName}
                    </li>
                  </ol>
                </nav>

                {/* Main Left Column */}
                <div className="lg:w-[52%] xl:w-[50%]">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                    <div className="flex shrink-0 items-center justify-center sm:pt-1">
                      <UniversityLogo
                        src={resolvedLogo}
                        universitySlug={university.slug}
                        name={university.name}
                        shortName={university.shortName}
                        variant="hero"
                        priority
                      />
                    </div>

                    <div className="min-w-0">
                      {heroBadge ? (
                        <span className="inline-flex items-center rounded-full bg-accent px-3.5 py-1 text-xs font-bold text-accent-foreground shadow-sm">
                          {heroBadge}
                        </span>
                      ) : null}

                      <h1 className="mt-2.5 text-2xl leading-tight font-bold text-ink-inverse sm:text-3xl lg:text-[2.125rem]">
                        {university.name}
                      </h1>

                      {heroLocation ? (
                        <p className="mt-2 flex items-start gap-1.5 text-xs text-ink-inverse-muted sm:items-center sm:text-sm">
                          <MapPin
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0 text-accent sm:mt-0"
                          />
                          <span>{heroLocation}</span>
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {/* Recognition Glass Pills */}
                  {hasAccreditation ? (
                    <div className="mt-4 flex flex-wrap gap-2 sm:mt-5 sm:gap-2.5">
                      {profile.recognitionAndAccreditation.map((item) => {
                        const meta = resolveUniversityAccreditation(university.slug, item);
                        const isVerified = isVerifiedAccreditationStatus(meta.verificationStatus);
                        const showStatusTag =
                          !isVerified && meta.verificationStatus !== "Verified Listing";

                        return (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[0.6875rem] font-medium text-ink-inverse backdrop-blur-xs sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-xs"
                          >
                            <span
                              aria-hidden="true"
                              className={`size-1.5 shrink-0 rounded-full ${isVerified ? "bg-emerald-400" : "bg-sky-200"}`}
                            />
                            <span>{item}</span>
                            {showStatusTag ? (
                              <span className="text-white/75">· {meta.verificationStatus}</span>
                            ) : null}
                          </span>
                        );
                      })}
                    </div>
                  ) : null}

                  {/* Primary CTA Button */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <ApplyEnquiryDialog
                      variant="apply"
                      defaultUniversity={university.name}
                      universityId={university.id}
                      placement="university_hero_apply"
                      triggerLabel="Apply Now"
                      triggerVariant="accent"
                      triggerSize="lg"
                      triggerClassName="px-7 font-bold shadow-button"
                      title={`Apply to ${university.shortName}`}
                    />
                  </div>
                </div>

                {/* Mobile & Tablet Campus Preview */}
                {resolvedCampusImage ? (
                  <div className="relative mt-5 aspect-16/9 w-full overflow-hidden rounded-2xl border-2 border-accent/70 bg-navy shadow-panel sm:mt-6 sm:aspect-16/8 lg:hidden">
                    <OptimizedPicture
                      src={resolvedCampusImage}
                      alt={`${university.name} campus`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1023px) 100vw, 1px"
                      className="object-cover object-center"
                    />
                  </div>
                ) : null}
              </div>
            </section>

            {/* Bottom Floating Metrics Card overlapping the Hero & Page */}
            {profile.keyMetrics.length > 0 ? (
              <div className="relative z-20 container-site -mt-6 sm:-mt-10 lg:-mt-12">
                <div className="rounded-2xl border border-border/80 bg-surface p-4 shadow-panel sm:p-5">
                  <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-border">
                    {profile.keyMetrics.map((metric, index) => {
                      const MetricIcon =
                        [Calendar, GraduationCap, Coins, Users][index % 4] ?? Building2;
                      return (
                        <div
                          key={metric.label}
                          className="flex items-center gap-3.5 lg:px-5 first:lg:pl-1 last:lg:pr-1"
                        >
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-primary">
                            <MetricIcon aria-hidden="true" className="size-5" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-base leading-tight font-bold text-navy sm:text-lg">
                              {metric.value}
                            </p>
                            <p className="mt-0.5 text-xs text-ink-muted">{metric.label}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          <div className="container-site space-y-10">
            {/* Course Catalog Section — Matches Image 1 Clean 3-Column Pill & Card Layout */}
            <UniversityProgramCatalog
              universitySlug={university.slug}
              universityName={university.name}
              campusImage={resolvedCampusImage}
              universityLogo={resolvedLogo}
              programs={programs}
              specializations={specializations}
              programNames={programNames}
            />

            <UniversityVisionLeadershipSection university={university} profile={profile} />
            {hasVisionLeadership ? <UniversityFacultySection profile={profile} /> : null}
          </div>

          {hasVisionLeadership && hasFaculty ? (
            <>
              <UniversitySampleCertificateSection university={university} profile={profile} />
              <UniversityStudentStoriesSection profile={profile} />
            </>
          ) : null}

          <Suspense key="desktop-video-slot" fallback={<VideoPlayerSkeleton />}>
            <UniversityVideoSection university={university} profile={profile} />
          </Suspense>

          <div className="container-site space-y-10">
            {/* Recruiters & Hiring Partners */}
            <UniversityRecruitersSection university={university} profile={profile} />

            {!hasVisionLeadership ? <UniversityFacultySection profile={profile} /> : null}
          </div>

          {!(hasVisionLeadership && hasFaculty) ? (
            <>
              <UniversitySampleCertificateSection university={university} profile={profile} />
              <UniversityStudentStoriesSection profile={profile} />
            </>
          ) : null}

          <UniversityPartnerSections university={university} profile={profile} />

          <UniversityTestimonialsSection university={university} profile={profile} />

          <UniversityShowcaseSections university={university} profile={profile} />

          <div className="container-site space-y-10">
            {/* FAQs */}
            <FaqListSection faqs={faqs} />
          </div>
        </div>
      </div>

      <UniversityProfileMobile
        bundle={bundle}
        videoSlot={
          <Suspense key="m-video-slot" fallback={<VideoPlayerSkeleton />}>
            <UniversityVideoSection
              university={university}
              profile={profile}
              headingId="m-videos-heading"
              insideContainer
            />
          </Suspense>
        }
      />
    </>
  );
}
