import { Card } from "@/components/ui/card"
import { MapPin } from "lucide-react"

interface PropertyLocationProps {
  location: string
}

export function PropertyLocation({ location }: PropertyLocationProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Where you'll be</h3>

      <Card className="p-6">
        <div className="flex items-center space-x-3 mb-4">
          <MapPin className="h-5 w-5 text-primary" />
          <span className="font-medium">{location}</span>
        </div>

        {/* Placeholder for map */}
        <div className="w-full h-64 bg-muted rounded-lg flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <MapPin className="h-8 w-8 mx-auto mb-2" />
            <p>Interactive map would be displayed here</p>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-sm text-muted-foreground">
            This location is perfect for exploring the local area with easy access to attractions, restaurants, and
            transportation.
          </p>
        </div>
      </Card>
    </div>
  )
}
