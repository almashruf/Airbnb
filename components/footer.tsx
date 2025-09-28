"use client";

import { useState } from "react";
import Link from "next/link";
import { Globe, Facebook, Twitter, Instagram } from "lucide-react";

type Destination = {
  city: string;
  type: string;
  category: string;
};

const allDestinations: Destination[] = [
  { city: "Raleigh", type: "Villa rentals", category: "Popular" },
  { city: "Lake Michigan", type: "House rentals", category: "Popular" },
  { city: "San Juan", type: "Villa rentals", category: "Beach" },
  { city: "Pittsburgh", type: "Monthly Rentals", category: "Popular" },
  { city: "Charlotte", type: "Condo rentals", category: "Arts & culture" },
  { city: "Maui", type: "Cottage rentals", category: "Beach" },
  { city: "Kaua'i County", type: "Vacation rentals", category: "Outdoors" },
  { city: "Barcelona", type: "House rentals", category: "Unique stays" },
  { city: "Memphis", type: "Apartment rentals", category: "Things to do" },
  { city: "Athens", type: "Monthly Rentals", category: "Arts & culture" },
  { city: "Detroit", type: "Apartment rentals", category: "Popular" },
  { city: "Traverse City", type: "Condo rentals", category: "Outdoors" },
  {
    city: "Lisbon",
    type: "Apartment rentals",
    category: "Travel tips & inspiration",
  },
  { city: "Tokyo", type: "Villa rentals", category: "Unique stays" },
  { city: "Rio de Janeiro", type: "House rentals", category: "Beach" },
];

const categories = [
  "Popular",
  "Arts & culture",
  "Beach",
  "Mountains",
  "Outdoors",
  "Things to do",
  "Unique stays",
  "Travel tips & inspiration",
  "Airbnb-friendly apartments",
];

export function Footer() {
  const [activeCategory, setActiveCategory] = useState("Popular");

  const filteredDestinations = allDestinations.filter(
    (dest) => dest.category === activeCategory
  );

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Inspiration Section */}
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Inspiration for future getaways
          </h2>
          <div className="border-b border-gray-200">
            <nav className="flex justify-center space-x-4 overflow-x-auto py-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap pb-4 font-medium ${
                    activeCategory === category
                      ? "text-gray-900 border-b-2 border-gray-900"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {category}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="flex flex-wrap justify-center gap-8 mb-12 text-sm">
          {filteredDestinations.map((destination, index) => (
            <div key={index} className="flex flex-col w-40 items-center">
              <div className="font-medium text-gray-900">
                {destination.city}
              </div>
              <div className="text-gray-600">{destination.type}</div>
            </div>
          ))}

          {filteredDestinations.length === 0 && (
            <p className="text-gray-500 mt-4">No destinations found.</p>
          )}
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Support */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  AirCover
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  Anti-discrimination
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  Disability support
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  Cancellation options
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  Report neighbourhood concern
                </Link>
              </li>
            </ul>
          </div>

          {/* Hosting */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Hosting</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  Airbnb your home
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  Airbnb your experience
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  Airbnb your service
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  AirCover for Hosts
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  Hosting resources
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  Community forum
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  Hosting responsibly
                </Link>
              </li>
            </ul>
          </div>

          {/* Airbnb */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Airbnb</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  2025 Summer Release
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  Newsroom
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  Investors
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  Gift cards
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  Airbnb.org emergency stays
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
            <div className="flex flex-wrap items-center space-x-4 text-sm text-gray-600">
              <span>© 2025 Airbnb, Inc.</span>
              <Link href="#" className="hover:text-gray-900">
                Terms
              </Link>
              <Link href="#" className="hover:text-gray-900">
                Sitemap
              </Link>
              <Link href="#" className="hover:text-gray-900">
                Privacy
              </Link>
              <Link href="#" className="hover:text-gray-900 flex items-center">
                Your Privacy Choices
                <span className="ml-1 text-blue-600">🔒</span>
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 text-sm font-medium text-gray-900 hover:text-gray-600">
                <Globe className="w-4 h-4" />
                <span>English (US)</span>
              </button>
              <button className="text-sm font-medium text-gray-900 hover:text-gray-600">
                $ USD
              </button>
              <div className="flex items-center space-x-2">
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  <Facebook className="w-5 h-5" />
                </Link>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  <Twitter className="w-5 h-5" />
                </Link>
                <Link href="#" className="text-gray-600 hover:text-gray-900">
                  <Instagram className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
