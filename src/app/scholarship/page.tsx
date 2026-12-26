import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

import { ScholarshipPageView } from "./components/scholarship-page-view";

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
