// dummy-data.js
const allProperties = [
  {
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
  // ... add the rest manually or generate dynamically
];

// optional: generate additional properties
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

for (let i = 3; i <= 56; i++) {
  const location = locations[i % locations.length];
  const propertyType = propertyTypes[i % propertyTypes.length];
  allProperties.push({
    title: `${propertyType} in ${location.split(",")[0]}`,
    location,
    price: Math.floor(Math.random() * 200) + 30,
    rating: Math.round((Math.random() * 0.5 + 4.5) * 100) / 100,
    reviewCount: Math.floor(Math.random() * 300) + 50,
    images: [
      "/luxury-beachfront-villa-exterior.jpg",
      "/modern-living-room-ocean-view.jpg",
      "/luxury-ocean-bedroom.png",
    ],
    host: {
      name: `Host${i}`,
      avatar: "/woman-profile.png",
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

module.exports = { allProperties };
