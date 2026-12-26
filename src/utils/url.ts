import type { PathParams, QueryParams } from "@/types/api";

/**
 * Replace `:name` segments in a path template with URL-encoded values.
 * Throws if a placeholder has no value, so a request is never sent to a
 * half-built URL.
 */
export function buildPath(template: string, params: PathParams = {}): string {
  return template.replace(/:([A-Za-z0-9_]+)/g, (_match, name: string) => {
    const value = params[name];
    if (value === undefined) {
      throw new Error(`Missing path parameter "${name}" for ${template}`);
    }
    return encodeURIComponent(String(value));
  });
}

/** Append query parameters. `null`/`undefined` values are skipped. */
export function withQuery(path: string, query: QueryParams = {}): string {
  const search = new URLSearchParams();
  for (const [key, raw] of Object.entries(query)) {
    const values = Array.isArray(raw) ? raw : [raw];
    for (const value of values) {
      if (value !== null && value !== undefined) search.append(key, String(value));
    }
  }
  const qs = search.toString();
  if (!qs) return path;
  return `${path}${path.includes("?") ? "&" : "?"}${qs}`;
}

/** Join a base URL (no trailing slash) and an absolute path. */
export function joinUrl(base: string, path: string): string {
  return `${base.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

/**
 * Remove the query string and fragment. Use before putting any URL or path
 * into logs or error messages: query strings can carry search terms, emails
 * or tokens.
 */
export function stripQuery(urlOrPath: string): string {
  const cut = urlOrPath.search(/[?#]/);
  return cut === -1 ? urlOrPath : urlOrPath.slice(0, cut);
}
