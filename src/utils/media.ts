/**
 * Builds a usable media URL from relative paths or passes through full URLs/local public paths.
 * Uses `NEXT_PUBLIC_MEDIA_BASE_URL` when a relative CMS/storage key is returned without a leading slash.
 */
export function resolveUniversityMediaUrl(rawPath?: string | null): string | undefined {
  const trimmed = rawPath?.trim();
  if (!trimmed) return undefined;
  if (/^(https?:|data:|\/)/i.test(trimmed)) {
    return trimmed;
  }
  const baseUrl = process.env.NEXT_PUBLIC_MEDIA_BASE_URL?.trim().replace(/\/+$/, "");
  return baseUrl ? `${baseUrl}/${trimmed.replace(/^\/+/, "")}` : `/${trimmed}`;
}
