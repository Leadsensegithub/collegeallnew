import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

import { UNIVERSITIES_CATALOG } from "./data/catalog";
import { EducationJourneyBanner } from "./components/education-journey-banner";
import { UniversityDirectoryExplorer } from "./components/university-directory-explorer";

export function UniversitiesPage() {
  return (
    <div className="flex min-h-full flex-col bg-surface-page">
      <Header currentPath="/universities/" />
      <main className="flex-1">
        <h1 className="sr-only">View All Universities</h1>
        <UniversityDirectoryExplorer universities={UNIVERSITIES_CATALOG} />
        <EducationJourneyBanner />
      </main>
      <Footer />
    </div>
  );
}
