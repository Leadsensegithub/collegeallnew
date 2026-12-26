import type { Metadata } from "next";
import { Suspense } from "react";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Skeleton } from "@/components/ui/skeleton";
import { ScholarshipApplicationForm } from "@/features/scholarships/components/scholarship-application-form";
import {
  getAllProgrammeSelectionOptions,
  resolveVerifiedProgrammeContext,
} from "@/features/scholarships/server/resolve-programme";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Check Your Scholarship Eligibility — CollegeAll",
  description:
    "Fill in your personal and academic details to check your scholarship eligibility across partner universities on CollegeAll.",
  path: "/scholarships/apply/",
});

function readSingleParam(value: string | string[] | undefined): string | undefined {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }
  if (Array.isArray(value) && value[0]) {
    const trimmed = value[0].trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }
  return undefined;
}

async function ScholarshipApplyContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedParams = await searchParams;
  const universitySlug = readSingleParam(resolvedParams.university);
  const programmeSlug = readSingleParam(resolvedParams.program);

  const initialProgramme = resolveVerifiedProgrammeContext({
    universitySlug,
    programmeSlug,
  });

  const availableProgrammes = initialProgramme ? undefined : getAllProgrammeSelectionOptions();

  return (
    <ScholarshipApplicationForm
      initialProgramme={initialProgramme}
      availableProgrammes={availableProgrammes}
    />
  );
}

function ScholarshipApplySkeleton() {
  return (
    <div role="status" aria-label="Loading scholarship application form" className="space-y-4">
      <Skeleton className="h-24 w-full rounded-2xl" />
      <Skeleton className="h-96 w-full rounded-2xl" />
    </div>
  );
}

export default function ScholarshipApplyPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <div className="flex min-h-full flex-col bg-surface-page">
      <Header currentPath="/universities/" />
      <main className="flex-1 bg-linear-to-b from-surface-sky/70 via-surface-page to-surface-page py-8 sm:py-12">
        <div className="container-site max-w-4xl">
          <div className="mb-6">
            <span className="inline-flex items-center rounded-full border border-brand-200 bg-surface px-3 py-1 text-xs font-bold tracking-wider text-primary uppercase">
              Scholarship Eligibility Check
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Check Your Scholarship Eligibility
            </h1>
            <p className="mt-1.5 text-sm text-ink-muted sm:text-base">
              Fill in your details to check your eligibility for available scholarships.
            </p>
          </div>

          <Suspense fallback={<ScholarshipApplySkeleton />}>
            <ScholarshipApplyContent searchParams={searchParams} />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
}
