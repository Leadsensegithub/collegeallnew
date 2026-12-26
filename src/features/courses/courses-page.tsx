import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { UNIVERSITIES_CATALOG } from "@/features/universities/server";

import { CoursesExplorer } from "./components/courses-explorer";
import { COURSES_DIRECTORY } from "./data/courses-catalog-data";

export function CoursesPage() {
  return (
    <div className="flex min-h-full flex-col bg-surface-page">
      <Header currentPath="/courses/" />
      <main className="flex-1">
        <CoursesExplorer
          coursesCatalog={COURSES_DIRECTORY}
          totalUniversities={UNIVERSITIES_CATALOG.length}
        />
      </main>
      <Footer />
    </div>
  );
}
