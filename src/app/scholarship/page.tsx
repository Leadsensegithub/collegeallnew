import type { Metadata } from "next";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { buildMetadata } from "@/lib/seo/metadata";

import { ScholarshipPageView } from "./components/scholarship-page-view";

export const metadata: Metadata = buildMetadata({
  title: "Scholarships for Online & Higher Education Degrees",
  description:
    "Check your scholarship eligibility for online UG, PG, MBA, and doctorate programmes across CollegeAll partner universities with free admission guidance.",
  path: "/scholarship/",
});

export default function ScholarshipPage() {
  return (
    <div className="flex min-h-full flex-col">
      <Header currentPath="/scholarship/" />
      <main className="flex-1">
        <ScholarshipPageView />
      </main>
      <Footer />
    </div>
  );
}
