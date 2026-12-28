"use client";

import { Building2, Filter, RotateCcw, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  FEATURED_UNIVERSITY_SUGGESTIONS,
  INITIAL_SUGGESTION_FILTERS,
  LOCATION_DIRECTORY_GROUPS,
  SUGGESTION_STATE_OPTIONS,
  UNIVERSITY_SUGGESTIONS,
  filterUniversitySuggestions,
  getSuggestionCitiesForState,
  type OnlineAvailabilityFilter,
  type ProgramAvailabilityFilter,
  type UniversitySuggestionFilters,
} from "../data/suggestions-data";
import { UNIVERSITY_TYPE_OPTIONS } from "../data/universities-data";
import { ExploreByLocationSection } from "./explore-by-location-section";
import { FeaturedUniversitiesStrip } from "./featured-universities-strip";
import { SuggestionsHero } from "./suggestions-hero";
import { UniversitySuggestionsCard } from "./university-suggestions-card";

function scrollToDiscoveryGrid() {
  const target = document.getElementById("university-discovery-grid");
  target?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function UniversitySuggestionsExplorer() {
  const [filters, setFilters] = useState<UniversitySuggestionFilters>(INITIAL_SUGGESTION_FILTERS);

  const cityOptions = useMemo(() => getSuggestionCitiesForState(filters.state), [filters.state]);

  const filteredUniversities = useMemo(
    () => filterUniversitySuggestions(UNIVERSITY_SUGGESTIONS, filters),
    [filters],
  );

  const hasActiveFilters =
    filters.query.trim().length > 0 ||
    filters.state !== "all" ||
    filters.city !== "all" ||
    filters.programLevel !== "all" ||
    filters.onlineMode !== "all" ||
    filters.universityType !== "all";

  function handleClearAll() {
    setFilters(INITIAL_SUGGESTION_FILTERS);
  }

  function handleStateChange(nextState: string) {
    setFilters((prev) => {
      const validCities = getSuggestionCitiesForState(nextState);
      const nextCity = prev.city !== "all" && validCities.includes(prev.city) ? prev.city : "all";
      return { ...prev, state: nextState, city: nextCity };
    });
  }

  function handleExploreLocationState(state: string) {
    setFilters((prev) => ({
      ...prev,
      state,
      city: "all",
    }));
    scrollToDiscoveryGrid();
  }

  function handleExploreLocationCity(state: string, city: string) {
    setFilters((prev) => ({
      ...prev,
      state,
      city,
    }));
    scrollToDiscoveryGrid();
  }

  return (
    <>
      <SuggestionsHero />

      <FeaturedUniversitiesStrip items={FEATURED_UNIVERSITY_SUGGESTIONS} />

      {/* Search Filters & Responsive University Discovery Grid */}
      <section
        id="university-discovery-grid"
        aria-labelledby="discovery-grid-title"
        className="container-site scroll-mt-20 pt-6 pb-4 sm:pt-7"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-wider text-primary uppercase">
              All Recognised Partners
            </p>
            <h2
              id="discovery-grid-title"
              className="mt-1 text-xl font-bold text-ink-strong sm:text-2xl"
            >
              Find Your Ideal University
            </h2>
          </div>
          <p aria-live="polite" className="text-xs font-medium text-ink-muted sm:text-sm">
            {hasActiveFilters ? (
              <>
                Showing <strong className="text-ink-strong">{filteredUniversities.length}</strong>{" "}
                of <strong className="text-ink-strong">{UNIVERSITY_SUGGESTIONS.length}</strong>{" "}
                {UNIVERSITY_SUGGESTIONS.length === 1 ? "University" : "Universities"}
              </>
            ) : (
              <>
                Showing <strong className="text-ink-strong">{filteredUniversities.length}</strong>{" "}
                {filteredUniversities.length === 1 ? "University" : "Universities"}
              </>
            )}
          </p>
        </div>

        {/* Multi-Filter Panel */}
        <div
          aria-label="Filter university suggestions"
          className="mt-5 rounded-2xl border border-border bg-surface p-4 shadow-card sm:p-5"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-ink-strong uppercase">
              <Filter aria-hidden="true" className="size-3.5 text-primary" />
              Filter Universities
            </div>
            {hasActiveFilters ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleClearAll}
                className="h-8 px-2.5 text-xs font-semibold text-primary hover:bg-surface-sky"
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                Clear All Filters
              </Button>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {/* Search by Name */}
            <div className="flex h-10 items-center gap-2 rounded-control border border-border bg-surface-page px-3 focus-within:border-primary">
              <Search aria-hidden="true" className="size-4 shrink-0 text-ink-subtle" />
              <label htmlFor="filter-university-name" className="sr-only">
                Search by university name
              </label>
              <input
                id="filter-university-name"
                type="search"
                value={filters.query}
                onChange={(event) => setFilters((prev) => ({ ...prev, query: event.target.value }))}
                placeholder="Search by university..."
                className="h-full w-full min-w-0 bg-transparent text-xs text-ink-strong outline-none placeholder:text-ink-subtle sm:text-sm"
              />
            </div>

            {/* State Filter */}
            <Select value={filters.state} onValueChange={handleStateChange}>
              <SelectTrigger aria-label="Filter by state" className="h-10 text-xs sm:text-sm">
                <SelectValue placeholder="All States" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All States</SelectItem>
                {SUGGESTION_STATE_OPTIONS.map((state) => (
                  <SelectItem key={state} value={state}>
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* City Filter */}
            <Select
              value={filters.city}
              onValueChange={(value) => setFilters((prev) => ({ ...prev, city: value }))}
            >
              <SelectTrigger aria-label="Filter by city" className="h-10 text-xs sm:text-sm">
                <SelectValue placeholder="All Cities" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                {cityOptions.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* UG / PG Programme Availability Filter */}
            <Select
              value={filters.programLevel}
              onValueChange={(value) =>
                setFilters((prev) => ({
                  ...prev,
                  programLevel: value as ProgramAvailabilityFilter,
                }))
              }
            >
              <SelectTrigger
                aria-label="Filter by UG or PG programme availability"
                className="h-10 text-xs sm:text-sm"
              >
                <SelectValue placeholder="UG / PG Availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels (UG & PG & Doctorate)</SelectItem>
                <SelectItem value="ug">UG Programmes Available</SelectItem>
                <SelectItem value="pg">PG Programmes Available</SelectItem>
                <SelectItem value="doctorate">Doctorate Available</SelectItem>
                <SelectItem value="both">Both UG & PG Available</SelectItem>
              </SelectContent>
            </Select>

            {/* Online Programme Availability Filter */}
            <Select
              value={filters.onlineMode}
              onValueChange={(value) =>
                setFilters((prev) => ({
                  ...prev,
                  onlineMode: value as OnlineAvailabilityFilter,
                }))
              }
            >
              <SelectTrigger
                aria-label="Filter by online programme availability"
                className="h-10 text-xs sm:text-sm"
              >
                <SelectValue placeholder="Online Availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Learning Modes</SelectItem>
                <SelectItem value="online">Online Programmes Available</SelectItem>
                <SelectItem value="campus-or-distance">On-Campus / Distance</SelectItem>
              </SelectContent>
            </Select>

            {/* University Type Filter */}
            <Select
              value={filters.universityType}
              onValueChange={(value) => setFilters((prev) => ({ ...prev, universityType: value }))}
            >
              <SelectTrigger
                aria-label="Filter by university type"
                className="h-10 text-xs sm:text-sm"
              >
                <SelectValue placeholder="All University Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All University Types</SelectItem>
                {UNIVERSITY_TYPE_OPTIONS.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Discovery Results Grid */}
        <div className="mt-6">
          {filteredUniversities.length === 0 ? (
            <EmptyState
              icon={Building2}
              title="No matching universities found"
              description="Try clearing a filter or adjusting the location, learning mode, or university type."
              action={
                <Button type="button" variant="primary" size="sm" onClick={handleClearAll}>
                  <RotateCcw aria-hidden="true" className="size-4" />
                  Clear All Filters
                </Button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredUniversities.map((item, index) => (
                <UniversitySuggestionsCard
                  key={item.university.id}
                  item={item}
                  priority={index < 2}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <ExploreByLocationSection
        groups={LOCATION_DIRECTORY_GROUPS}
        selectedState={filters.state}
        selectedCity={filters.city}
        onSelectState={handleExploreLocationState}
        onSelectCity={handleExploreLocationCity}
      />
    </>
  );
}
