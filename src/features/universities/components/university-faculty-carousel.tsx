"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import type { UniversityFacultyMember } from "../types";

const AVATAR_GRADIENTS = [
  "linear-gradient(145deg, #dbe8ff 0%, #93b6f5 100%)",
  "linear-gradient(145deg, #e7e2ff 0%, #b7a8f5 100%)",
  "linear-gradient(145deg, #dff3ea 0%, #8fd3b3 100%)",
  "linear-gradient(145deg, #fff0cf 0%, #f5cf7a 100%)",
  "linear-gradient(145deg, #ffe2e2 0%, #f5a3a3 100%)",
] as const;

function FacultyAvatar({
  member,
  index,
}: {
  readonly member: UniversityFacultyMember;
  readonly index: number;
}) {
  const [imageError, setImageError] = useState(false);
  const photoUrl = member.photoUrl?.trim();
  const showPhoto = Boolean(photoUrl && !imageError);
  const gradient = AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length] ?? AVATAR_GRADIENTS[0];

  if (showPhoto && photoUrl) {
    return (
      <div className="ufs-avatar-wrap">
        <Image
          src={photoUrl}
          alt={member.name}
          width={84}
          height={84}
          unoptimized
          onError={() => setImageError(true)}
          className="ufs-avatar-img"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      style={{ background: gradient }}
      className="ufs-avatar-wrap is-placeholder"
    >
      <svg viewBox="0 0 64 64" fill="none" className="ufs-avatar-silhouette">
        <circle cx="32" cy="23" r="10.5" fill="#ffffff" />
        <path d="M13 56C14.5 42.5 22 36 32 36C42 36 49.5 42.5 51 56" fill="#ffffff" />
      </svg>
    </div>
  );
}

export function UniversityFacultyCarousel({
  faculty,
}: {
  readonly faculty: readonly UniversityFacultyMember[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function handleScroll() {
    const track = trackRef.current;
    if (!track || faculty.length <= 1) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) return;

    const firstCard = track.firstElementChild as HTMLElement | null;
    const stepWidth = firstCard ? firstCard.offsetWidth + 12 : maxScroll / (faculty.length - 1);
    const nextIndex = Math.min(
      faculty.length - 1,
      Math.max(0, Math.round(track.scrollLeft / stepWidth)),
    );
    setActiveIndex(nextIndex);
  }

  function scrollToCard(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement | undefined;
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    setActiveIndex(index);
  }

  return (
    <>
      <div ref={trackRef} onScroll={handleScroll} className="ufs-track">
        {faculty.map((member, index) => {
          const badgeText = (member.tag?.trim() || "FACULTY").toUpperCase();
          return (
            <article key={`${member.name}-${index}`} className="ufs-card">
              <FacultyAvatar member={member} index={index} />
              <h3 className="ufs-name">{member.name}</h3>
              <p className="ufs-role" title={member.role}>
                {member.role}
              </p>
              <span className="ufs-tag">{badgeText}</span>
            </article>
          );
        })}
      </div>

      {faculty.length > 1 ? (
        <div role="tablist" aria-label="Faculty slides" className="ufs-dots">
          {faculty.map((member, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={`${member.name}-dot-${index}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View faculty member ${index + 1}: ${member.name}`}
                onClick={() => scrollToCard(index)}
                className={isActive ? "ufs-dot is-active" : "ufs-dot"}
              />
            );
          })}
        </div>
      ) : null}
    </>
  );
}
