"use client";

import { useState, useRef, useEffect } from "react";
import { Search, Plus, Minus, Navigation } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface SearchFilters {
  location: string;
  checkIn?: Date;
  checkOut?: Date;
  guests: number;
}

interface EnhancedSearchProps {
  onSearch: (filters: SearchFilters) => void;
}

interface SearchState {
  location: string;
  checkIn: Date | null;
  checkOut: Date | null;
  adults: number;
  children: number;
  infants: number;
  pets: number;
}

const suggestedDestinations = [
  {
    icon: <Navigation className="w-5 h-5 text-gray-600" />,
    title: "Nearby",
    subtitle: "Find what's around you",
  },
  {
    icon: (
      <div className="w-5 h-5 bg-blue-500 rounded flex items-center justify-center text-white">
        🏢
      </div>
    ),
    title: "Toronto, Canada",
    subtitle: "For sights like CN Tower",
  },
  {
    icon: (
      <div className="w-5 h-5 bg-green-500 rounded flex items-center justify-center text-white">
        🏛️
      </div>
    ),
    title: "Bangkok, Thailand",
    subtitle: "For its bustling nightlife",
  },
  {
    icon: (
      <div className="w-5 h-5 bg-red-500 rounded flex items-center justify-center text-white">
        🏰
      </div>
    ),
    title: "London, United Kingdom",
    subtitle: "For its stunning architecture",
  },
  {
    icon: (
      <div className="w-5 h-5 bg-yellow-500 rounded flex items-center justify-center text-white">
        🗽
      </div>
    ),
    title: "New York, NY",
    subtitle: "For its top-notch dining",
  },
  {
    icon: (
      <div className="w-5 h-5 bg-teal-500 rounded flex items-center justify-center text-white">
        🏔️
      </div>
    ),
    title: "Vancouver, Canada",
    subtitle: "For sights like Stanley Park",
  },
  {
    icon: (
      <div className="w-5 h-5 bg-orange-500 rounded flex items-center justify-center text-white">
        🏞️
      </div>
    ),
    title: "Calgary, Canada",
    subtitle: "For nature-lovers",
  },
];

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const daysOfWeek = ["S", "M", "T", "W", "T", "F", "S"];

