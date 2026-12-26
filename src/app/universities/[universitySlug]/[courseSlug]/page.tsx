import type { Metadata } from "next";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import {
  CourseRouteBody,
  buildCourseMetadata,
  getAllCourseStaticParams,
} from "@/features/universities/server";

export const instant = false;

export function generateStaticParams() {
  return getAllCourseStaticParams();
}

export async function generateMetadata({
  params,
}: PageProps<"/universities/[universitySlug]/[courseSlug]">): Promise<Metadata> {
  const { universitySlug, courseSlug } = await params;
  return buildCourseMetadata(universitySlug, courseSlug);
}

export default async function CourseDetailPage({
  params,
}: PageProps<"/universities/[universitySlug]/[courseSlug]">) {
  const { universitySlug, courseSlug } = await params;

  return (
    <div className="flex min-h-full flex-col bg-surface-page">
      <Header currentPath="/universities/" universitySlug={universitySlug} />
      <main className="flex-1">
        <CourseRouteBody universitySlug={universitySlug} courseSlug={courseSlug} />
      </main>
      <Footer />
    </div>
  );
}
