export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  host: {
    name: string;
    avatar: string;
    isSuperhost: boolean;
  };
  amenities: string[];
  description: string;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  propertyType: string;
  category: string;
  availableFrom: Date;
  availableTo: Date;
  isGuestFavorite?: boolean;
  pricesIncludeAllFees?: boolean;
}

// ✅ First 7 fully working properties
export const dummyProperties: Property[] = [
  {
    id: "1",
    title: "Apartment in Kuala Lumpur",
    location: "Kuala Lumpur, Malaysia",
    price: 56,
    rating: 4.87,
    reviewCount: 127,
    images: [
      "/luxury-beachfront-villa-exterior.jpg",
      "/modern-living-room-ocean-view.jpg",
      "/luxury-ocean-bedroom.png",
      "/infinity-pool-ocean-view.png",
      "/modern-kitchen-island.png",
    ],
    host: { name: "Sarah", avatar: "/woman-profile.png", isSuperhost: true },
    amenities: [
      "Wifi",
      "Kitchen",
      "Pool",
      "Hot tub",
      "Beach access",
      "Parking",
    ],
    description:
      "Experience luxury living in this stunning beachfront villa with panoramic ocean views.",
    bedrooms: 4,
    bathrooms: 3,
    guests: 8,
    propertyType: "Apartment",
    category: "trending",
    availableFrom: new Date("2024-01-01"),
    availableTo: new Date("2024-12-31"),
    isGuestFavorite: true,
    pricesIncludeAllFees: false,
  },
  {
    id: "2",
    title: "Beachfront Villa in Phuket",
    location: "Phuket, Thailand",
    price: 150,
    rating: 4.95,
    reviewCount: 212,
    images: [
      "/luxury-beachfront-villa-exterior.jpg",
      "/modern-living-room-ocean-view.jpg",
      "/luxury-ocean-bedroom.png",
    ],
    host: { name: "David", avatar: "/man-profile.png", isSuperhost: true },
    amenities: ["Wifi", "Pool", "Beach access", "Kitchen"],
    description: "Luxury villa with direct beach access and infinity pool.",
    bedrooms: 4,
    bathrooms: 3,
    guests: 8,
    propertyType: "Villa",
    category: "beachfront",
    availableFrom: new Date("2024-02-01"),
    availableTo: new Date("2024-12-31"),
    isGuestFavorite: true,
    pricesIncludeAllFees: true,
  },
  {
    id: "3",
    title: "Cozy Cabin in Canada",
    location: "Vancouver, Canada",
    price: 90,
    rating: 4.7,
    reviewCount: 89,
    images: [
      "/rustic-mountain-cabin-exterior.jpg",
      "/cozy-cabin-living-room-fireplace.jpg",
      "/rustic-bedroom-with-mountain-view.jpg",
    ],
    host: {
      name: "Emma",
      avatar: "/woman-profile-photo-business.jpg",
      isSuperhost: false,
    },
    amenities: ["Wifi", "Fireplace", "Parking"],
    description: "Escape to a cozy cabin surrounded by nature and mountains.",
    bedrooms: 2,
    bathrooms: 1,
    guests: 5,
    propertyType: "Cabin",
    category: "cabins",
    availableFrom: new Date("2024-03-01"),
    availableTo: new Date("2024-12-31"),
    isGuestFavorite: false,
    pricesIncludeAllFees: false,
  },
  {
    id: "4",
    title: "Modern Condo in Tokyo",
    location: "Tokyo, Japan",
    price: 120,
    rating: 4.9,
    reviewCount: 178,
    images: [
      "/modern-loft-apartment-exterior.jpg",
      "/industrial-loft-living-space.jpg",
      "/modern-loft-bedroom-city-view.jpg",
    ],
    host: { name: "Kenji", avatar: "/man-profile.png", isSuperhost: true },
    amenities: ["Wifi", "Kitchen", "Air conditioning"],
    description: "Sleek modern condo in the heart of Tokyo.",
    bedrooms: 1,
    bathrooms: 1,
    guests: 3,
    propertyType: "Condo",
    category: "amazing-views",
    availableFrom: new Date("2024-04-01"),
    availableTo: new Date("2024-12-31"),
    isGuestFavorite: false,
    pricesIncludeAllFees: true,
  },
  {
    id: "5",
    title: "Countryside Cottage in UK",
    location: "Cambridge, UK",
    price: 75,
    rating: 4.8,
    reviewCount: 134,
    images: [
      "/english-countryside-cottage-exterior.jpg",
      "/cozy-cottage-living-room-traditional.jpg",
      "/cottage-bedroom-with-floral-decor.jpg",
    ],
    host: { name: "Alice", avatar: "/woman-profile.png", isSuperhost: false },
    amenities: ["Wifi", "Garden", "Parking"],
    description: "Charming countryside cottage with English garden views.",
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    propertyType: "Cottage",
    category: "countryside",
    availableFrom: new Date("2024-05-01"),
    availableTo: new Date("2024-12-31"),
    isGuestFavorite: true,
    pricesIncludeAllFees: false,
  },
  {
    id: "6",
    title: "Luxury Loft in New York",
    location: "New York, USA",
    price: 200,
    rating: 4.96,
    reviewCount: 256,
    images: [
      "/modern-loft-apartment-exterior.jpg",
      "/industrial-loft-living-space.jpg",
      "/city-skyline-view-from-loft.jpg",
    ],
    host: { name: "Michael", avatar: "/man-profile.png", isSuperhost: true },
    amenities: ["Wifi", "Gym", "Elevator"],
    description: "Luxury loft with stunning Manhattan skyline views.",
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    propertyType: "Loft",
    category: "luxe",
    availableFrom: new Date("2024-06-01"),
    availableTo: new Date("2024-12-31"),
    isGuestFavorite: false,
    pricesIncludeAllFees: true,
  },
  {
    id: "7",
    title: "Tiny Home in Sydney",
    location: "Sydney, Australia",
    price: 65,
    rating: 4.6,
    reviewCount: 73,
    images: [
      "/modern-loft-apartment-exterior.jpg",
      "/contemporary-loft-kitchen.jpg",
      "/english-garden-cottage-view.jpg",
    ],
    host: {
      name: "Olivia",
      avatar: "/woman-profile-photo-business.jpg",
      isSuperhost: false,
    },
    amenities: ["Wifi", "Kitchenette", "Parking"],
    description: "Compact and stylish tiny home in Sydney.",
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    propertyType: "Tiny Home",
    category: "tiny-homes",
    availableFrom: new Date("2024-07-01"),
    availableTo: new Date("2024-12-31"),
    isGuestFavorite: true,
    pricesIncludeAllFees: false,
  },
];

