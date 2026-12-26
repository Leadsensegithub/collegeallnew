"use client";

import Image from "next/image";
import { useState } from "react";

import { ApplyEnquiryDialog } from "./apply-enquiry-dialog";

interface CounsellorAvatarProps {
  src: string;
}

/**
 * Circular avatar for a counsellor photo that swaps cleanly to a simple
 * person glyph if the image asset is not yet present or fails to load.
 */
export function CounsellorAvatar({ src }: CounsellorAvatarProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <span className="ccs-avatar-fallback" aria-hidden="true">
        <svg viewBox="0 0 24 24" width={26} height={26} fill="currentColor">
          <circle cx="12" cy="8.5" r="4" />
          <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0z" />
        </svg>
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt=""
      width={56}
      height={56}
      sizes="(max-width: 1023px) 48px, 56px"
      className="ccs-avatar-img"
      onError={() => setHasError(true)}
    />
  );
}

interface CounsellorCtaButtonProps {
  label: string;
}

/**
 * Real `<button type="button">` that opens the shared "Talk to a Counsellor"
 * modal dialog in controlled mode without altering the dialog itself.
 */
export function CounsellorCtaButton({ label }: CounsellorCtaButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className="ccs-btn" onClick={() => setOpen(true)}>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width={17}
          height={17}
          fill="none"
          stroke="#0a1230"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        <span lang="ta">{label}</span>
      </button>

      <ApplyEnquiryDialog
        variant="counsellor"
        triggerLabel="Talk to a Counsellor"
        open={open}
        onOpenChange={setOpen}
        hideTrigger
      />
    </>
  );
}
