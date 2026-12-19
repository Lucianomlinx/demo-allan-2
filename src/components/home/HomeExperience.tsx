"use client";

import { useMemo, useState } from "react";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { Hero } from "@/components/home/Hero";
import { ProfileBand } from "@/components/home/ProfileBand";
import { PropertyCatalog } from "@/components/home/PropertyCatalog";
import { RegionsSection } from "@/components/home/RegionsSection";
import { DEFAULT_FILTERS, getNeighborhoods } from "@/lib/filters";
import type {
  Property,
  PropertyFilters,
  PropertyType,
  QuickSearchValues,
} from "@/lib/types";

interface HomeExperienceProps {
  properties: Property[];
}

export function HomeExperience({ properties }: HomeExperienceProps) {
  const neighborhoods = useMemo(() => getNeighborhoods(properties), [properties]);
  const featuredProperties = useMemo(
    () => properties.filter((property) => property.featured).slice(0, 3),
    [properties],
  );
  const [filters, setFilters] = useState<PropertyFilters>(DEFAULT_FILTERS);

  function scrollToCatalog() {
    window.setTimeout(() => {
      const catalog = document.getElementById("catalogo");
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      catalog?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }, 60);
  }

  function handleQuickSearch(values: QuickSearchValues) {
    setFilters({ ...DEFAULT_FILTERS, ...values });
    scrollToCatalog();
  }

  function handleRegionSelect(neighborhood: string) {
    setFilters({ ...DEFAULT_FILTERS, neighborhood });
    scrollToCatalog();
  }

  function handleCategorySelect(type: PropertyType) {
    setFilters({ ...DEFAULT_FILTERS, type });
    scrollToCatalog();
  }

  return (
    <>
      <Hero neighborhoods={neighborhoods} onSearch={handleQuickSearch} />
      <ProfileBand />
      <FeaturedSection properties={featuredProperties} />
      <RegionsSection properties={properties} onSelect={handleRegionSelect} />
      <CategoriesSection
        properties={properties}
        onSelect={handleCategorySelect}
      />

      <section
        aria-labelledby="catalogo-title"
        className="bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <PropertyCatalog
            properties={properties}
            neighborhoods={neighborhoods}
            filters={filters}
            onFiltersChange={setFilters}
          />
        </div>
      </section>
    </>
  );
}
