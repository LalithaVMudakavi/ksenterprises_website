
'use client'

import React from 'react'
import { createPortal } from 'react-dom'
import { Product } from '@/lib/types'
import { X, Star, Heart, ShoppingCart } from 'lucide-react'
import { useCart, useWishlist } from '@/lib/context'
import Link from 'next/link'
import { toast } from 'sonner'

interface QuickViewModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

export function QuickViewModal({
  product,
  isOpen,
  onClose,
}: QuickViewModalProps) {
  const { addToCart } = useCart()
  const { addToWishlist, isInWishlist } = useWishlist()

  const [mounted, setMounted] = React.useState(false)
  const [quantity, setQuantity] = React.useState(1)

  const [selectedVariant, setSelectedVariant] = React.useState<
    Product['variants'][number] | undefined
  >(undefined)

  // Ensure the portal is rendered only on the client
  React.useEffect(() => {
    setMounted(true)
  }, [])

  // Reset quantity and variant whenever a different product opens
  React.useEffect(() => {
    if (isOpen && product) {
      setQuantity(1)
      setSelectedVariant(product.variants?.[0])
    }
  }, [product, isOpen])

  // Lock background scrolling and support Escape key
  React.useEffect(() => {
    if (!isOpen || !product) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, product, onClose])

  if (!mounted || !isOpen || !product) return null

  const avgRating = product.rating || 0
  const activeVariant = selectedVariant || product.variants?.[0]
  const currentPrice = activeVariant?.price || 0

  const discount =
    product.originalPrice && product.originalPrice > currentPrice
      ? Math.round(
          ((product.originalPrice - currentPrice) /
            product.originalPrice) *
            100
        )
      : 0

  const handleAddToCart = () => {
    if (!activeVariant) {
      toast.error('Please select a product quantity')
      return
    }

    if (!product.inStock) {
      toast.error('This product is currently out of stock')
      return
    }

    addToCart(
      {
        ...product,
        selectedVariant: activeVariant,
      },
      quantity
    )

    toast.success(`${product.name} added to cart successfully`)
    onClose()
  }

  const handleWishlist = () => {
    addToWishlist(product)
    toast.success(`${product.name} added to wishlist`)
  }

  return createPortal(
    <div
      className="
        fixed inset-0 z-[99999]
        flex items-center justify-center
        overflow-y-auto
        bg-black/60
        p-3 sm:p-5
      "
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        onClick={(e) => e.stopPropagation()}
        className="
          relative
          my-auto
          w-full max-w-4xl
          max-h-[90dvh]
          overflow-y-auto
          overscroll-contain
          rounded-2xl
          bg-white
          shadow-2xl
        "
      >
        {/* Header */}
        <div className="
          sticky top-0 z-20
          flex items-center justify-between
          border-b border-gray-200
          bg-white
          px-5 py-4 sm:px-6
        ">
          <h2
            id="quick-view-title"
            className="text-xl font-bold text-[#173d31]"
          >
            Quick View
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="
              rounded-full p-2
              text-gray-600
              transition-colors
              hover:bg-gray-100
            "
          >
            <X size={22} />
          </button>
        </div>

        {/* Content */}
        <div className="
          grid grid-cols-1
          gap-6
          p-5 sm:p-7
          md:grid-cols-2
        ">
          {/* Product Image */}
          <div className="
            flex min-h-[280px]
            items-center justify-center
            overflow-hidden
            rounded-xl
            bg-[#f8faf8]
            p-5
            sm:min-h-[380px]
          ">
            <img
              src={product.image}
              alt={product.name}
              className="
                max-h-[350px]
                w-full
                object-contain
              "
            />
          </div>

          {/* Product Details */}
          <div className="flex flex-col gap-4">

            {/* Name and Rating */}
            <div>
              <h3 className="
                mb-2
                text-2xl font-bold
                text-[#173d31]
              ">
                {product.name}
              </h3>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={
                        i < Math.round(avgRating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }
                    />
                  ))}
                </div>

                <span className="text-sm text-gray-500">
                  {avgRating.toFixed(1)} ({product.reviewCount} reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="border-y border-gray-200 py-4">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="
                  text-3xl font-bold
                  text-[#173d31]
                ">
                  ₹{currentPrice}
                </span>

                {discount > 0 && (
                  <>
                    <span className="
                      text-lg text-gray-400
                      line-through
                    ">
                      ₹{product.originalPrice}
                    </span>

                    <span className="
                      text-sm font-semibold
                      text-red-600
                    ">
                      {discount}% off
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-sm leading-6 text-gray-600">
              {product.description}
            </p>

            {/* Variant */}
            <div>
              <label className="
                mb-2 block
                text-sm font-semibold
                text-gray-800
              ">
                Select Quantity
              </label>

              <select
                value={activeVariant?.unit || ''}
                onChange={(e) => {
                  const variant = product.variants?.find(
                    (v) => v.unit === e.target.value
                  )

                  if (variant) {
                    setSelectedVariant(variant)
                  }
                }}
                className="
                  w-full rounded-xl
                  border border-gray-200
                  bg-[#f8faf8]
                  px-4 py-3
                  text-sm
                  outline-none
                  focus:border-[#173d31]
                "
              >
                {product.variants?.map((variant) => (
                  <option
                    key={variant.unit}
                    value={variant.unit}
                  >
                    {variant.unit} - ₹{variant.price}
                  </option>
                ))}
              </select>
            </div>

            {/* Benefits */}
            {product.benefits?.length > 0 && (
              <div>
                <p className="
                  mb-3 text-sm font-semibold
                  text-gray-800
                ">
                  Key Benefits
                </p>

                <div className="flex flex-wrap gap-2">
                  {product.benefits.map((benefit, index) => (
                    <span
                      key={index}
                      className="
                        rounded-full
                        bg-[#173d31]/10
                        px-3 py-1.5
                        text-xs font-medium
                        text-[#173d31]
                      "
                    >
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity and Actions */}
            <div className="
              flex flex-wrap
              items-center gap-3
              border-t border-gray-200
              pt-4
            ">
              {/* Quantity */}
              <div className="
                flex items-center
                overflow-hidden
                rounded-xl
                border border-gray-200
              ">
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((prev) => Math.max(1, prev - 1))
                  }
                  className="px-3 py-2 hover:bg-gray-100"
                >
                  -
                </button>

                <span className="
                  min-w-10 text-center
                  text-sm font-semibold
                ">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="px-3 py-2 hover:bg-gray-100"
                >
                  +
                </button>
              </div>

              {/* Add to Cart */}
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="
                  flex-1
                  min-w-[140px]
                  rounded-xl
                  bg-[#173d31]
                  px-4 py-3
                  font-semibold
                  text-white
                  transition-colors
                  hover:bg-[#214d3c]
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                "
              >
                <span className="flex items-center justify-center gap-2">
                  <ShoppingCart size={18} />
                  Add to Cart
                </span>
              </button>

              {/* Wishlist */}
              <button
                type="button"
                onClick={handleWishlist}
                aria-label="Add to wishlist"
                className="
                  rounded-xl
                  border border-gray-200
                  p-3
                  transition-colors
                  hover:bg-gray-100
                "
              >
                <Heart
                  size={19}
                  className={
                    isInWishlist(product.id)
                      ? 'fill-red-500 text-red-500'
                      : 'text-[#173d31]'
                  }
                />
              </button>
            </div>

            {/* View Details */}
            <Link
              href={`/products/${product.id}`}
              onClick={onClose}
              className="
                py-2 text-center
                text-sm font-semibold
                text-[#173d31]
                hover:underline
              "
            >
              View Full Details
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
