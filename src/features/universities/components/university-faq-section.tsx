"use client";

import { ChevronDown, HelpCircle } from "lucide-react";
import { useId, useState } from "react";

import { cn } from "@/utils/cn";

import type { FaqRecord } from "../types";

export function UniversityFaqSection({ faqs }: { faqs: readonly FaqRecord[] }) {
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(() =>
    faqs[0] ? new Set([faqs[0].id]) : new Set(),
  );
  const baseId = useId();

  if (faqs.length === 0) return null;

  const allExpanded = openIds.size === faqs.length;

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds(new Set());
      return;
    }
    setOpenIds(new Set(faqs.map((faq) => faq.id)));
  };

  return (
    <section
      aria-labelledby="university-faq-heading"
      className="rounded-card border border-border bg-surface p-5 shadow-card sm:p-7 lg:p-8"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="rounded-2xl border border-brand-100 bg-linear-to-b from-surface-sky/80 to-surface p-5 lg:sticky lg:top-24">
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-surface text-primary shadow-sm ring-1 ring-brand-100">
              <HelpCircle aria-hidden="true" className="size-5.5" />
            </span>

            <h2
              id="university-faq-heading"
              className="mt-4 text-xl leading-snug font-bold text-navy sm:text-2xl"
            >
              Frequently Asked Questions
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Verified answers on approvals, fees, learning modes, billing, and admissions.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-4">
              <span className="inline-flex items-center rounded-full bg-surface px-3 py-1 text-xs font-semibold text-navy ring-1 ring-border">
                {faqs.length} Verified {faqs.length === 1 ? "Answer" : "Answers"}
              </span>

              {faqs.length > 1 ? (
                <button
                  type="button"
                  onClick={toggleAll}
                  className="cursor-pointer text-xs font-semibold text-primary transition-colors hover:text-primary-hover hover:underline"
                >
                  {allExpanded ? "Collapse all" : "Expand all"}
                </button>
              ) : null}
            </div>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {faqs.map((faq, index) => {
            const isOpen = openIds.has(faq.id);
            const panelId = `${baseId}-${faq.id}`;
            const orderLabel = String(index + 1).padStart(2, "0");

            return (
              <div
                key={faq.id}
                className={cn(
                  "overflow-hidden rounded-2xl border transition-all duration-200",
                  isOpen
                    ? "border-brand-300 bg-surface shadow-card"
                    : "border-border bg-surface-page/55 hover:border-brand-200 hover:bg-surface",
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(faq.id)}
                  className="flex w-full cursor-pointer items-start justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-surface-sky/35 sm:gap-4 sm:px-5 sm:py-4"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors",
                        isOpen
                          ? "bg-primary text-primary-foreground shadow-xs"
                          : "bg-brand-50 text-primary",
                      )}
                    >
                      {orderLabel}
                    </span>

                    <div className="min-w-0">
                      <span className="inline-flex items-center rounded-full bg-surface-sky px-2.5 py-0.5 text-[0.6875rem] font-semibold text-primary">
                        {faq.category}
                      </span>
                      <p className="mt-1.5 text-sm leading-snug font-bold text-navy sm:text-[0.9375rem]">
                        {faq.question}
                      </p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors",
                      isOpen
                        ? "border-brand-200 bg-surface-sky text-primary"
                        : "border-border bg-surface text-ink-muted",
                    )}
                  >
                    <ChevronDown
                      className={cn(
                        "size-4 transition-transform duration-200",
                        isOpen && "rotate-180",
                      )}
                    />
                  </span>
                </button>

                <div
                  id={panelId}
                  aria-hidden={!isOpen}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-border/70 bg-surface-sky/25 py-3.5 pr-4 pl-14 text-sm leading-relaxed text-ink-muted sm:py-4 sm:pr-5 sm:pl-15">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
