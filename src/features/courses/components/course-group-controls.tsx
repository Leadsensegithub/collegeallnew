"use client";

import { useState, type ChangeEvent } from "react";

import { ApplyEnquiryDialog } from "@/features/home/components/apply-enquiry-dialog";
import { trackContactClick } from "@/lib/analytics";
import { cn } from "@/utils/cn";

type CourseModeFilter = "all" | "online" | "on-campus";
type CourseSortOption = "lowest-fee" | "highest-fee" | "shortest-duration" | "recommended";

const MODE_OPTIONS: readonly { readonly value: CourseModeFilter; readonly label: string }[] = [
  { value: "all", label: "All" },
  { value: "online", label: "Online" },
  { value: "on-campus", label: "On-Campus" },
];

interface CourseGroupToolbarProps {
  gridId: string;
  courseName: string;
  showSort: boolean;
}

function HeadsetIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M4 13a8 8 0 0 1 16 0" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" />
      <rect x="3" y="12.5" width="3.5" height="6" rx="1.6" stroke="currentColor" strokeWidth={1.8} />
      <rect
        x="17.5"
        y="12.5"
        width="3.5"
        height="6"
        rx="1.6"
        stroke="currentColor"
        strokeWidth={1.8}
      />
      <path
        d="M19.5 18.5c0 1.4-1.3 2.5-3.2 2.5H13"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Interactive toolbar rendered below the course banner:
 * - Filters existing server-rendered cards by delivery mode (All / Online / On-Campus)
 * - Reorders server-rendered cards by fee, duration, or relevance
 * - Opens the existing site counsellor dialog via "Need help choosing?"
 */
