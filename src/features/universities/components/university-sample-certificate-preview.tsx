"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface UniversitySampleCertificatePreviewProps {
  readonly image: string;
  readonly alt: string;
}

export function UniversitySampleCertificatePreview({
  image,
  alt,
}: UniversitySampleCertificatePreviewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus({ preventScroll: true });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <div className="usc-cert-card">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`View larger ${alt}`}
          className="usc-cert-trigger"
        >
          <Image
            src={image}
            alt={alt}
            width={860}
            height={600}
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 480px"
            className="usc-cert-img"
          />
        </button>
      </div>

      {isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={handleClose}
          className="usc-lightbox-backdrop"
        >
          <div onClick={(event) => event.stopPropagation()} className="usc-lightbox-dialog">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              aria-label="Close certificate preview"
              className="usc-lightbox-close"
            >
              <X aria-hidden="true" size={18} strokeWidth={2.4} />
            </button>
            <Image
              src={image}
              alt={alt}
              width={860}
              height={600}
              sizes="(max-width: 900px) 92vw, 860px"
              className="usc-lightbox-img"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
