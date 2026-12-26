"use client";

import Link from "next/link";

import { StatusPanel } from "@/components/feedback/status-panel";
import { getUserMessage } from "@/services/api/api-error";

/**
 * Route-level error boundary.
 *
 * Shows a generic message only. In production, Next.js replaces Server
 * Component error messages with a digest; we show that digest as a support
 * reference and nothing else (no message, no stack).
 */
export default function RouteError({ error, retry }: { error: unknown; retry: () => void }) {
  const digest = getDigest(error);
  return (
    <main className="flex flex-1 flex-col">
      <StatusPanel role="alert" title="Something went wrong" description={getUserMessage(error)}>
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-md bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800"
        >
          Try again
        </button>
        <Link href="/" className="rounded-md border border-neutral-300 px-4 py-2 font-medium">
          Go to the homepage
        </Link>
      </StatusPanel>
      {digest ? (
        <p className="pb-8 text-center text-xs text-neutral-500">Reference: {digest}</p>
      ) : null}
    </main>
  );
}

function getDigest(error: unknown): string | undefined {
  if (typeof error === "object" && error !== null && "digest" in error) {
    const digest = (error as { digest: unknown }).digest;
    if (typeof digest === "string" && /^[A-Za-z0-9-]{1,64}$/.test(digest)) return digest;
  }
  return undefined;
}
