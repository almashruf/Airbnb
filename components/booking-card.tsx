"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import type { Property } from "@/lib/dummy-data";
import { format } from "date-fns";
import { Star, Minus, Plus } from "lucide-react";

interface BookingCardProps {
  property: Property;
}

export function BookingCard({ property }: BookingCardProps) {
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState(1);
  const [isGuestsOpen, setIsGuestsOpen] = useState(false);

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const nights = calculateNights();
  const subtotal = nights * property.price;
  const serviceFee = Math.round(subtotal * 0.14);
  const total = subtotal + serviceFee;

  return (
    <Card className="p-4 sm:p-6 shadow-lg border border-border">
      <div className="space-y-4 sm:space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-baseline space-x-1">
            <span className="text-xl sm:text-2xl font-semibold">
              ${property.price}
            </span>
            <span className="text-muted-foreground">night</span>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-foreground text-foreground" />
            <span className="font-medium">{property.rating}</span>
            <span className="text-muted-foreground text-sm">
              ({property.reviewCount})
            </span>
          </div>
        </div>

        <div className="space-y-2 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-0 border border-border rounded-lg overflow-hidden">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                className="h-12 sm:h-14 justify-start rounded-none border-b sm:border-b-0 sm:border-r border-border w-full"
              >
                <div className="text-left">
                  <div className="text-xs font-semibold text-foreground">
                    CHECK-IN
                  </div>
                  <div className="text-sm">
                    {checkIn ? format(checkIn, "M/d/yyyy") : "Add date"}
                  </div>
                </div>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={checkIn}
                onSelect={setCheckIn}
                disabled={(date) => date < new Date()}
                initialFocus
              />
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                className="h-12 sm:h-14 justify-start rounded-none w-full"
              >
                <div className="text-left">
                  <div className="text-xs font-semibold text-foreground">
                    CHECKOUT
                  </div>
                  <div className="text-sm">
                    {checkOut ? format(checkOut, "M/d/yyyy") : "Add date"}
                  </div>
                </div>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={checkOut}
                onSelect={setCheckOut}
                disabled={(date) =>
                  date < new Date() || (checkIn && date <= checkIn)
                }
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <Popover open={isGuestsOpen} onOpenChange={setIsGuestsOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className="w-full h-12 sm:h-14 justify-start border border-border rounded-lg"
            >
              <div className="text-left">
                <div className="text-xs font-semibold text-foreground">
                  GUESTS
                </div>
                <div className="text-sm">
                  {guests === 1 ? "1 guest" : `${guests} guests`}
                </div>
              </div>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="start">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Adults</div>
                  <div className="text-sm text-muted-foreground">
                    Ages 13 or above
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full bg-transparent"
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    disabled={guests <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-8 text-center">{guests}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full bg-transparent"
                    onClick={() =>
                      setGuests(Math.min(property.guests, guests + 1))
                    }
                    disabled={guests >= property.guests}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <Button
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12"
          disabled={!checkIn || !checkOut}
        >
          Reserve
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          You won't be charged yet
        </p>

        {nights > 0 && (
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="underline">
                ${property.price} x {nights} nights
              </span>
              <span>${subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="underline">Service fee</span>
              <span>${serviceFee}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>${total}</span>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
