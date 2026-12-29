import { Quote } from "lucide-react";
import Image from "next/image";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

import { AdmissionCta } from "./components/admission-cta";
import { AdmissionJourney } from "./components/admission-journey";
import { ApplyEnquiryDialog } from "./components/apply-enquiry-dialog";
import { CareerUpgradeSection } from "./components/career-upgrade-section";
import { CounsellorCtaStrip } from "./components/counsellor-cta-strip";
import { HomeHeader } from "./components/home-header";
import { HomeHero } from "./components/home-hero";
import "./components/home-end-mobile.css";
import { PopularCoursesSection } from "./components/popular-courses-section";
import { ProgrammeFinderSection } from "./components/programme-finder-section";
import { RecruitersSection } from "./components/recruiters-section";
import { StudentTestimonialsSection } from "./components/student-testimonials-section";
import { TrustedUniversitiesSection } from "./components/trusted-universities-section";
import { HeroTrustStrip, WhyCollegeAll } from "./components/why-collegeall";
import { buildTopCourseCards, getTrustedUniversitiesForStrip } from "./data/homepage-sections-data";

/** Root route composition. Content stays server-rendered until interaction is needed. */
export function HomePage() {
  const topCourses = buildTopCourseCards();
  const trustedUniversities = getTrustedUniversitiesForStrip();

  return (
    <div className="relative">
      <HomeHeader>
        <Header
          currentPath="/"
          sticky={false}
          className="bg-transparent shadow-none"
          applySlot={
            <ApplyEnquiryDialog
              triggerLabel="Talk to a Counsellor"
              triggerSize="sm"
              triggerClassName="hidden h-8 px-2.5 text-[0.6875rem] xs:inline-flex min-[400px]:px-3 min-[400px]:text-xs sm:h-9 sm:px-4 sm:text-sm lg:h-auto lg:px-[18px] lg:py-[8px] lg:text-[12.5px] lg:font-semibold lg:shadow-[0_6px_14px_rgba(11,87,208,0.25)] lg:[&_svg]:size-3.5"
            />
          }
        />
      </HomeHeader>
      <main className="flex-1">
        <HomeHero />
        <HeroTrustStrip />
        <PopularCoursesSection courses={topCourses} />
        <ProgrammeFinderSection />
        <CareerUpgradeSection />
        <WhyCollegeAll />
        {/* <TrustedPartnerSection /> */}
        <TrustedUniversitiesSection universities={trustedUniversities} />
        <RecruitersSection />
        <AdmissionJourney />
        <CounsellorCtaStrip />
        <StudentTestimonialsSection />
        <section className="m-end-desktop-only container-site grid gap-5 py-8 sm:py-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-stretch xl:gap-6">
          <article
            aria-label="Student guidance"
            className="flex min-h-56 flex-col justify-center rounded-card border border-border bg-white p-6 shadow-card sm:p-7"
          >
            <Quote aria-hidden="true" className="size-7 fill-primary text-primary" />
            <h2 className="mt-3 text-xl font-bold text-ink-strong">Student Guidance</h2>
            <p className="mt-2 text-sm text-ink-muted">
              Get personalized support to compare universities, explore eligible courses, and plan
              your admission with confidence.
            </p>
            <ApplyEnquiryDialog
              triggerLabel="Talk to a Counsellor"
              triggerVariant="outline"
              triggerSize="sm"
              triggerClassName="mt-4 w-fit"
              title="Connect with an Admission Counsellor"
              description="Share your academic preferences and our team will guide you through university options."
            />
          </article>
          <AdmissionCta
            lead="Take the Next Step Towards"
            highlight="Your Dream Career"
            description="Explore. Apply. Achieve."
            media={
              <Image
                src="/images/home/admission-banner.webp"
                alt=""
                fill
                loading="lazy"
                sizes="(max-width: 1023px) 100vw, 65vw"
                className="object-cover object-center"
              />
            }
            actionNode={
              <ApplyEnquiryDialog
                triggerLabel="Apply Now"
                triggerVariant="accent"
                triggerSize="lg"
                triggerClassName="mt-2"
              />
            }
          />
        </section>

        {/* Mobile End Section: Student Guidance Card + Dream Career Banner */}
        <section
          aria-label="Student guidance and admission call to action"
          className="m-end-mobile-only m-end-section"
        >
          <article aria-label="Student guidance" className="m-guide-card">
            <div className="m-guide-head">
              <span className="m-guide-icon" aria-hidden="true">
                <Quote className="size-4.5 fill-current" />
              </span>
              <h2 className="m-guide-title">Student Guidance</h2>
            </div>
            <p className="m-guide-copy">
              Get personalized support to compare universities, explore eligible courses, and plan
              your admission with confidence.
            </p>
            <ApplyEnquiryDialog
              triggerLabel="Talk to a Counsellor"
              triggerVariant="outline"
              triggerSize="sm"
              triggerClassName="m-guide-btn"
              title="Connect with an Admission Counsellor"
              description="Share your academic preferences and our team will guide you through university options."
            />
          </article>

          <div className="m-cta-banner">
            <div className="m-cta-media relative" aria-hidden="true">
              <Image
                src="/images/home/admission-banner.webp"
                alt=""
                fill
                loading="lazy"
                sizes="45vw"
                className="object-cover object-bottom"
              />
            </div>
            <div className="m-cta-scrim" aria-hidden="true" />
            <div className="m-cta-body">
              <h2 className="flex flex-col">
                <span className="m-cta-lead">Take the Next Step Towards</span>
                <span className="m-cta-highlight">Your Dream Career</span>
              </h2>
              <p className="m-cta-desc">Explore. Apply. Achieve.</p>
              <ApplyEnquiryDialog
                triggerLabel="Apply Now"
                triggerVariant="accent"
                triggerSize="lg"
                triggerClassName="m-cta-apply-btn"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
