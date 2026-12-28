"use client";

import Image from "next/image";
import { useState } from "react";

export interface ResolvedUniversityVideoItem {
  readonly id: string;
  readonly title: string;
  readonly category?: string | undefined;
}

interface UniversityVideoPlayerProps {
  items: readonly ResolvedUniversityVideoItem[];
}

function PlayBadgeIcon({ size }: { readonly size: "lg" | "sm" }) {
  return (
    <span
      aria-hidden="true"
      className={size === "lg" ? "uvs-play-btn is-lg" : "uvs-play-btn is-sm"}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={size === "lg" ? "uvs-play-triangle is-lg" : "uvs-play-triangle is-sm"}
      >
        <path d="M8.5 6.5L18 12L8.5 17.5V6.5Z" fill="#ffffff" />
      </svg>
    </span>
  );
}

export function UniversityVideoPlayer({ items }: UniversityVideoPlayerProps) {
  const [visibleItems, setVisibleItems] = useState<readonly ResolvedUniversityVideoItem[]>(() =>
    items.slice(0, 4),
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, true>>({});

  const featured = visibleItems[0];
  if (!featured) return null;

  const sideItems = visibleItems.slice(1, 4);

  function markThumbFailed(id: string) {
    setFailedThumbIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }

  function handleSelectSideVideo(sideIndex: number) {
    const swapIndex = sideIndex + 1;
    setVisibleItems((prev) => {
      const currentFeatured = prev[0];
      const nextFeatured = prev[swapIndex];
      if (!currentFeatured || !nextFeatured) return prev;
      const updated = [...prev];
      updated[0] = nextFeatured;
      updated[swapIndex] = currentFeatured;
      return updated;
    });
    setIsPlaying(true);
  }

  return (
    <div className={sideItems.length > 0 ? "uvs-grid" : "uvs-grid is-single"}>
      {/* Featured Video Box (16:9 click-to-load facade) */}
      <div className="uvs-featured-col">
        <div className="uvs-featured-frame">
          {isPlaying ? (
            <iframe
              key={featured.id}
              src={`https://www.youtube.com/embed/${featured.id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
              title={featured.title}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="uvs-featured-iframe"
            />
          ) : (
            <button
              type="button"
              aria-label={`Play video: ${featured.title}`}
              onClick={() => setIsPlaying(true)}
              className="uvs-featured-btn"
            >
              {failedThumbIds[featured.id] ? (
                <div aria-hidden="true" className="uvs-thumb-fallback" />
              ) : (
                <Image
                  src={`https://i.ytimg.com/vi/${featured.id}/hqdefault.jpg`}
                  alt={featured.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1023px) 100vw, 700px"
                  onError={() => markThumbFailed(featured.id)}
                  className="uvs-featured-img"
                />
              )}

              <PlayBadgeIcon size="lg" />

              <div aria-hidden="true" className="uvs-featured-scrim" />

              <div className="uvs-featured-meta">
                <span className="uvs-featured-tag">FEATURED</span>
                <p className="uvs-featured-title">{featured.title}</p>
              </div>
            </button>
          )}
        </div>

        <a
          href={`https://www.youtube.com/watch?v=${featured.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="uvs-watch-link"
        >
          Watch on YouTube ↗
        </a>
      </div>

      {/* Side Video List (up to 3 items desktop stacked / mobile horizontal swipe) */}
      {sideItems.length > 0 ? (
        <div className="uvs-side-list">
          {sideItems.map((video, index) => (
            <button
              key={video.id}
              type="button"
              aria-label={`Play video: ${video.title}`}
              onClick={() => handleSelectSideVideo(index)}
              className="uvs-side-card"
            >
              <div className="uvs-side-thumb-wrap">
                {failedThumbIds[video.id] ? (
                  <div aria-hidden="true" className="uvs-thumb-fallback" />
                ) : (
                  <Image
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.title}
                    fill
                    loading="lazy"
                    sizes="194px"
                    onError={() => markThumbFailed(video.id)}
                    className="uvs-side-thumb-img"
                  />
                )}
                <PlayBadgeIcon size="sm" />
              </div>

              <div className="uvs-side-copy">
                {video.category ? <span className="uvs-side-cat">{video.category}</span> : null}
                <p className="uvs-side-title">{video.title}</p>
              </div>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
