"use client";

import { ArrowRight, Building2, CheckCircle2, Landmark, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { trackApplyNow } from "@/lib/analytics";
import { getUniversityMedia } from "@/lib/university-media";

import type { UniversityEntry } from "../types";

interface UniversityDetailDialogProps {
  university: UniversityEntry | null;
  onClose: () => void;
}

export function UniversityDetailDialog({ university, onClose }: UniversityDetailDialogProps) {
  const media = university ? getUniversityMedia(university) : undefined;
  const locationText = university
    ? university.city && university.state
      ? `${university.city}, ${university.state}`
      : university.country || null
    : null;

  return (
    <Dialog open={university !== null} onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <DialogContent className="max-w-lg overflow-hidden">
        {university ? (
          <>
            {media?.cover ? (
              <div className="-mx-6 -mt-6 mb-2 h-40 overflow-hidden border-b border-border bg-surface-sky">
                <Image
                  src={media.cover}
                  alt={`${university.name} campus`}
                  width={1200}
                  height={520}
                  sizes="(max-width: 640px) 100vw, 560px"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}

            <DialogHeader>
              <div className="flex items-center gap-3">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-page p-2">
                  {media?.logo ? (
                    <Image
                      src={media.logo}
                      alt={`${university.name} logo`}
                      width={48}
                      height={48}
                      sizes="48px"
                      className="h-10 w-auto max-w-full object-contain"
                    />
                  ) : (
                    <Landmark aria-hidden="true" className="size-6 text-primary" />
                  )}
                </div>
                <div className="min-w-0">
                  <DialogTitle className="text-lg leading-snug">{university.name}</DialogTitle>
                  {locationText || university.universityType ? (
                    <DialogDescription className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                      {locationText ? (
                        <span className="inline-flex items-center gap-1">
                          <MapPin aria-hidden="true" className="size-3.5" />
                          {locationText}
                        </span>
                      ) : null}
                      {locationText && university.universityType ? (
                        <span aria-hidden="true">•</span>
                      ) : null}
                      {university.universityType ? (
                        <span className="inline-flex items-center gap-1">
                          <Building2 aria-hidden="true" className="size-3.5" />
                          {university.universityType}
                        </span>
                      ) : null}
                    </DialogDescription>
                  ) : null}
                </div>
              </div>
            </DialogHeader>

            <div className="flex flex-col gap-4 text-sm">
              {university.overview ? (
                <p className="leading-relaxed text-ink-muted">{university.overview}</p>
              ) : null}

              {university.courseCategory ? (
                <div>
                  <p className="font-semibold text-ink-strong">Course Category</p>
                  <Badge variant="primary" className="mt-1.5">
                    {university.courseCategory}
                  </Badge>
                </div>
              ) : null}

              {university.courseTypes.length > 0 ? (
                <div>
                  <p className="font-semibold text-ink-strong">Available Study Modes</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {university.courseTypes.map((mode) => (
                      <Badge key={mode} variant="neutral">
                        {mode}
                      </Badge>
                    ))}
                  </div>
                </div>
              ) : null}

              {university.highlights.length > 0 ? (
                <div>
                  <p className="font-semibold text-ink-strong">Highlights</p>
                  <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                    {university.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-ink-muted">
                        <CheckCircle2
                          aria-hidden="true"
                          className="size-3.5 shrink-0 text-primary"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {university.accreditation && university.accreditation.length > 0 ? (
                <div>
                  <p className="font-semibold text-ink-strong">Accreditation</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {university.accreditation.map((acc) => (
                      <Badge key={acc} variant="neutral">
                        {acc}
                      </Badge>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                Close
              </Button>
              <Button asChild variant="primary">
                <Link
                  href="/#apply"
                  onClick={() => {
                    trackApplyNow({
                      university_id: university.id,
                      university_slug: university.slug,
                      placement: "university_detail_dialog",
                    });
                    onClose();
                  }}
                >
                  Apply Now <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
