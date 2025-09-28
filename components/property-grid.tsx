// property-grid.tsx
"use client";

import { useMemo } from "react";
import { PropertyCard } from "@/components/property-card";
import { allProperties } from "@/lib/dummy-data";
import type { SearchFilters } from "@/components/enhanced-search";

interface PropertyGridProps {
  filters: SearchFilters;
  selectedCategory: string;
}

export function PropertyGrid({ filters, selectedCategory }: PropertyGridProps) {
  const filteredProperties = useMemo(() => {
    let filtered = allProperties;

    // Category filter
    if (selectedCategory !== "trending") {
      filtered = filtered.filter(
        (property) => property.category === selectedCategory
      );
    }

    // Location filter
    if (filters.location) {
      filtered = filtered.filter(
        (property) =>
          property.location
            .toLowerCase()
            .includes(filters.location.toLowerCase()) ||
          property.title.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    // Guests filter
    if (filters.guests > 1) {
      filtered = filtered.filter(
        (property) => property.guests >= filters.guests
      );
    }

    // Availability filter
    if (filters.checkIn && filters.checkOut) {
      const checkIn = new Date(filters.checkIn);
      const checkOut = new Date(filters.checkOut);

      filtered = filtered.filter(
        (property) =>
          checkIn >= property.availableFrom && checkOut <= property.availableTo
      );
    }

    return filtered.slice(0, 7); // only 7 items
  }, [selectedCategory, filters]);

  // Repeat 4 times for 4 rows
  const repeatedProperties = Array(4).fill(filteredProperties).flat();

  return (
    <div className="space-y-12">
      {filteredProperties.length > 0 ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-gray-900">
              Featured Properties
            </h2>
            <button className="text-gray-600 hover:text-gray-900 font-medium">
              <span className="mr-2">Show all</span> →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-6">
            {repeatedProperties.map((property, index) => (
              <PropertyCard
                key={`${property.id}-${index}`}
                property={property}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No properties found matching your criteria.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Try adjusting your search filters or dates.
          </p>
        </div>
      )}
    </div>
  );
}