export function EnhancedSearch({ onSearch }: EnhancedSearchProps) {
  const [searchState, setSearchState] = useState<SearchState>({
    location: "",
    checkIn: null,
    checkOut: null,
    adults: 0,
    children: 0,
    infants: 0,
    pets: 0,
  });
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      )
        setActiveSection(null);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const updateGuestCount = (type: keyof SearchState, inc: boolean) =>
    setSearchState((p) => ({
      ...p,
      [type]: Math.max(0, p[type] + (inc ? 1 : -1)),
    }));

  const getDaysInMonth = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth(), 1).getDay();

  const renderCalendar = (offset = 0) => {
    const date = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() + offset,
      1
    );
    const days: JSX.Element[] = Array.from(
      { length: getFirstDayOfMonth(date) },
      (_, i) => <div key={`empty-${i}`} className="w-10 h-10" />
    );

    for (let day = 1; day <= getDaysInMonth(date); day++) {
      const selectedDate = new Date(date.getFullYear(), date.getMonth(), day);
      days.push(
        <button
          key={day}
          className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center text-sm font-medium"
          onClick={() => {
            setSearchState((p) =>
              !p.checkIn || (p.checkOut && selectedDate <= p.checkIn)
                ? { ...p, checkIn: selectedDate, checkOut: null }
                : !p.checkOut && selectedDate > p.checkIn
                ? { ...p, checkOut: selectedDate }
                : p
            );
          }}
        >
          {day}
        </button>
      );
    }

    return (
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-4 text-center">
          {months[date.getMonth()]} {date.getFullYear()}
        </h3>
        <div className="grid grid-cols-7 gap-1 mb-2">
          {daysOfWeek.map((d) => (
            <div
              key={d}
              className="w-10 h-8 flex items-center justify-center text-xs font-medium text-gray-500"
            >
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">{days}</div>
      </div>
    );
  };

  const guestTypes = [
    { key: "adults", label: "Adults", desc: "Ages 13 or above" },
    { key: "children", label: "Children", desc: "Ages 2–12" },
    { key: "infants", label: "Infants", desc: "Under 2" },
    { key: "pets", label: "Pets", desc: "Bringing a service animal?" },
  ] as const;

  const handleSearchClick = () => {
    const totalGuests = searchState.adults + searchState.children;
    onSearch({
      location: searchState.location,
      checkIn: searchState.checkIn || undefined,
      checkOut: searchState.checkOut || undefined,
      guests: totalGuests > 0 ? totalGuests : 1,
    });
    setActiveSection(null);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-4xl mx-auto mt-4">
      {/* Search Bar */}
      <motion.div
        className="bg-white border border-gray-300 rounded-full shadow-lg overflow-hidden"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center">
          {["where", "checkin", "checkout", "guests"].map((section) => (
            <motion.button
              key={section}
              className={`flex-1 px-6 py-4 text-left hover:bg-gray-50 ${
                activeSection === section
                  ? "bg-white shadow-lg rounded-full m-1"
                  : ""
              }`}
              onClick={() =>
                setActiveSection(activeSection === section ? null : section)
              }
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-xs font-semibold text-gray-900 mb-1 capitalize">
                {section === "checkin"
                  ? "Check in"
                  : section === "checkout"
                  ? "Check out"
                  : section === "guests"
                  ? "Who"
                  : "Where"}
              </div>
              <div className="text-sm text-gray-500">
                {section === "where" &&
                  (searchState.location || "Search destinations")}
                {section === "checkin" &&
                  (searchState.checkIn?.toLocaleDateString() || "Add dates")}
                {section === "checkout" &&
                  (searchState.checkOut?.toLocaleDateString() || "Add dates")}
                {section === "guests" &&
                  (searchState.adults + searchState.children > 0
                    ? `${searchState.adults + searchState.children} guests${
                        searchState.infants
                          ? `, ${searchState.infants} infants`
                          : ""
                      }${searchState.pets ? `, ${searchState.pets} pets` : ""}`
                    : "Add guests")}
              </div>
            </motion.button>
          ))}
          <motion.button
            className="bg-[#FF385C] rounded-full p-4 m-4 hover:bg-[#E31C5F]"
            whileHover={{ scale: 1.05 }}
            onClick={handleSearchClick}
          >
            <Search className="w-4 h-4 text-white" />
          </motion.button>
        </div>
      </motion.div>

      {/* Dropdown Panels */}
      <AnimatePresence>
        {activeSection && (
          <motion.div
            className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-gray-200 z-50"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            {/* Locations */}
            {activeSection === "where" && (
              <div className="p-6 space-y-3">
                <h3 className="text-lg font-semibold mb-4">
                  Suggested destinations
                </h3>
                {suggestedDestinations.map((d, i) => (
                  <motion.button
                    key={i}
                    className="w-full flex items-center p-3 hover:bg-gray-50 rounded-lg text-left"
                    whileHover={{ x: 4 }}
                    onClick={() => {
                      setSearchState((p) => ({ ...p, location: d.title }));
                      setActiveSection(null);
                    }}
                  >
                    <div className="mr-4">{d.icon}</div>
                    <div>
                      <div className="font-medium text-gray-900">{d.title}</div>
                      <div className="text-sm text-gray-500">{d.subtitle}</div>
                    </div>
                  </motion.button>
                ))}
              </div>
            )}

            {/* Calendar */}
            {(activeSection === "checkin" || activeSection === "checkout") && (
              <div className="p-6 flex justify-center space-x-8">
                {[0, 1].map((o) => renderCalendar(o))}
              </div>
            )}

            {/* Guests */}
            {activeSection === "guests" && (
              <div className="p-6 space-y-6">
                {guestTypes.map(({ key, label, desc }) => (
                  <div key={key} className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">{label}</div>
                      <div className="text-sm text-gray-500">{desc}</div>
                    </div>
                    <div className="flex items-center space-x-3">
                      {[false, true].map((inc) => (
                        <motion.button
                          key={String(inc)}
                          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-900 disabled:opacity-50"
                          onClick={() => updateGuestCount(key, inc)}
                          disabled={!inc && searchState[key] === 0}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          {inc ? (
                            <Plus className="w-3 h-3" />
                          ) : (
                            <Minus className="w-3 h-3" />
                          )}
                        </motion.button>
                      ))}
                      <span className="w-8 text-center font-medium">
                        {searchState[key]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