export function CourseGroupToolbar({ gridId, courseName, showSort }: CourseGroupToolbarProps) {
  const [activeMode, setActiveMode] = useState<CourseModeFilter>("all");
  const [sortBy, setSortBy] = useState<CourseSortOption>("lowest-fee");
  const [visibleCount, setVisibleCount] = useState<number | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);

  function handleModeSelect(nextMode: CourseModeFilter) {
    setActiveMode(nextMode);

    const gridEl = document.getElementById(gridId);
    if (!gridEl) return;

    const cards = Array.from(gridEl.children).filter((el): el is HTMLElement =>
      el.hasAttribute("data-mode"),
    );

    let shown = 0;
    for (const card of cards) {
      const cardMode = card.getAttribute("data-mode");
      const matches = nextMode === "all" || cardMode === nextMode;
      card.classList.toggle("uc-card-hidden", !matches);
      if (matches) shown += 1;
    }
    setVisibleCount(shown);
  }

  function handleSortChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextValue = event.target.value as CourseSortOption;
    setSortBy(nextValue);

    const gridEl = document.getElementById(gridId);
    if (!gridEl) return;

    const cards = Array.from(gridEl.children).filter((el): el is HTMLElement =>
      el.hasAttribute("data-fee"),
    );
    if (cards.length <= 1) return;

    cards.sort((a, b) => {
      const feeA = Number(a.getAttribute("data-fee") ?? Number.MAX_SAFE_INTEGER);
      const feeB = Number(b.getAttribute("data-fee") ?? Number.MAX_SAFE_INTEGER);
      const durA = Number(a.getAttribute("data-duration-months") ?? Number.MAX_SAFE_INTEGER);
      const durB = Number(b.getAttribute("data-duration-months") ?? Number.MAX_SAFE_INTEGER);
      const relA = Number(a.getAttribute("data-relevance-index") ?? 0);
      const relB = Number(b.getAttribute("data-relevance-index") ?? 0);
      const defA = Number(a.getAttribute("data-default-index") ?? 0);
      const defB = Number(b.getAttribute("data-default-index") ?? 0);

      switch (nextValue) {
        case "highest-fee": {
          const validA = Number.isFinite(feeA) && feeA < Number.MAX_SAFE_INTEGER;
          const validB = Number.isFinite(feeB) && feeB < Number.MAX_SAFE_INTEGER;
          if (validA !== validB) return validA ? -1 : 1;
          if (feeB !== feeA) return feeB - feeA;
          return defA - defB;
        }
        case "shortest-duration": {
          if (durA !== durB) return durA - durB;
          return defA - defB;
        }
        case "recommended":
          return relA - relB;
        case "lowest-fee":
        default:
          return defA - defB;
      }
    });

    for (const card of cards) {
      gridEl.appendChild(card);
    }
  }

  function handleHelpClick() {
    trackContactClick({
      method: "form",
      placement: "course_group_toolbar",
    });
    setHelpOpen(true);
  }

  return (
    <div className="uc-toolbar-block">
      <div className="uc-toolbar">
        <div className="uc-toolbar-left">
          <span className="uc-mode-label">Mode</span>
          <div role="group" aria-label="Filter by study mode" className="uc-mode-chips">
            {MODE_OPTIONS.map((opt) => {
              const isSelected = activeMode === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleModeSelect(opt.value)}
                  className={cn("uc-mode-chip", isSelected && "is-active")}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="uc-toolbar-right">
          <button
            type="button"
            onClick={handleHelpClick}
            className="uc-help-link uc-help-desktop"
          >
            <HeadsetIcon className="uc-help-icon" />
            <span>Need help choosing?</span>
          </button>

          {showSort ? (
            <label className="uc-sort-wrap">
              <span className="uc-sort-label">Sort by</span>
              <span className="uc-sort-pill">
                <select
                  aria-label="Sort universities"
                  value={sortBy}
                  onChange={handleSortChange}
                  className="uc-sort-select"
                >
                  <option value="lowest-fee">Lowest fee</option>
                  <option value="highest-fee">Highest fee</option>
                  <option value="shortest-duration">Shortest duration</option>
                  <option value="recommended">Recommended</option>
                </select>
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="uc-sort-chevron">
                  <path
                    d="m5.5 7.75 4.5 4.5 4.5-4.5"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </label>
          ) : null}
        </div>
      </div>

      <div className="uc-mobile-help-row">
        <button type="button" onClick={handleHelpClick} className="uc-help-link">
          <HeadsetIcon className="uc-help-icon" />
          <span>Need help choosing?</span>
        </button>
      </div>

      {visibleCount === 0 ? (
        <div className="uc-empty-filter">
          <p className="uc-empty-filter-text">No programmes match the selected mode.</p>
          <button
            type="button"
            onClick={() => handleModeSelect("all")}
            className="uc-empty-reset-btn"
          >
            Show all modes
          </button>
        </div>
      ) : null}

      <ApplyEnquiryDialog
        open={helpOpen}
        onOpenChange={setHelpOpen}
        hideTrigger
        defaultCourse={courseName}
        courseId={courseName}
        placement="course_group_toolbar"
        title="Talk to a Counsellor"
        description={`Get free admission guidance to choose the right university for ${courseName}.`}
      />
    </div>
  );
}

interface CourseCounsellorButtonProps {
  universityId: string;
  universityName: string;
  courseId: string;
  courseName: string;
}

/**
 * Round secondary action button wired to the site's existing ApplyEnquiryDialog.
 */
export function CourseCounsellorButton({
  universityId,
  universityName,
  courseId,
  courseName,
}: CourseCounsellorButtonProps) {
  const [open, setOpen] = useState(false);

  function handleClick() {
    trackContactClick({
      method: "form",
      placement: "course_group_card",
    });
    setOpen(true);
  }

  return (
    <>
      <button
        type="button"
        aria-label="Talk to a counsellor"
        onClick={handleClick}
        className="uc-counsellor-btn"
      >
        <HeadsetIcon className="uc-headset-icon" />
      </button>

      <ApplyEnquiryDialog
        open={open}
        onOpenChange={setOpen}
        hideTrigger
        defaultCourse={courseName}
        defaultUniversity={universityName}
        universityId={universityId}
        courseId={courseId}
        placement="course_group_card"
        title="Talk to a Counsellor"
        description={`Get free admission guidance for ${courseName} at ${universityName}.`}
      />
    </>
  );
}
