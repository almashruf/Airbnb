"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import {
  EnhancedSearch,
  type SearchFilters,
} from "@/components/enhanced-search";
import { PropertyGrid } from "@/components/property-grid";
import { Footer } from "@/components/footer";

export default function HomePage() {
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    location: "",
    checkIn: undefined,
    checkOut: undefined,
    guests: 1,
  });

  const [selectedCategory, setSelectedCategory] = useState("trending");

  const handleSearch = (filters: SearchFilters) => {
    setSearchFilters(filters);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <section className="pt-24 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <EnhancedSearch onSearch={handleSearch} />
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-16 flex-1">
        <div className="max-w-7xl mx-auto">
          <PropertyGrid
            filters={searchFilters}
            selectedCategory={selectedCategory}
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
