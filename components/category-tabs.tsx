"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { motion } from "framer-motion"

const categories = [
  { id: "trending", label: "Trending", icon: "🔥" },
  { id: "beachfront", label: "Beachfront", icon: "🏖️" },
  { id: "cabins", label: "Cabins", icon: "🏕️" },
  { id: "luxe", label: "Luxe", icon: "💎" },
  { id: "countryside", label: "Countryside", icon: "🌾" },
  { id: "amazing-views", label: "Amazing views", icon: "🏔️" },
  { id: "tiny-homes", label: "Tiny homes", icon: "🏠" },
  { id: "islands", label: "Islands", icon: "🏝️" },
]

interface CategoryTabsProps {
  selectedCategory?: string
  onCategoryChange?: (category: string) => void
}

export function CategoryTabs({ selectedCategory = "trending", onCategoryChange }: CategoryTabsProps) {
  const [activeCategory, setActiveCategory] = useState(selectedCategory)

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId)
    onCategoryChange?.(categoryId)
  }

  return (
    <div className="w-full">
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex space-x-6 pb-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: index * 0.05,
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }} transition={{ duration: 0.2 }}>
                <Button
                  variant="ghost"
                  className={`flex flex-col items-center space-y-2 h-auto py-3 px-4 min-w-[80px] hover:bg-transparent relative ${
                    activeCategory === category.id
                      ? "border-b-2 border-gray-900 rounded-none"
                      : "border-b-2 border-transparent rounded-none"
                  }`}
                  onClick={() => handleCategoryClick(category.id)}
                >
                  <motion.span className="text-2xl" whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }}>
                    {category.icon}
                  </motion.span>
                  <motion.span
                    className={`text-xs font-medium whitespace-nowrap ${
                      activeCategory === category.id ? "text-gray-900" : "text-gray-500"
                    }`}
                    animate={{
                      color: activeCategory === category.id ? "#111827" : "#6B7280",
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    {category.label}
                  </motion.span>

                  {activeCategory === category.id && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900"
                      layoutId="activeTab"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                      }}
                    />
                  )}
                </Button>
              </motion.div>
            </motion.div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  )
}
