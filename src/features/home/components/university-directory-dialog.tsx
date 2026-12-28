"use client";

import { ArrowRight, MapPin } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { PARTNER_UNIVERSITIES } from "../data/homepage-content";
import { ApplyEnquiryDialog } from "./apply-enquiry-dialog";
import { ResilientHomeImage } from "./resilient-home-image";

export function UniversityDirectoryDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="navy" size="sm" className="mt-4">
          View All Universities <ArrowRight aria-hidden="true" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Partner Universities</DialogTitle>
          <DialogDescription>
            Explore accredited institutions and request admission details for your preferred campus.
          </DialogDescription>
        </DialogHeader>
        <ul className="grid gap-3 sm:grid-cols-2">
          {PARTNER_UNIVERSITIES.map((uni) => (
            <li
              key={uni.name}
              className="flex items-center justify-between gap-3 rounded-card border border-border bg-surface-page p-3.5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative flex size-14 shrink-0 items-center justify-center rounded-lg bg-surface p-1.5 ring-1 ring-border">
                  <ResilientHomeImage
                    src={uni.logo}
                    alt={`${uni.name} logo`}
                    fallbackLabel={uni.name}
                    width={56}
                    height={56}
                    sizes="56px"
                    className="h-10 w-auto max-w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink-strong">{uni.name}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-muted">
                    <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
                    {uni.location}
                  </p>
                </div>
              </div>
              <ApplyEnquiryDialog
                triggerLabel="Enquire"
                triggerVariant="outline"
                triggerSize="sm"
                defaultUniversity={uni.name}
                showArrow={false}
                title={`Enquire about ${uni.name}`}
              />
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
