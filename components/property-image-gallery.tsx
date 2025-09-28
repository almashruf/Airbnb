"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { ChevronLeft, ChevronRight, Grid3X3 } from "lucide-react"
import Image from "next/image"

interface PropertyImageGalleryProps {
  images: string[]
  title: string
}

export function PropertyImageGallery({ images, title }: PropertyImageGalleryProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <>
      {/* Mobile Layout - Single Image with Dots */}
      <div className="block lg:hidden">
        <div className="relative aspect-square rounded-xl overflow-hidden">
          <Image src={images[currentImageIndex] || "/placeholder.svg"} alt={title} fill className="object-cover" />

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background/90 h-8 w-8 rounded-full"
                onClick={prevImage}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background/90 h-8 w-8 rounded-full"
                onClick={nextImage}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </>
          )}

          {/* Image Dots */}
          {images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1">
              {images.map((_, index) => (
                <button
                  key={index}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    index === currentImageIndex ? "bg-background" : "bg-background/50"
                  }`}
                  onClick={() => setCurrentImageIndex(index)}
                />
              ))}
            </div>
          )}

          {/* Show All Photos Button */}
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="absolute bottom-4 right-4 bg-background/90 hover:bg-background text-xs"
              >
                <Grid3X3 className="h-3 w-3 mr-1" />
                Show all
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">
                    {currentImageIndex + 1} / {images.length}
                  </h3>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="icon" onClick={prevImage}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={nextImage}>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="relative aspect-video">
                  <Image
                    src={images[currentImageIndex] || "/placeholder.svg"}
                    alt={`${title} - Image ${currentImageIndex + 1}`}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Desktop Layout - Grid */}
      <div className="hidden lg:block">
        <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[500px] rounded-xl overflow-hidden">
          {/* Main Image */}
          <div className="col-span-2 row-span-2 relative">
            <Image src={images[0] || "/placeholder.svg"} alt={title} fill className="object-cover" />
          </div>

          {/* Secondary Images */}
          {images.slice(1, 5).map((image, index) => (
            <div key={index} className="relative">
              <Image
                src={image || "/placeholder.svg"}
                alt={`${title} - Image ${index + 2}`}
                fill
                className="object-cover"
              />
            </div>
          ))}

          {/* Show All Photos Button */}
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="absolute bottom-4 right-4 bg-background/90 hover:bg-background">
                <Grid3X3 className="h-4 w-4 mr-2" />
                Show all photos
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">
                    {currentImageIndex + 1} / {images.length}
                  </h3>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="icon" onClick={prevImage}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={nextImage}>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="relative aspect-video">
                  <Image
                    src={images[currentImageIndex] || "/placeholder.svg"}
                    alt={`${title} - Image ${currentImageIndex + 1}`}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </>
  )
}
