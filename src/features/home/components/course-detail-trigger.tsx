"use client";

import { ArrowRight } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { ApplyEnquiryDialog } from "./apply-enquiry-dialog";

interface CourseDetailTriggerProps {
  title: string;
  description: string;
  summary: string;
  highlights: readonly string[];
}

export function CourseDetailTrigger({
  title,
  description,
  summary,
  highlights,
}: CourseDetailTriggerProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`Explore ${title}`}
          className="mt-auto flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-transform hover:scale-105 hover:bg-primary-hover"
        >
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 text-sm text-ink">
          <p className="leading-relaxed text-ink-muted">{summary}</p>
          <div>
            <p className="font-semibold text-ink-strong">Key Focus Areas</p>
            <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2 text-ink-muted">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <DialogFooter>
          <ApplyEnquiryDialog
            triggerLabel={`Apply for ${title}`}
            triggerVariant="primary"
            defaultCourse={title}
            title={`Apply for ${title}`}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
