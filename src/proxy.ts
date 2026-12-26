import { NextResponse, type NextRequest } from "next/server";

import { NOINDEX_HEADER_VALUE, resolveIndexingPolicy } from "@/lib/indexing";

/**
 * Runtime safeguards (evaluated per request, from the RUNTIME environment):
 *
 * `X-Robots-Tag: noindex` on every response unless indexing is allowed,
 * so a staging build can never be indexed by mistake. robots.txt and
 * <meta name="robots"> are fixed at build time; this covers runtime.
 */
export function proxy(_request: NextRequest) {
  const blockIndexing = !resolveIndexingPolicy(process.env).allowIndexing;

  const response = NextResponse.next();
  if (blockIndexing) response.headers.set("X-Robots-Tag", NOINDEX_HEADER_VALUE);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
