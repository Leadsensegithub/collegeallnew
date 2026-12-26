import { ArrowRight } from "lucide-react";
import { cacheLife } from "next/cache";

import type { UniversityEntry, UniversityProfile } from "../types";
import { getYoutubeTitle } from "./get-youtube-title";
import {
  type ResolvedUniversityVideoItem,
  UniversityVideoPlayer,
} from "./university-video-player";
import "./university-video-section.css";

interface UniversityVideoSectionProps {
  university: UniversityEntry;
  profile: UniversityProfile;
  headingId?: string | undefined;
  insideContainer?: boolean | undefined;
}

const PLACEHOLDER_TITLE_PATTERN = /^TITLE_\d+$/i;

function YouTubeChannelButton({
  channelUrl,
  className,
}: {
  readonly channelUrl: string;
  readonly className: string;
}) {
  return (
    <a href={channelUrl} target="_blank" rel="noopener noreferrer" className={className}>
      <span aria-hidden="true" className="uvs-yt-square">
        <svg viewBox="0 0 16 12" fill="none" className="uvs-yt-triangle">
          <path d="M6 2.5L11.5 6L6 9.5V2.5Z" fill="#ffffff" />
        </svg>
      </span>
      <span>Visit YouTube Channel</span>
      <ArrowRight aria-hidden="true" size={16} strokeWidth={2.3} />
    </a>
  );
}

export async function UniversityVideoSection({
  university,
  profile,
  headingId = "university-videos-heading",
  insideContainer = false,
}: UniversityVideoSectionProps) {
  "use cache";
  cacheLife("days");

  const videos = profile.videos;
  const items = videos?.items ?? [];

  if (!videos || items.length === 0) {
    return null;
  }

  const resolvedItems: ResolvedUniversityVideoItem[] = await Promise.all(
    items.map(async (item) => {
      const youtubeTitle = await getYoutubeTitle(item.id);
      const rawDataTitle = item.title?.trim();
      const validDataTitle =
        rawDataTitle && !PLACEHOLDER_TITLE_PATTERN.test(rawDataTitle) ? rawDataTitle : undefined;

      return {
        id: item.id,
        title: youtubeTitle || validDataTitle || "Watch on YouTube",
        ...(item.category ? { category: item.category } : {}),
      };
    }),
  );

  const channelUrl = videos.channelUrl?.trim();

  return (
    <section
      aria-labelledby={headingId}
      className={insideContainer ? "uvs-section is-boxed" : "uvs-section"}
    >
      <div className={insideContainer ? "uvs-inner" : "container-site"}>
        <div className="uvs-header-row">
          <div className="uvs-header-copy">
            <span className="uvs-pill">EXPLORE {university.shortName}</span>
            <h2 id={headingId} className="uvs-title">
              Discover {university.shortName} through videos
            </h2>
            <p className="uvs-sub-desktop">
              Watch programme overviews, student stories and faculty talks from the{" "}
              {university.shortName} Online channel.
            </p>
            <p className="uvs-sub-mobile">
              Programme overviews, student stories and faculty talks.
            </p>
          </div>

          {channelUrl ? (
            <YouTubeChannelButton
              channelUrl={channelUrl}
              className="uvs-channel-btn is-desktop"
            />
          ) : null}
        </div>

        <UniversityVideoPlayer items={resolvedItems} />

        {channelUrl ? (
          <div className="uvs-mobile-cta-wrap">
            <YouTubeChannelButton
              channelUrl={channelUrl}
              className="uvs-channel-btn is-mobile"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
