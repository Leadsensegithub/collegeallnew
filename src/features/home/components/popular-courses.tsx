import { Card } from "@/components/ui/card";
import { IconCircle } from "@/components/ui/icon-circle";
import { SectionHeading } from "@/components/ui/section-heading";

import { COURSE_CONCEPTS } from "../data/homepage-content";
import { CourseDetailTrigger } from "./course-detail-trigger";
import { ResilientHomeImage } from "./resilient-home-image";

export function PopularCourses() {
  return (
    <section id="courses" aria-labelledby="courses-title" className="container-site py-14 sm:py-16">
      <SectionHeading
        id="courses-title"
        align="center"
        ruled
        title="Popular Courses in Tamil Nadu"
        description="Choose from a wide range of programs across top universities"
      />
      <ul className="mt-7 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {COURSE_CONCEPTS.map(({ title, description, icon, image, summary, highlights }) => (
          <li key={title}>
            <Card variant="elevated" className="group flex h-full flex-col overflow-hidden">
              <div className="relative aspect-course w-full overflow-hidden bg-surface-sky">
                <ResilientHomeImage
                  src={image}
                  alt=""
                  fallbackLabel={`${title} image unavailable`}
                  fill
                  unoptimized
                  sizes="(max-width: 419px) 100vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, (max-width: 1279px) 25vw, 20vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 items-start gap-2.5 px-3.5 py-4">
                <IconCircle icon={icon} tone="solid" size="sm" className="mt-0.5" />
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm leading-snug font-semibold text-ink-strong">{title}</h3>
                  <p className="mt-1 text-xs text-ink-muted">{description}</p>
                </div>
                <CourseDetailTrigger
                  title={title}
                  description={description}
                  summary={summary}
                  highlights={highlights}
                />
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
