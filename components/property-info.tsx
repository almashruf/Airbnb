import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Property } from "@/lib/dummy-data"
import { Users, Bed, Bath, Home } from "lucide-react"
import Image from "next/image"

interface PropertyInfoProps {
  property: Property
}

export function PropertyInfo({ property }: PropertyInfoProps) {
  return (
    <div className="space-y-6">
      {/* Host Info */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold mb-2">
            {property.propertyType} hosted by {property.host.name}
          </h2>
          <div className="flex items-center space-x-4 text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{property.guests} guests</span>
            </div>
            <div className="flex items-center space-x-1">
              <Bed className="h-4 w-4" />
              <span>{property.bedrooms} bedrooms</span>
            </div>
            <div className="flex items-center space-x-1">
              <Bath className="h-4 w-4" />
              <span>{property.bathrooms} bathrooms</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="relative w-12 h-12">
            <Image
              src={property.host.avatar || "/placeholder.svg"}
              alt={property.host.name}
              fill
              className="object-cover rounded-full"
            />
          </div>
          {property.host.isSuperhost && <Badge variant="secondary">Superhost</Badge>}
        </div>
      </div>

      <Separator />

      {/* Description */}
      <div>
        <p className="text-foreground leading-relaxed">{property.description}</p>
      </div>

      <Separator />

      {/* Property Highlights */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">What this place offers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {property.amenities.slice(0, 6).map((amenity, index) => (
            <div key={index} className="flex items-center space-x-3">
              <Home className="h-5 w-5 text-muted-foreground" />
              <span>{amenity}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
