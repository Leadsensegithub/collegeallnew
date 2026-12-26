"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";

import { cn } from "@/utils/cn";

export interface EditorialFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface EditorialFaqAccordionProps {
  items: readonly EditorialFaqItem[];
  defaultOpenId?: string;
  className?: string;
}

export function EditorialFaqAccordion({
  items,
  defaultOpenId,
  className,
}: EditorialFaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);
  const baseId = useId();
  const shouldReduceMotion = Boolean(useReducedMotion());

  if (items.length === 0) return null;

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${baseId}-${item.id}`;
        return (
          <div
            key={item.id}
            className={cn(
              "overflow-hidden rounded-2xl border bg-surface transition-colors",
              isOpen ? "border-brand-300 shadow-card" : "border-border hover:border-border-strong",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-sky/50"
            >
              <span className="text-sm font-semibold text-ink-strong sm:text-base">
                {item.question}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "size-4.5 shrink-0 text-ink-muted transition-transform duration-200",
                  isOpen && "rotate-180 text-primary",
                )}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={
                    shouldReduceMotion ? { duration: 0 } : { duration: 0.22, ease: "easeOut" }
                  }
                  className="overflow-hidden"
                >
                  <div className="border-t border-border/80 bg-surface-page/55 px-5 py-4 text-sm leading-relaxed text-ink-muted">
                    {item.answer}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
