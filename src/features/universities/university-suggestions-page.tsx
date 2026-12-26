import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

import { EducationJourneyBanner } from "./components/education-journey-banner";
import { UniversitySuggestionsExplorer } from "./components/university-suggestions-explorer";

export function UniversitySuggestionsPage() {
  return (
    <div className="flex min-h-full flex-col bg-surface-page">
      <Header currentPath="/universities/" />
      <main className="flex-1">
        <UniversitySuggestionsExplorer />
        <EducationJourneyBanner />
      </main>
      <Footer />
    </div>
  );
}
