"use client";

import { useEffect, useRef } from "react";

import { canSendAnalytics, trackViewCourse, trackViewUniversity } from "@/lib/analytics";

interface UniversityViewTrackerProps {
  universityId: string;
  universitySlug: string;
  name: string;
}

/** Fires GA4 `view_university` once per university detail page view. */
export function UniversityViewTracker({
  universityId,
  universitySlug,
  name,
}: UniversityViewTrackerProps) {
  const lastTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    const send = () => {
      if (!canSendAnalytics()) return;
      const key = `${universityId}:${universitySlug}`;
      if (lastTrackedRef.current === key) return;
      lastTrackedRef.current = key;

      trackViewUniversity({
        university_id: universityId,
        university_slug: universitySlug,
        name,
      });
    };

    send();
    window.addEventListener("collegeall:ga-ready", send);
    return () => {
      window.removeEventListener("collegeall:ga-ready", send);
    };
  }, [universityId, universitySlug, name]);

  return null;
}

interface CourseViewTrackerProps {
  courseId: string;
  courseSlug: string;
  universityId: string;
  level: string;
}

/** Fires GA4 `view_course` once per course detail page view. */
export function CourseViewTracker({
  courseId,
  courseSlug,
  universityId,
  level,
}: CourseViewTrackerProps) {
  const lastTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    const send = () => {
      if (!canSendAnalytics()) return;
      const key = `${universityId}:${courseId}:${courseSlug}`;
      if (lastTrackedRef.current === key) return;
      lastTrackedRef.current = key;

      trackViewCourse({
        course_id: courseId,
        course_slug: courseSlug,
        university_id: universityId,
        level,
      });
    };

    send();
    window.addEventListener("collegeall:ga-ready", send);
    return () => {
      window.removeEventListener("collegeall:ga-ready", send);
    };
  }, [courseId, courseSlug, universityId, level]);

  return null;
}
