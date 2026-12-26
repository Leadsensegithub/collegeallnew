import { resolveIndexingPolicy } from "@/lib/indexing";

import { isProduction } from "./site";

export interface IndexableRecord {
  readonly slug?: string | null | undefined;
  readonly published?: boolean | undefined;
  readonly status?: string | undefined;
  readonly isPublic?: boolean | undefined;
  readonly noindex?: boolean | undefined;
  readonly isRedirect?: boolean | undefined;
  readonly redirectTo?: string | null | undefined;
  readonly canonicalAlias?: boolean | undefined;
  readonly privateRoute?: boolean | undefined;
}

const NON_INDEXABLE_STATUSES = new Set(["draft", "archived", "unpublished", "private"]);

/**
 * Global site-level indexing check: indexing is permitted only in production
 * deployments that explicitly allow search engine indexing (`SITE_INDEXING=allow`).
 */
export function shouldIndexSite(): boolean {
  return isProduction() && resolveIndexingPolicy(process.env).allowIndexing;
}

/**
 * Shared record-level indexability gate used by both `generateMetadata` and `sitemap.ts`.
 */
export function isIndexable(record?: IndexableRecord): boolean {
  if (!record) return true;

  if ("slug" in record && (!record.slug || record.slug.trim().length === 0)) {
    return false;
  }
  if (record.published === false || record.isPublic === false) {
    return false;
  }
  if (record.status && NON_INDEXABLE_STATUSES.has(record.status.trim().toLowerCase())) {
    return false;
  }
  if (
    record.noindex === true ||
    record.isRedirect === true ||
    Boolean(record.redirectTo && record.redirectTo.trim().length > 0) ||
    record.canonicalAlias === true ||
    record.privateRoute === true
  ) {
    return false;
  }

  return true;
}
