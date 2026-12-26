"use client";

import "./globals.css";

/**
 * Last-resort boundary for errors in the root layout. Replaces the whole
 * document, so it renders its own <html>/<body> and never shows error details.
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en-IN">
      <head>
        <title>Something went wrong</title>
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body className="flex min-h-screen items-center justify-center p-6">
        <main role="alert" className="max-w-md text-center">
          <h1 className="text-2xl font-bold">Something went wrong</h1>
          <p className="mt-3 text-neutral-700">
            We could not load this page. Please try again in a moment.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            className="mt-6 rounded-md bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
