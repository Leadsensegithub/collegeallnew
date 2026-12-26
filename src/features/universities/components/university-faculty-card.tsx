"use client";

import { Star, User } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import type { UniversityFacultyMember } from "../types";

interface FacultyCardProps {
  readonly member: UniversityFacultyMember;
  readonly defaultOrganization: string;
  readonly defaultOrganizationLogo?: string | undefined;
}

function LinkedInGlyph() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="ush-fac-li-icon">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

/**
 * Reusable Faculty Card matching the Learner Profiles structure:
 * circular faculty photo left, name & organization logo right, divider,
 * designation & verified background details, and LinkedIn / official profile footer link.
 */
export function FacultyCard({
  member,
  defaultOrganization,
  defaultOrganizationLogo,
}: FacultyCardProps) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const photoSrc = (member.photo ?? member.photoUrl)?.trim();
  const showPhoto = Boolean(photoSrc && !photoFailed);

  const orgName = member.organization?.trim() || defaultOrganization;
  const orgLogoSrc = (member.companyLogo ?? defaultOrganizationLogo)?.trim();
  const showOrgLogo = Boolean(orgLogoSrc && !logoFailed);

  const background = member.background?.trim();
  const linkedinUrl = member.linkedinUrl?.trim();

  return (
    <li className="ush-card ush-fac-card">
      <div className="ush-fac-top">
        <div
          className="ush-fac-avatar"
          aria-hidden={showPhoto ? undefined : true}
        >
          {showPhoto && photoSrc ? (
            <Image
              src={photoSrc}
              alt={`${member.name} — ${member.role}`}
              fill
              sizes="64px"
              loading="lazy"
              unoptimized
              onError={() => setPhotoFailed(true)}
              className="ush-fac-avatar-img"
            />
          ) : (
            <User aria-hidden="true" className="ush-fac-avatar-placeholder" />
          )}
        </div>

        <div className="ush-fac-identity">
          <h3 className="ush-fac-name">{member.name}</h3>
          {showOrgLogo && orgLogoSrc ? (
            <div className="ush-fac-org-wrap">
              <Image
                src={orgLogoSrc}
                alt={`${orgName} logo`}
                width={136}
                height={26}
                loading="lazy"
                unoptimized
                onError={() => setLogoFailed(true)}
                className="ush-fac-org-logo"
              />
            </div>
          ) : orgName ? (
            <p className="ush-fac-org-fallback">{orgName}</p>
          ) : null}
        </div>
      </div>

      <hr aria-hidden="true" className="ush-fac-divider" />

      <div className="ush-fac-details">
        <p className="ush-fac-row">
          <User aria-hidden="true" className="ush-fac-icon is-pink" />
          <span className="ush-fac-role-text">{member.role}</span>
        </p>

        {background ? (
          <p className="ush-fac-row">
            <Star aria-hidden="true" className="ush-fac-icon is-gold" />
            <span className="ush-fac-bg-text">{background}</span>
          </p>
        ) : null}
      </div>

      {linkedinUrl ? (
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="ush-fac-li-link"
        >
          <LinkedInGlyph />
          <span>LinkedIn Profile</span>
        </a>
      ) : null}
    </li>
  );
}