// ✅ Additional properties 8 → 56 (generated dynamically)
const additionalProperties: Property[] = [];
const locations = [
  "Bangkok, Thailand",
  "London, UK",
  "Paris, France",
  "Berlin, Germany",
  "Seoul, Korea",
  "Singapore",
  "Hong Kong",
  "Melbourne, Australia",
  "Toronto, Canada",
  "Los Angeles, USA",
];
const propertyTypes = [
  "Apartment",
  "Condo",
  "Room",
  "House",
  "Villa",
  "Loft",
  "Studio",
];
const imageOptions = [
  [
    "/luxury-beachfront-villa-exterior.jpg",
    "/modern-living-room-ocean-view.jpg",
    "/luxury-ocean-bedroom.png",
  ],
  [
    "/rustic-mountain-cabin-exterior.jpg",
    "/cozy-cabin-living-room-fireplace.jpg",
    "/rustic-bedroom-with-mountain-view.jpg",
  ],
  [
    "/modern-loft-apartment-exterior.jpg",
    "/industrial-loft-living-space.jpg",
    "/modern-loft-bedroom-city-view.jpg",
  ],
];
const avatarOptions = [
  "/woman-profile.png",
  "/man-profile.png",
  "/woman-profile-photo-business.jpg",
  "/elderly-man-profile-photo.jpg",
];

for (let i = 8; i <= 56; i++) {
  const location = locations[(i - 8) % locations.length];
  const propertyType = propertyTypes[(i - 8) % propertyTypes.length];
  additionalProperties.push({
    id: i.toString(),
    title: `${propertyType} in ${location.split(",")[0]}`,
    location,
    price: Math.floor(Math.random() * 200) + 30,
    rating: Math.round((Math.random() * 0.5 + 4.5) * 100) / 100,
    reviewCount: Math.floor(Math.random() * 300) + 50,
    images: imageOptions[(i - 8) % imageOptions.length],
    host: {
      name: `Host${i}`,
      avatar: avatarOptions[(i - 8) % avatarOptions.length],
      isSuperhost: Math.random() > 0.5,
    },
    amenities: ["Wifi", "Kitchen", "Parking"],
    description: `${propertyType} in ${location}`,
    bedrooms: Math.floor(Math.random() * 3) + 1,
    bathrooms: Math.floor(Math.random() * 2) + 1,
    guests: Math.floor(Math.random() * 6) + 2,
    propertyType,
    category: "trending",
    availableFrom: new Date("2024-01-01"),
    availableTo: new Date("2024-12-31"),
    isGuestFavorite: Math.random() > 0.3,
    pricesIncludeAllFees: Math.random() > 0.8,
  });
}

// ✅ Export all properties
export const allProperties = [...dummyProperties, ...additionalProperties];
