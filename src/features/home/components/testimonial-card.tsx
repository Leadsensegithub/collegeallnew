"use client";

import Image, { type StaticImageData } from "next/image";
import { useState, type ReactNode } from "react";

import { Card } from "@/components/ui/card";
import { PaginationDots } from "@/components/ui/pagination-dots";
import { cn } from "@/utils/cn";

export interface Testimonial {
  quote: string;
  name: string;
  /** Course and institution, e.g. "B.Sc Computer Science, ...". */
  detail: string;
  image?: { src: string | StaticImageData; alt: string } | undefined;
}

interface TestimonialCardProps {
  /**
   * VERIFIED testimonials only (real student, written consent). For previews
   * use clearly labelled development samples. Never fabricate reviews.
   */
  testimonials: readonly Testimonial[];
  /** Optional element above the quote, e.g. a "Development sample" badge. */
  notice?: ReactNode;
  className?: string;
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

/**
 * Student photo, quote, name and programme, with dot pagination when there
 * are several. Changing the slide is user-driven only (no autoplay), and the
 * quote region is announced politely.
 */
export function TestimonialCard({ testimonials, notice, className }: TestimonialCardProps) {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];
  if (!current) return null;

  return (
    <Card
      variant="panel"
      className={cn("flex flex-col justify-center gap-4 p-5 sm:p-6", className)}
    >
      <figure className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:text-left">
        <div className="relative size-32 shrink-0 overflow-hidden rounded-full bg-surface-sky ring-4 ring-surface-sky sm:size-36">
          {current.image ? (
            <Image
              src={current.image.src}
              alt={current.image.alt}
              fill
              sizes="144px"
              unoptimized
              className="object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-full w-full items-center justify-center text-3xl font-bold text-primary"
            >
              {initials(current.name)}
            </span>
          )}
        </div>
        <div className="flex flex-col gap-3" aria-live="polite">
          {notice}
          <blockquote className="relative text-base text-ink sm:pl-9">
            <span
              aria-hidden="true"
              className="text-4xl leading-none font-bold text-primary sm:absolute sm:top-0 sm:left-0"
            >
              “
            </span>
            <p className="inline sm:block">{current.quote}</p>
          </blockquote>
          <figcaption className="flex flex-col gap-0.5 sm:pl-9">
            <span className="flex items-center justify-center gap-2 font-semibold text-ink-strong sm:justify-start">
              <span aria-hidden="true" className="h-0.5 w-5 bg-ink-strong" />
              {current.name}
            </span>
            <span className="text-xs text-ink-muted">{current.detail}</span>
          </figcaption>
        </div>
      </figure>
      <PaginationDots
        count={testimonials.length}
        current={index}
        onSelect={setIndex}
        itemLabel="testimonial"
        className="justify-center"
      />
    </Card>
  );
}
