"use client";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { PropertyImageGallery } from "@/components/property-image-gallery";
import { PropertyInfo } from "@/components/property-info";
import { PropertyAmenities } from "@/components/property-amenities";
import { PropertyReviews } from "@/components/property-reviews";
import { PropertyLocation } from "@/components/property-location";
import { BookingCard } from "@/components/booking-card";
import { dummyProperties } from "@/lib/dummy-data";
import { Footer } from "@/components/footer";

interface PropertyPageProps {
  params: {
    id: string;
  };
}

export default function PropertyPage({ params }: PropertyPageProps) {
  const property = dummyProperties.find((p) => p.id === params.id);

  if (!property) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 mt-24">
        <div className="mb-4 sm:mb-6">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-foreground mb-2 leading-tight">
            {property.title}
          </h1>
          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0 text-sm">
            <div className="flex items-center space-x-1">
              <span className="font-medium">{property.rating}</span>
              <span>★</span>
              <span className="text-muted-foreground">
                ({property.reviewCount} reviews)
              </span>
            </div>
            <span className="hidden sm:inline text-muted-foreground">•</span>
            <span className="text-muted-foreground underline">
              {property.location}
            </span>
          </div>
        </div>

        <PropertyImageGallery images={property.images} title={property.title} />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mt-6 sm:mt-8">
          {/* Left Column - Property Details */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            <PropertyInfo property={property} />
            <PropertyAmenities amenities={property.amenities} />
            <PropertyReviews
              rating={property.rating}
              reviewCount={property.reviewCount}
              propertyId={property.id}
            />
            <PropertyLocation location={property.location} />
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1 order-first lg:order-last">
            <div className="lg:sticky lg:top-8">
              <BookingCard property={property} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
