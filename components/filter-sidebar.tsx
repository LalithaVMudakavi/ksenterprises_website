'use client'

import React from 'react'
import { ChevronDown, X } from 'lucide-react'
import { CATEGORIES } from '@/lib/products'

interface FilterSidebarProps {
  selectedCategory?: string
  selectedPriceRange?: [number, number]
  selectedRating?: number
  sortBy?: string
  onCategoryChange: (category: string | undefined) => void
  onPriceChange: (range: [number, number]) => void
  onRatingChange: (rating: number | undefined) => void
  onSortChange: (sort: string) => void
  onClose?: () => void
}

export function FilterSidebar({
  selectedCategory,
  selectedPriceRange = [0, 10000],
  selectedRating,
  sortBy = 'popular',
  onCategoryChange,
  onPriceChange,
  onRatingChange,
  onSortChange,
  onClose,
}: FilterSidebarProps) {
  const [expandedSections, setExpandedSections] = React.useState({
    sort: true,
    price: true,
    category: true,
    rating: true,
  })

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const priceRanges = [
    { label: 'Under ₹500', value: [0, 500] },
    { label: '₹500 - ₹1000', value: [500, 1000] },
    { label: '₹1000 - ₹2000', value: [1000, 2000] },
    { label: '₹2000 - ₹5000', value: [2000, 5000] },
    { label: 'Above ₹5000', value: [5000, 100000] },
  ]

  const ratings = [5, 4, 3, 2, 1]

  return (
    <div className="w-full md:w-64 card-base p-0 h-fit sticky top-24 overflow-y-auto">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="font-bold text-foreground">Filters</h3>
        <button onClick={onClose} className="md:hidden p-1 hover:bg-secondary rounded">
          <X size={18} />
        </button>
      </div>

      <div className="divide-y divide-border">
        {/* Sort By */}
        <div>
          <button
            onClick={() => toggleSection('sort')}
            className="w-full flex items-center justify-between px-4 py-3 hover:bg-secondary transition-colors"
          >
            <span className="font-semibold text-foreground text-sm">Sort By</span>
            <ChevronDown
              size={18}
              className={`transition-transform ${expandedSections.sort ? 'rotate-180' : ''}`}
            />
          </button>
          {expandedSections.sort && (
            <div className="px-4 py-3 space-y-2 bg-secondary/50">
              {[
                { label: 'Popular', value: 'popular' },
                { label: 'Newest', value: 'newest' },
                { label: 'Price: Low to High', value: 'price-asc' },
                { label: 'Price: High to Low', value: 'price-desc' },
                { label: 'Top Rated', value: 'rated' },
              ].map((option) => (
                <label key={option.value} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="sort"
                    value={option.value}
                    checked={sortBy === option.value}
                    onChange={(e) => onSortChange(e.target.value)}
                    className="w-4 h-4 cursor-pointer"
                  />
                  <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Price Range */}
        <div>
          <button
            onClick={() => toggleSection('price')}
            className="w-full flex items-center justify-between px-4 py-3 hover:bg-secondary transition-colors"
          >
            <span className="font-semibold text-foreground text-sm">Price Range</span>
            <ChevronDown
              size={18}
              className={`transition-transform ${expandedSections.price ? 'rotate-180' : ''}`}
            />
          </button>
          {expandedSections.price && (
            <div className="px-4 py-3 space-y-2 bg-secondary/50">
              {priceRanges.map((range) => (
                <label key={range.label} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="price"
                    checked={
                      selectedPriceRange[0] === range.value[0] &&
                      selectedPriceRange[1] === range.value[1]
                    }
                    onChange={() => onPriceChange(range.value as [number, number])}
                    className="w-4 h-4 cursor-pointer"
                  />
                  <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                    {range.label}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Category */}
        <div>
          <button
            onClick={() => toggleSection('category')}
            className="w-full flex items-center justify-between px-4 py-3 hover:bg-secondary transition-colors"
          >
            <span className="font-semibold text-foreground text-sm">Category</span>
            <ChevronDown
              size={18}
              className={`transition-transform ${expandedSections.category ? 'rotate-180' : ''}`}
            />
          </button>
          {expandedSections.category && (
            <div className="px-4 py-3 space-y-2 bg-secondary/50">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="radio"
                  name="category"
                  checked={!selectedCategory}
                  onChange={() => onCategoryChange(undefined)}
                  className="w-4 h-4 cursor-pointer"
                />
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                  All Categories
                </span>
              </label>
              {Object.entries(CATEGORIES).map(([key, label]) => (
                <label key={key} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === key}
                    onChange={() => onCategoryChange(key)}
                    className="w-4 h-4 cursor-pointer"
                  />
                  <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                    {label}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Rating */}
        <div>
          <button
            onClick={() => toggleSection('rating')}
            className="w-full flex items-center justify-between px-4 py-3 hover:bg-secondary transition-colors"
          >
            <span className="font-semibold text-foreground text-sm">Rating</span>
            <ChevronDown
              size={18}
              className={`transition-transform ${expandedSections.rating ? 'rotate-180' : ''}`}
            />
          </button>
          {expandedSections.rating && (
            <div className="px-4 py-3 space-y-2 bg-secondary/50">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="radio"
                  name="rating"
                  checked={selectedRating === undefined}
                  onChange={() => onRatingChange(undefined)}
                  className="w-4 h-4 cursor-pointer"
                />
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                  All Ratings
                </span>
              </label>
              {ratings.map((rating) => (
                <label key={rating} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="rating"
                    checked={selectedRating === rating}
                    onChange={() => onRatingChange(rating)}
                    className="w-4 h-4 cursor-pointer"
                  />
                  <span className="text-sm text-foreground flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={i < rating ? 'text-accent' : 'text-muted'}
                      >
                        ★
                      </span>
                    ))}
                    <span className="text-muted-foreground group-hover:text-primary transition-colors text-xs">
                      & up
                    </span>
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
