import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"

interface PropertyReviewsProps {
  rating: number
  reviewCount: number
  propertyId: string
}

// Dummy review data
const dummyReviews = [
  {
    id: "1",
    author: "Sarah M.",
    avatar: "/placeholder.svg?height=40&width=40&text=SM",
    date: "March 2024",
    rating: 5,
    content:
      "Amazing place with stunning views! The host was incredibly welcoming and the property exceeded our expectations. Would definitely stay here again.",
  },
  {
    id: "2",
    author: "John D.",
    avatar: "/placeholder.svg?height=40&width=40&text=JD",
    date: "February 2024",
    rating: 5,
    content:
      "Perfect location and beautifully maintained property. Everything was exactly as described and the amenities were top-notch.",
  },
  {
    id: "3",
    author: "Emily R.",
    avatar: "/placeholder.svg?height=40&width=40&text=ER",
    date: "January 2024",
    rating: 4,
    content:
      "Great stay overall! The property is in an excellent location and very clean. Minor issue with WiFi but host resolved it quickly.",
  },
]

export function PropertyReviews({ rating, reviewCount, propertyId }: PropertyReviewsProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Star className="h-5 w-5 fill-foreground text-foreground" />
          <span className="text-xl font-semibold">{rating}</span>
        </div>
        <span className="text-muted-foreground">•</span>
        <span className="text-muted-foreground">{reviewCount} reviews</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dummyReviews.map((review) => (
          <Card key={review.id} className="p-6 border-0 shadow-none">
            <div className="flex items-start space-x-4">
              <Avatar>
                <AvatarImage src={review.avatar || "/placeholder.svg"} alt={review.author} />
                <AvatarFallback>{review.author.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{review.author}</h4>
                  <span className="text-sm text-muted-foreground">{review.date}</span>
                </div>
                <div className="flex items-center space-x-1">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-foreground text-foreground" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{review.content}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Button variant="outline" className="w-full md:w-auto bg-transparent">
        Show all {reviewCount} reviews
      </Button>
    </div>
  )
}
