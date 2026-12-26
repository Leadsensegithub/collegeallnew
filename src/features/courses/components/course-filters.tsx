"use client";

import { ChevronDown, RotateCcw, SlidersHorizontal } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

import {
  COURSE_AREA_OPTIONS,
  COURSE_LEVEL_OPTIONS,
  COURSE_STUDY_MODE_OPTIONS,
  type CourseArea,
  type CourseDirectoryFilters,
  type CourseLevelFilterOption,
  type CourseStudyMode,
} from "../data/courses-catalog-data";

interface CourseFiltersProps {
  idPrefix?: string;
  filters: CourseDirectoryFilters;
  hasActiveFilters: boolean;
  onToggleLevel: (level: CourseLevelFilterOption) => void;
  onToggleArea: (area: CourseArea) => void;
  onToggleStudyMode: (mode: CourseStudyMode) => void;
  onClearAll: () => void;
}

interface CollapsibleFilterGroupProps {
  panelId: string;
  title: string;
  selectedCount: number;
  hasTopBorder?: boolean;
  defaultOpen?: boolean;
  children: ReactNode;
}

function CollapsibleFilterGroup({
  panelId,
  title,
  selectedCount,
  hasTopBorder = false,
  defaultOpen = false,
  children,
}: CollapsibleFilterGroupProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={hasTopBorder ? "border-t border-border pt-3.5" : ""}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((prev) => !prev)}
        className="group flex w-full cursor-pointer items-center justify-between gap-2 py-1 text-left"
      >
        <span className="flex items-center gap-2">
          <span className="text-xs font-bold tracking-wider text-ink-subtle uppercase transition-colors group-hover:text-ink-strong">
            {title}
          </span>
          {selectedCount > 0 ? (
            <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-primary/10 px-1.5 text-[11px] font-bold text-primary">
              {selectedCount}
            </span>
          ) : null}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`size-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:text-primary ${
            isOpen ? "rotate-180 text-primary" : ""
          }`}
        />
      </button>

      {isOpen ? (
        <fieldset id={panelId} className="space-y-2 pt-2.5">
          <legend className="sr-only">{title}</legend>
          {children}
        </fieldset>
      ) : null}
    </div>
  );
}

export function CourseFilters({
  idPrefix = "course",
  filters,
  hasActiveFilters,
  onToggleLevel,
  onToggleArea,
  onToggleStudyMode,
  onClearAll,
}: CourseFiltersProps) {
  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2 text-sm font-bold text-ink-strong">
          <SlidersHorizontal aria-hidden="true" className="size-4 text-primary" />
          <span>Filters</span>
        </div>
        {hasActiveFilters ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            className="h-8 px-2.5 text-xs font-semibold text-primary hover:bg-surface-sky"
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            Clear all filters
          </Button>
        ) : null}
      </div>

      <CollapsibleFilterGroup
        panelId={`${idPrefix}-panel-level`}
        title="Course Level"
        selectedCount={filters.levels.length}
      >
        {COURSE_LEVEL_OPTIONS.map((opt) => {
          const id = `${idPrefix}-level-${opt.value.toLowerCase()}`;
          const checked = filters.levels.includes(opt.value);
          return (
            <label
              key={opt.value}
              htmlFor={id}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-strong select-none hover:text-primary"
            >
              <Checkbox
                id={id}
                checked={checked}
                onCheckedChange={() => onToggleLevel(opt.value)}
              />
              <span>{opt.label}</span>
            </label>
          );
        })}
      </CollapsibleFilterGroup>

      <CollapsibleFilterGroup
        panelId={`${idPrefix}-panel-area`}
        title="Course Area"
        selectedCount={filters.areas.length}
        hasTopBorder
      >
        {COURSE_AREA_OPTIONS.map((opt) => {
          const slug = opt.value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
          const id = `${idPrefix}-area-${slug}`;
          const checked = filters.areas.includes(opt.value);
          return (
            <label
              key={opt.value}
              htmlFor={id}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-strong select-none hover:text-primary"
            >
              <Checkbox id={id} checked={checked} onCheckedChange={() => onToggleArea(opt.value)} />
              <span>{opt.label}</span>
            </label>
          );
        })}
      </CollapsibleFilterGroup>

      <CollapsibleFilterGroup
        panelId={`${idPrefix}-panel-study-mode`}
        title="Study Mode"
        selectedCount={filters.studyModes.length}
        hasTopBorder
      >
        {COURSE_STUDY_MODE_OPTIONS.map((mode) => {
          const slug = mode.toLowerCase().replace(/[^a-z0-9]+/g, "-");
          const id = `${idPrefix}-mode-${slug}`;
          const checked = filters.studyModes.includes(mode);
          return (
            <label
              key={mode}
              htmlFor={id}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-strong select-none hover:text-primary"
            >
              <Checkbox id={id} checked={checked} onCheckedChange={() => onToggleStudyMode(mode)} />
              <span>{mode}</span>
            </label>
          );
        })}
      </CollapsibleFilterGroup>

      {hasActiveFilters ? (
        <Button type="button" variant="outline" size="sm" onClick={onClearAll} className="w-full">
          <RotateCcw aria-hidden="true" className="size-3.5" />
          Clear all filters
        </Button>
      ) : null}
    </div>
  );
}
