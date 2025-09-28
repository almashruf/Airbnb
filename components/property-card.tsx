"use client";

import type React from "react";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Star, ChevronLeft, ChevronRight } from "lucide-react";
import type { Property } from "@/lib/dummy-data";
import Link from "next/link";
import Image from "next/image";

interface PropertyCardProps {
  property: Property & {
    isGuestFavorite?: boolean;
    pricesIncludeAllFees?: boolean;
  };
}

export function PropertyCard({ property }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const toggleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  return (
    <Link href={`/property/${property.id}`}>
      <Card className="group cursor-pointer border-0 shadow-none hover:shadow-lg transition-shadow duration-200">
        <div className="relative aspect-square overflow-hidden rounded-xl">
          <Image
            src={property.images[currentImageIndex] || "/placeholder.svg"}
            alt={property.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-200"
          />

          {property.images.length > 1 && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background/90 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 rounded-full"
                onClick={prevImage}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background/90 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 rounded-full"
                onClick={nextImage}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 right-3 bg-background/80 hover:bg-background/90 h-8 w-8 rounded-full"
            onClick={toggleLike}
          >
            <Heart
              className={`h-4 w-4 ${
                isLiked ? "fill-primary text-primary" : "text-foreground"
              }`}
            />
          </Button>

          {property.host.isSuperhost && (
            <Badge className="absolute top-3 left-3 bg-background text-foreground">
              Superhost
            </Badge>
          )}

          {property.isGuestFavorite && (
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
              <span className="text-xs font-medium text-gray-700">
                Guest favourite
              </span>
            </div>
          )}

          {property.pricesIncludeAllFees && (
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
              <div className="w-4 h-4 bg-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">💖</span>
              </div>
              <span className="text-xs font-medium text-gray-700">
                Prices include all fees
              </span>
            </div>
          )}

          {property.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1">
              {property.images.map((_, index) => (
                <div
                  key={index}
                  className={`w-1.5 h-1.5 rounded-full ${
                    index === currentImageIndex
                      ? "bg-background"
                      : "bg-background/50"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="pt-3 space-y-1">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-foreground truncate pr-2">
              {property.location}
            </h3>
            <div className="flex items-center space-x-1 flex-shrink-0">
              <Star className="h-3 w-3 fill-foreground text-foreground" />
              <span className="text-sm font-medium">{property.rating}</span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground truncate">
            {property.title}
          </p>
          <p className="text-sm text-muted-foreground">
            {property.guests} guests · {property.bedrooms} bedrooms
          </p>

          <div className="pt-1">
            <span className="font-semibold text-foreground">
              ${property.price}
            </span>
            <span className="text-muted-foreground"> night</span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
