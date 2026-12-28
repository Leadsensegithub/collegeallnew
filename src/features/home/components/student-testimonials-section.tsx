import { MotionReveal } from "@/components/marketing/editorial/motion-reveal";

import { getUniqueHomepageTestimonials } from "../data/homepage-sections-data";
import { TestimonialCarousel } from "./testimonial-carousel";

/**
 * Homepage "Student Testimonials" section displaying attributed excerpts
 * published by partner universities in a responsive carousel.
 */
export function StudentTestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-white py-8 sm:py-10 lg:py-12"
    >
      <div className="container-site">
        <MotionReveal className="mx-auto max-w-2xl text-center">
          <div className="mx-auto flex max-w-md items-center justify-center gap-3">
            <span aria-hidden="true" className="hidden h-px flex-1 bg-divider sm:block" />
            <span className="inline-flex items-center rounded-full bg-surface-sky px-4 py-1 text-[0.6875rem] font-bold tracking-[0.14em] text-primary uppercase sm:text-xs">
              STUDENT TESTIMONIALS
            </span>
            <span aria-hidden="true" className="hidden h-px flex-1 bg-divider sm:block" />
          </div>

          <h2
            id="testimonials-heading"
            className="mt-3 text-[clamp(1.625rem,3vw,2.375rem)] leading-tight font-bold tracking-tight text-ink-strong"
          >
            Real Stories.{" "}
            <span className="relative inline-block pb-2 text-primary">
              Real Success.
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 260 20"
                preserveAspectRatio="none"
                className="absolute right-0 -bottom-0.5 left-0 h-2.5 w-full text-accent sm:h-3"
              >
                <path
                  d="M4 14C78 5 182 3 256 11"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mt-3 text-sm text-ink-muted sm:text-base">
            Excerpts from student testimonials published by partner universities.
          </p>
        </MotionReveal>

        <TestimonialCarousel testimonials={getUniqueHomepageTestimonials()} />
      </div>
    </section>
  );
}
