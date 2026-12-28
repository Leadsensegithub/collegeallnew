import { ArrowRight, Briefcase, Cpu, Landmark, type LucideIcon } from "lucide-react";
import Link from "next/link";

import {
  GROUPED_COURSES,
  type GroupedCourseProgramme,
  type GroupedCourseSummary,
} from "@/features/courses/data/grouped-courses-data";

interface ProgrammeUniversityLink {
  readonly universityId: string;
  readonly shortName: string;
  readonly fullName: string;
  readonly href: string;
}

interface ProgrammeFinderItem {
  readonly label: string;
  readonly fullName: string;
  readonly href: string;
  readonly universities: readonly ProgrammeUniversityLink[];
}

interface ProgrammeFinderGroup {
  readonly id: string;
  readonly title: string;
  readonly interest: string;
  readonly icon: LucideIcon;
  readonly accentClass: string;
  readonly iconWrapClass: string;
  readonly programmes: readonly ProgrammeFinderItem[];
}

function collectUniqueUniversityLinks(
  programmes: readonly GroupedCourseProgramme[],
): readonly ProgrammeUniversityLink[] {
  const seen = new Set<string>();
  const links: ProgrammeUniversityLink[] = [];

  for (const programme of programmes) {
    if (seen.has(programme.universityId)) continue;
    seen.add(programme.universityId);
    links.push({
      universityId: programme.universityId,
      shortName: programme.universityShortName,
      fullName: programme.universityName,
      href: programme.href,
    });
  }

  return links;
}

function buildGroupItem(
  bySlug: Map<string, GroupedCourseSummary>,
  slug: string,
  label: string,
  specializationKeyword?: string,
): ProgrammeFinderItem | null {
  const group = bySlug.get(slug);
  if (!group) return null;

  const matchingProgrammes = specializationKeyword
    ? group.programmes.filter((programme) =>
        (programme.specializations ?? []).some((spec) =>
          spec.toLowerCase().includes(specializationKeyword.toLowerCase()),
        ),
      )
    : group.programmes;

  if (matchingProgrammes.length === 0) return null;

  const universities = collectUniqueUniversityLinks(matchingProgrammes);

  return {
    label,
    fullName: specializationKeyword
      ? `${group.fullName ?? group.shortName} (${label})`
      : (group.fullName ?? group.shortName),
    href: group.href,
    universities,
  };
}

function buildProgrammeFinderGroups(): readonly ProgrammeFinderGroup[] {
  const bySlug = new Map(GROUPED_COURSES.map((group) => [group.slug, group]));

  const financeItems = [
    buildGroupItem(bySlug, "online-bcom", "B.Com."),
    buildGroupItem(bySlug, "online-mcom", "M.Com."),
    buildGroupItem(bySlug, "online-mba", "MBA Finance", "finance"),
  ].filter((item): item is ProgrammeFinderItem => item !== null);

  const technologyItems = [
    buildGroupItem(bySlug, "online-bca", "BCA"),
    buildGroupItem(bySlug, "online-mca", "MCA"),
  ].filter((item): item is ProgrammeFinderItem => item !== null);

  const managementItems = [
    buildGroupItem(bySlug, "online-bba", "BBA"),
    buildGroupItem(bySlug, "online-mba", "MBA"),
    buildGroupItem(bySlug, "pgdm", "PGDM"),
  ].filter((item): item is ProgrammeFinderItem => item !== null);

  const groups: ProgrammeFinderGroup[] = [
    {
      id: "finance",
      title: "Finance",
      interest: "Interested in finance",
      icon: Landmark,
      accentClass: "border-t-primary",
      iconWrapClass: "bg-surface-sky text-primary",
      programmes: financeItems,
    },
    {
      id: "technology",
      title: "Technology",
      interest: "Interested in technology",
      icon: Cpu,
      accentClass: "border-t-navy",
      iconWrapClass: "bg-brand-50 text-navy",
      programmes: technologyItems,
    },
    {
      id: "management",
      title: "Management",
      interest: "Interested in management",
      icon: Briefcase,
      accentClass: "border-t-accent",
      iconWrapClass: "bg-accent/15 text-navy-deep",
      programmes: managementItems,
    },
  ];

  return groups.filter((group) => group.programmes.length > 0);
}

/**
 * Homepage discovery section guiding students from broad career interests
 * (Finance, Technology, Management) to verified programme and university pages.
 * All links and university associations are derived directly from the live catalog.
 */
export function ProgrammeFinderSection() {
  const groups = buildProgrammeFinderGroups();
  if (groups.length === 0) return null;

  return (
    <section
      id="programme-finder"
      aria-labelledby="programme-finder-heading"
      className="bg-surface-sky/55 py-10 sm:py-12 lg:py-14"
    >
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-brand-200/80 bg-white px-4 py-1 text-[0.6875rem] font-bold tracking-[0.14em] text-primary uppercase shadow-xs sm:text-xs">
            PROGRAMME DISCOVERY
          </span>
          <h2
            id="programme-finder-heading"
            className="mt-3 text-[clamp(1.5rem,2.9vw,2.25rem)] leading-tight font-bold tracking-tight text-ink-strong"
          >
            Which Programme Is Right for You?
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
            Explore programmes based on your interests and find universities offering the right
            degree for your career goals.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {groups.map((group) => {
            const Icon = group.icon;
            return (
              <article
                key={group.id}
                aria-labelledby={`finder-group-${group.id}`}
                className={`flex h-full flex-col rounded-2xl border border-t-4 border-border bg-white p-5 shadow-card transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-card-hover sm:p-6 ${group.accentClass}`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${group.iconWrapClass}`}
                  >
                    <Icon aria-hidden="true" className="size-5.5" strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wide text-ink-muted uppercase">
                      {group.interest}
                    </p>
                    <h3
                      id={`finder-group-${group.id}`}
                      className="text-lg leading-snug font-bold text-ink-strong"
                    >
                      {group.title}
                    </h3>
                  </div>
                </div>

                <ul className="mt-5 flex flex-1 flex-col gap-3">
                  {group.programmes.map((item) => (
                    <li
                      key={`${group.id}-${item.label}`}
                      className="rounded-xl border border-border/80 bg-surface p-3.5 transition-colors hover:border-brand-300 hover:bg-surface-sky/35"
                    >
                      <Link
                        href={item.href}
                        className="group/link flex items-center justify-between gap-2 text-sm font-bold text-ink-strong hover:text-primary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <span className="min-w-0 truncate">{item.label}</span>
                        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary">
                          Explore
                          <ArrowRight
                            aria-hidden="true"
                            className="size-3.5 transition-transform group-hover/link:translate-x-0.5"
                          />
                        </span>
                      </Link>
                      <p className="mt-0.5 text-xs text-ink-muted">{item.fullName}</p>

                      {item.universities.length > 0 ? (
                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                          <span className="text-[0.6875rem] font-medium text-ink-subtle">
                            Offered by:
                          </span>
                          {item.universities.map((uni) => (
                            <Link
                              key={`${group.id}-${item.label}-${uni.universityId}`}
                              href={uni.href}
                              aria-label={`${uni.shortName} — ${item.label} at ${uni.fullName}`}
                              className="inline-flex items-center rounded-full border border-brand-200/80 bg-white px-2.5 py-0.5 text-[0.6875rem] font-semibold text-navy transition-colors hover:border-primary hover:bg-surface-sky hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
                            >
                              {uni.shortName}
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
