// property-backend/models/Property.ts
import mongoose from "mongoose";

const propertySchema = new mongoose.Schema({
  title: String,
  location: String,
  price: Number,
  rating: Number,
  reviewCount: Number,
  images: [String],
  host: {
    name: String,
    avatar: String,
    isSuperhost: Boolean,
  },
  amenities: [String],
  description: String,
  bedrooms: Number,
  bathrooms: Number,
  guests: Number,
  propertyType: String,
  category: String,
  availableFrom: Date,
  availableTo: Date,
  isGuestFavorite: Boolean,
  pricesIncludeAllFees: Boolean,
});

const Property =
  mongoose.models.Property || mongoose.model("Property", propertySchema);
export default Property;
