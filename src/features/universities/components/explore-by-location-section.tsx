import { ArrowRight, Building2, MapPin } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardBody } from "@/components/ui/card";

import { resolveUniversityDestinationHref } from "../data/catalog";
import type { StateDirectoryGroup } from "../data/suggestions-data";

interface ExploreByLocationSectionProps {
  groups: readonly StateDirectoryGroup[];
  selectedState: string;
  selectedCity: string;
  onSelectState: (state: string) => void;
  onSelectCity: (state: string, city: string) => void;
}

export function ExploreByLocationSection({
  groups,
  selectedState,
  selectedCity,
  onSelectState,
  onSelectCity,
}: ExploreByLocationSectionProps) {
  return (
    <section
      id="explore-by-location"
      aria-labelledby="explore-by-location-title"
      className="container-site py-6 sm:py-7"
    >
      <div className="rounded-3xl border border-border bg-surface-sky/50 p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-wider text-primary uppercase">
              Explore by Location
            </p>
            <h2
              id="explore-by-location-title"
              className="mt-1 text-xl font-bold text-ink-strong sm:text-2xl"
            >
              Browse Universities Across Verified States & Cities
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Select a state or city below to filter the university discovery grid immediately.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {groups.map((stateGroup) => {
            const isStateActive = selectedState === stateGroup.state && selectedCity === "all";

            return (
              <Card
                key={stateGroup.state}
                variant="outline"
                className="rounded-2xl border border-border bg-surface shadow-card"
              >
                <CardBody className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface-sky text-primary">
                        <Building2 aria-hidden="true" className="size-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-ink-strong">{stateGroup.state}</h3>
                        <p className="text-xs text-ink-muted">
                          {stateGroup.universityCount}{" "}
                          {stateGroup.universityCount === 1 ? "University" : "Universities"} ·{" "}
                          {stateGroup.cities.length}{" "}
                          {stateGroup.cities.length === 1 ? "City" : "Cities"}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectState(stateGroup.state)}
                      className={
                        isStateActive
                          ? "inline-flex items-center gap-1 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground shadow-xs"
                          : "inline-flex items-center gap-1 rounded-full border border-border bg-surface-page px-3.5 py-1.5 text-xs font-semibold text-navy transition-colors hover:border-primary hover:bg-surface-sky hover:text-primary"
                      }
                    >
                      Filter {stateGroup.state}
                      <ArrowRight aria-hidden="true" className="size-3.5" />
                    </button>
                  </div>

                  {/* City chips & direct university links */}
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {stateGroup.cities.map((cityGroup) => {
                      const isCityActive = selectedCity === cityGroup.city;
                      return (
                        <div
                          key={cityGroup.city}
                          className="flex flex-col justify-between rounded-xl border border-border/80 bg-surface-page p-3.5"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => onSelectCity(cityGroup.state, cityGroup.city)}
                                className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-strong hover:text-primary"
                              >
                                <MapPin aria-hidden="true" className="size-4 text-primary" />
                                <span>{cityGroup.city}</span>
                              </button>
                              <Badge variant={isCityActive ? "primary" : "neutral"}>
                                {cityGroup.universities.length}
                              </Badge>
                            </div>

                            <ul className="mt-2 space-y-1">
                              {cityGroup.universities.map(({ university }) => (
                                <li key={university.id}>
                                  <Link
                                    href={resolveUniversityDestinationHref(university)}
                                    className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-primary hover:underline"
                                  >
                                    <span>{university.name}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <button
                            type="button"
                            onClick={() => onSelectCity(cityGroup.state, cityGroup.city)}
                            className="mt-3 w-fit text-xs font-semibold text-primary hover:underline"
                          >
                            {isCityActive ? "Showing this city" : `Show ${cityGroup.city} only`}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
