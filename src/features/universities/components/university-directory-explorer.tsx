"use client";

import { Building2, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

import { resolveUniversityDestinationHref } from "../data/catalog";
import { UNIVERSITIES_CATALOG } from "../data/universities-data";
import type { UniversityEntry } from "../types";
import { UniversityGridCard } from "./university-grid-card";
import { UniversitySearchBar } from "./university-search-bar";

export interface UniversityDirectoryExplorerProps {
  universities?: readonly UniversityEntry[] | undefined;
}

export function UniversityDirectoryExplorer({
  universities = UNIVERSITIES_CATALOG,
}: UniversityDirectoryExplorerProps = {}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  function handleViewDetails(university: UniversityEntry) {
    router.push(resolveUniversityDestinationHref(university));
  }

  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedCourse !== "all" ||
    selectedLocation !== "all" ||
    selectedType !== "all";

  const filteredUniversities = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return universities.filter((uni) => {
      if (normalizedQuery) {
        const matchesQuery =
          uni.name.toLowerCase().includes(normalizedQuery) ||
          uni.shortName.toLowerCase().includes(normalizedQuery) ||
          uni.city.toLowerCase().includes(normalizedQuery) ||
          uni.state.toLowerCase().includes(normalizedQuery) ||
          (uni.country?.toLowerCase().includes(normalizedQuery) ?? false) ||
          uni.courseCategory.toLowerCase().includes(normalizedQuery);
        if (!matchesQuery) return false;
      }

      if (selectedCourse !== "all" && uni.courseCategory !== selectedCourse) {
        return false;
      }

      if (selectedLocation !== "all" && uni.state !== selectedLocation) {
        return false;
      }

      if (selectedType !== "all" && uni.universityType !== selectedType) {
        return false;
      }

      return true;
    });
  }, [universities, query, selectedCourse, selectedLocation, selectedType]);

  function handleResetFilters() {
    setQuery("");
    setSelectedCourse("all");
    setSelectedLocation("all");
    setSelectedType("all");
  }

  function handleSubmitSearch() {
    const listing = document.getElementById("university-results");
    listing?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <UniversitySearchBar
        query={query}
        selectedCourse={selectedCourse}
        selectedLocation={selectedLocation}
        selectedType={selectedType}
        hasActiveFilters={hasActiveFilters}
        onQueryChange={setQuery}
        onCourseChange={setSelectedCourse}
        onLocationChange={setSelectedLocation}
        onTypeChange={setSelectedType}
        onSubmitSearch={handleSubmitSearch}
        onResetAll={handleResetFilters}
      />

      <section
        id="university-results"
        aria-label="Partner universities"
        className="container-site pt-7 pb-6 sm:pt-9 sm:pb-8"
      >
        {filteredUniversities.length === 0 ? (
          <EmptyState
            icon={Building2}
            title="No matching universities found"
            description="Try clearing a filter or searching with another university name, city, or course stream."
            action={
              <Button type="button" variant="primary" size="sm" onClick={handleResetFilters}>
                <RotateCcw aria-hidden="true" className="size-4" />
                Reset Filters
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredUniversities.map((university, index) => (
              <UniversityGridCard
                key={university.id}
                university={university}
                priority={index < 2}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
