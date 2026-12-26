import type { Metadata } from "next";
import Link from "next/link";

import { StatusPanel } from "@/components/feedback/status-panel";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col">
      <StatusPanel
        eyebrow="404"
        title="Page not found"
        description="The page you are looking for does not exist or has moved."
      >
        <Link
          href="/"
          className="rounded-md bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800"
        >
          Go to the homepage
        </Link>
      </StatusPanel>
    </main>
  );
}
