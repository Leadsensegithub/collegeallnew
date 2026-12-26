import { cacheLife } from "next/cache";

/**
 * Fetches a YouTube video's original title via YouTube's public oEmbed endpoint.
 * Cached on the server for days; enforces a 4s timeout and never throws.
 */
export async function getYoutubeTitle(id: string): Promise<string | undefined> {
  "use cache";
  cacheLife("days");

  const trimmedId = id.trim();
  if (!trimmedId) return undefined;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4000);

  try {
    const watchUrl = `https://www.youtube.com/watch?v=${trimmedId}`;
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`;

    const response = await fetch(oembedUrl, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });

    if (!response.ok) return undefined;

    const payload: unknown = await response.json();
    if (
      typeof payload === "object" &&
      payload !== null &&
      "title" in payload &&
      typeof (payload as { title?: unknown }).title === "string"
    ) {
      const title = (payload as { title: string }).title.trim();
      return title || undefined;
    }

    return undefined;
  } catch {
    return undefined;
  } finally {
    clearTimeout(timeoutId);
  }
}
