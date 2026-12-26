"use client";

import {
  Award,
  BookOpen,
  ClipboardCheck,
  FileText,
  HelpCircle,
  IndianRupee,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/utils/cn";

export type CourseTabIconKey =
  | "overview"
  | "specializations"
  | "fees"
  | "accreditation"
  | "eligibility"
  | "curriculum"
  | "admission"
  | "faqs";

export interface CourseTabItem {
  readonly id: string;
  readonly label: string;
  readonly icon: CourseTabIconKey;
}

const TAB_ICONS: Record<CourseTabIconKey, typeof FileText> = {
  overview: FileText,
  specializations: Layers,
  fees: IndianRupee,
  accreditation: Award,
  eligibility: ShieldCheck,
  curriculum: BookOpen,
  admission: ClipboardCheck,
  faqs: HelpCircle,
};

export function CourseTabBar({
  tabs,
  initialTabId,
}: {
  readonly tabs: readonly CourseTabItem[];
  readonly initialTabId: string;
}) {
  const [activeTabId, setActiveTabId] = useState<string>(initialTabId);
  const tabListRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const targets = tabs
      .map((tab) => document.getElementById(tab.id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const topMatch = visible[0];
        if (topMatch?.target.id) {
          setActiveTabId(topMatch.target.id);
        }
      },
      { rootMargin: "-135px 0px -55% 0px", threshold: 0.01 },
    );

    for (const el of targets) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, [tabs]);

  useEffect(() => {
    const listEl = tabListRef.current;
    if (!listEl || typeof listEl.scrollTo !== "function") return;
    const activeLink = listEl.querySelector<HTMLAnchorElement>(
      `[data-tab-target="${activeTabId}"]`,
    );
    if (!activeLink) return;
    const targetLeft = activeLink.offsetLeft - listEl.clientWidth / 2 + activeLink.clientWidth / 2;
    listEl.scrollTo({ left: Math.max(0, targetLeft), behavior: "auto" });
  }, [activeTabId]);

  return (
    <div className="cb-tab-bar-outer">
      <div className="cb-tab-bar-inner">
        <nav aria-label="Course sections">
          <div ref={tabListRef} className="cb-tab-list">
            {tabs.map((tab) => {
              const isActive = activeTabId === tab.id;
              const TabIcon = TAB_ICONS[tab.icon];
              return (
                <a
                  key={tab.id}
                  href={`#${tab.id}`}
                  data-tab-target={tab.id}
                  onClick={() => setActiveTabId(tab.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn("cb-tab-link", isActive && "is-active")}
                >
                  <TabIcon aria-hidden="true" className="cb-tab-icon" strokeWidth={1.9} />
                  <span>{tab.label}</span>
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
