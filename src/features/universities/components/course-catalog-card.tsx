import { ArrowRight, Calendar, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { resolveProgrammeImage } from "@/lib/programme-media";
import { getUniversityMedia } from "@/lib/university-media";

import type { ProgramRecord, SpecializationRecord } from "../types";

export function getCourseCardImage(program: ProgramRecord, fallbackCampusImage?: string): string {
  return resolveProgrammeImage(program, fallbackCampusImage);
}

function getOverlayModeBadge(program: ProgramRecord): string {
  if (program.mode) return program.mode;
  if (program.deliveryFormat) return program.deliveryFormat;
  const modeLower = program.learningMode.toLowerCase();
  if (modeLower.includes("online")) return "Online";
  if (modeLower.includes("distance")) return "Distance";
  return program.learningMode.trim();
}

function isExecutiveDiplomaProgramme(program: ProgramRecord): boolean {
  return (
    program.programmeCategory === "Executive Diploma" ||
    /executive diploma/i.test(program.degreeType) ||
    /\bexecutive diploma\b/i.test(program.name)
  );
}

function resolveLevelRibbon(program: ProgramRecord): {
  label: string;
  bgColor: string;
} {
  if (isExecutiveDiplomaProgramme(program)) {
    return { label: "ED", bgColor: "#5b21b6" };
  }

  switch (program.level) {
    case "PG":
      return { label: "Post Graduate", bgColor: "#0f7a4f" };
    case "UG":
      return { label: "Under Graduate", bgColor: "#0b57d0" };
    default:
      return { label: program.level, bgColor: "#44537a" };
  }
}

export interface CourseCatalogCardProps {
  universitySlug: string;
  universityName: string;
  campusImage?: string | undefined;
  universityLogo?: string | undefined;
  program: ProgramRecord;
  specializations: readonly SpecializationRecord[];
  programOptions: readonly string[];
}

export function CourseCatalogCard({
  universitySlug,
  universityName,
  campusImage,
  universityLogo,
  program,
  specializations: _specializations,
  programOptions: _programOptions,
}: CourseCatalogCardProps) {
  const courseHref = `/universities/${universitySlug}/${program.slug}/`;
  const cardImage = getCourseCardImage(program, campusImage);
  const resolvedCrestLogo =
    universityLogo ?? getUniversityMedia({ slug: universitySlug, name: universityName }).logo;

  const shortDuration = program.duration.split("(")[0]!.trim();
  const levelRibbon = resolveLevelRibbon(program);
  const modeLabel = getOverlayModeBadge(program).trim();

  const semesterCount = program.semesterCount;
  const semesterUnitBase = program.termLabelUnit?.trim() || "Semester";
  const semesterUnit = semesterCount === 1 ? semesterUnitBase : `${semesterUnitBase}s`;
  const semesterText =
    semesterCount !== undefined && semesterCount > 0 ? `${semesterCount} ${semesterUnit}` : "NA";
  const hasIntakeCell = Boolean(semesterText && semesterText !== "NA");

  return (
    <Link
      href={courseHref}
      aria-label={`${program.name}, ${levelRibbon.label}, ${shortDuration}`}
      className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[#e3eafb] bg-[#ffffff] shadow-[0_10px_24px_rgba(10,26,82,0.08)] transition-[border-color,box-shadow] duration-150 ease-out hover:border-[#bcd2fa] hover:shadow-[0_14px_30px_rgba(10,26,82,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b57d0]"
    >
      {/* Top Photo Area */}
      <div className="relative h-[128px] w-full shrink-0 sm:h-[120px]">
        <div className="relative h-full w-full overflow-hidden bg-[#eef4ff]">
          <Image
            src={cardImage}
            alt=""
            fill
            unoptimized
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover brightness-[0.86] saturate-[0.8]"
            style={{ objectPosition: "center 40%" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-linear-to-b from-[#0b1b4d]/28 via-[#0b1b4d]/16 to-[#0b1b4d]/32"
          />
          <span
            style={{ backgroundColor: levelRibbon.bgColor }}
            className="absolute top-0 left-0 z-[2] inline-flex h-[26px] items-center rounded-br-[12px] px-[12px] text-[11.5px] leading-none font-bold tracking-[0.3px] text-white"
          >
            {levelRibbon.label}
          </span>
          {modeLabel ? (
            <span className="absolute top-[10px] right-[10px] z-[2] inline-flex h-[24px] items-center rounded-full bg-[#fbbf1d] px-[10px] text-[11px] leading-none font-bold text-[#0a1f6b]">
              {modeLabel}
            </span>
          ) : null}
        </div>

        {resolvedCrestLogo ? (
          <span className="absolute -bottom-[20px] left-[12px] z-[3] size-[44px] overflow-hidden rounded-full border-2 border-white bg-white shadow-[0_6px_14px_rgba(10,26,82,0.18)]">
            <Image
              src={resolvedCrestLogo}
              alt={`${universityName} logo`}
              fill
              unoptimized
              sizes="44px"
              className="object-cover"
            />
          </span>
        ) : null}
      </div>

      {/* Card Body */}
      <div
        className={
          resolvedCrestLogo
            ? "flex flex-1 flex-col px-[12px] pt-[28px] pb-[12px]"
            : "flex flex-1 flex-col px-[12px] pt-[14px] pb-[12px]"
        }
      >
        <h3
          title={program.name}
          className="line-clamp-2 min-h-[42px] text-[16px] leading-[1.3] font-bold text-[#0b1b4d]"
        >
          {program.name}
        </h3>

        <div className="mt-auto pt-[10px]">
          <div className="flex items-center rounded-[14px] bg-[#f4f8ff] py-[8px] pr-[8px] pl-[12px]">
            <div className="flex min-w-0 flex-1 items-center gap-[8px]">
              <Clock aria-hidden="true" className="size-[16px] shrink-0 text-[#0b57d0]" />
              <div className="min-w-0">
                <div className="text-[10px] leading-none font-medium text-[#6b7a99]">Duration</div>
                <div className="mt-[3px] truncate text-[12.5px] leading-tight font-bold text-[#0b1b4d]">
                  {shortDuration}
                </div>
              </div>
            </div>

            {hasIntakeCell ? (
              <>
                <span
                  aria-hidden="true"
                  className="mx-[10px] h-[26px] w-px shrink-0 bg-[#d5e0f5]"
                />
                <div className="flex min-w-0 flex-1 items-center gap-[8px]">
                  <Calendar aria-hidden="true" className="size-[16px] shrink-0 text-[#0b57d0]" />
                  <div className="min-w-0">
                    <div className="text-[10px] leading-none font-medium text-[#6b7a99]">
                      Intake
                    </div>
                    <div className="mt-[3px] truncate text-[12.5px] leading-tight font-bold text-[#0b1b4d]">
                      {semesterText}
                    </div>
                  </div>
                </div>
              </>
            ) : null}

            <span
              aria-hidden="true"
              className="ml-[8px] inline-flex size-[32px] shrink-0 items-center justify-center rounded-full bg-[#fbbf1d] text-[#0a1f6b] shadow-[0_8px_16px_rgba(251,191,29,0.4)]"
            >
              <ArrowRight aria-hidden="true" className="size-[15px]" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
