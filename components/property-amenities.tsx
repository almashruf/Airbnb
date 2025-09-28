import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Wifi, Car, Utensils, Waves, Mountain, Flame } from "lucide-react"

interface PropertyAmenitiesProps {
  amenities: string[]
}

const getAmenityIcon = (amenity: string) => {
  const amenityLower = amenity.toLowerCase()
  if (amenityLower.includes("wifi")) return <Wifi className="h-5 w-5" />
  if (amenityLower.includes("parking")) return <Car className="h-5 w-5" />
  if (amenityLower.includes("kitchen")) return <Utensils className="h-5 w-5" />
  if (amenityLower.includes("pool")) return <Waves className="h-5 w-5" />
  if (amenityLower.includes("mountain") || amenityLower.includes("view")) return <Mountain className="h-5 w-5" />
  if (amenityLower.includes("fireplace")) return <Flame className="h-5 w-5" />
  return <div className="w-5 h-5 bg-muted rounded" />
}

export function PropertyAmenities({ amenities }: PropertyAmenitiesProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">What this place offers</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {amenities.slice(0, 10).map((amenity, index) => (
          <div key={index} className="flex items-center space-x-3 py-2">
            {getAmenityIcon(amenity)}
            <span className="text-foreground">{amenity}</span>
          </div>
        ))}
      </div>

      {amenities.length > 10 && (
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="mt-4 bg-transparent">
              Show all {amenities.length} amenities
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>What this place offers</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {amenities.map((amenity, index) => (
                <div key={index} className="flex items-center space-x-3 py-2">
                  {getAmenityIcon(amenity)}
                  <span className="text-foreground">{amenity}</span>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
