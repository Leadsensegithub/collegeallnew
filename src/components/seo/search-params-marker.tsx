import { Suspense } from "react";

type SearchParamsPromise = Promise<Record<string, string | string[] | undefined>>;

async function AwaitedSearchParams({ searchParams }: { searchParams: SearchParamsPromise }) {
  await searchParams;
  return null;
}

/**
 * Satisfies Next.js Cache Components when `generateMetadata` inspects `searchParams`
 * on filterable listing routes while keeping the static shell prerenderable.
 */
export function ListingSearchParamsBoundary({
  searchParams,
}: {
  searchParams: SearchParamsPromise;
}) {
  return (
    <Suspense fallback={null}>
      <AwaitedSearchParams searchParams={searchParams} />
    </Suspense>
  );
}
