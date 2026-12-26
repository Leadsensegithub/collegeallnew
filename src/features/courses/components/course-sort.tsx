"use client";

import { ArrowUpDown } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { CourseSortOption } from "../data/courses-catalog-data";

interface CourseSortProps {
  value: CourseSortOption;
  onChange: (value: CourseSortOption) => void;
}

export function CourseSort({ value, onChange }: CourseSortProps) {
  return (
    <div className="flex items-center gap-2">
      <ArrowUpDown aria-hidden="true" className="size-4 shrink-0 text-ink-muted" />
      <Select value={value} onValueChange={(next) => onChange(next as CourseSortOption)}>
        <SelectTrigger
          aria-label="Sort courses"
          className="h-9 min-w-44 rounded-full bg-surface px-3.5 text-xs font-semibold sm:text-sm"
        >
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="relevance">Sort: Relevance</SelectItem>
          <SelectItem value="name-asc">Course Name (A–Z)</SelectItem>
          <SelectItem value="name-desc">Course Name (Z–A)</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
