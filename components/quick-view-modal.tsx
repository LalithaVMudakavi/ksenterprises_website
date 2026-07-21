'use client'

import React from 'react'
import { Product } from '@/lib/types'
import { X, Star, Heart, ShoppingCart } from 'lucide-react'
import { useCart } from '@/lib/context'
import { useWishlist } from '@/lib/context'
import Link from 'next/link'
import { toast } from 'sonner'

interface QuickViewModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

export function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  const { addToCart } = useCart()
  const { addToWishlist, isInWishlist } = useWishlist()
  const [quantity, setQuantity] = React.useState(1)

const [selectedVariant, setSelectedVariant] =
  React.useState<
    Product['variants'][0] | undefined
  >(undefined)

React.useEffect(() => {
  if (product?.variants?.[0]) {
    setSelectedVariant(
      product.variants[0]
    )
  }
}, [product])
  

  if (!isOpen || !product) return null

  const avgRating = product.rating || 0

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-card rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground">Quick View</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Product Image */}
          <div className="bg-white rounded-xl overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-104 object-cover"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col gap-4">
            {/* Name & Rating */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">{product.name}</h3>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.round(avgRating) ? 'fill-accent text-accent' : 'text-muted'}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {avgRating.toFixed(1)} ({product.reviewCount})
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="border-y border-border py-4">
              <div className="flex items-baseline gap-2">
               <span className="text-3xl font-bold text-primary">₹{selectedVariant?.price ??product?.variants?.[0]?.price}</span>
               {product.originalPrice && product.originalPrice > (selectedVariant?.price || 0) && (
                  <>
                    <span className="text-lg text-muted-foreground line-through">
                      ₹{product.originalPrice}
                    </span>
                    <span className="text-sm font-semibold text-accent">
                     {Math.round(
  (
  (
  product.originalPrice -
  (
    selectedVariant?.price ??
    product?.variants?.[0]?.price ??
    0
  )
) /
  product.originalPrice
) * 100
)}% off
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground">{product.description}</p>

            <div className="mb-4">
  <label className="block text-sm font-medium mb-2">
    Select Quantity
  </label>

 <select
  value={selectedVariant?.unit}
  onChange={(e) => {
    const variant =
      product.variants.find(
        (v) => v.unit === e.target.value
      )

    if (variant) {
      setSelectedVariant(variant)
    }
  }}
  className="w-full border border-border rounded-lg px-3 py-2 bg-background"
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
         {product.benefits &&
  product.benefits.length > 0 && (
    <div>

      <p className="text-sm font-semibold text-foreground mb-3">
        Key Benefits
      </p>

      <div className="flex flex-wrap gap-2">

        {product.benefits.map(
          (benefit, idx) => (
            <span
              key={idx}
              className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium"
            >
              {benefit}
            </span>
          )
        )}
      </div>
    </div>
  )}

            {/* Quantity & Actions */}
            <div className="flex items-center gap-3 pt-4">
              <div className="flex items-center border border-border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-secondary transition-colors text-foreground"
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-12 text-center bg-transparent outline-none"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-secondary transition-colors text-foreground"
                >
                  +
                </button>
              </div>

              <button
               onClick={() => {
  addToCart(
  {
    ...product,
    selectedVariant,
  },
  quantity
)

  toast.success(
    `${product.name} added to cart successfully`
  )

  onClose()
}}
                
                className="flex-1 btn-base bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center gap-2 p-2"
              >
                <ShoppingCart size={18} />
                Add to Cart
              </button>

              <button
                onClick={() => addToWishlist(product)}
                className="p-2 rounded-lg border border-border hover:bg-secondary transition-colors"
              >
                <Heart
                  size={18}
                  className={isInWishlist(product.id) ? 'fill-accent text-accent' : 'text-foreground'}
                />
              </button>
            </div>

            {/* View Details Link */}
            <Link
              href={`/products/${product.id}`}
              className="text-center py-2 text-primary font-medium hover:underline text-sm"
              onClick={onClose}
            >
              View Full Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}



// 'use client'

// import React from 'react'
// import { Product } from '@/lib/types'
// import { X, Star, Heart, ShoppingCart } from 'lucide-react'
// import { useCart } from '@/lib/context'
// import { useWishlist } from '@/lib/context'
// import Link from 'next/link'
// import { toast } from 'sonner'

// interface QuickViewModalProps {
//   product: Product | null
//   isOpen: boolean
//   onClose: () => void
// }

// export function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
//  const { addToCart } = useCart()
// const { addToWishlist, isInWishlist } = useWishlist()

// const [quantity, setQuantity] = React.useState(1)

// const firstVariant =
//   product?.variants?.[0] || {
//     unit: '1L',
//     price: 0,
//   }

// const [
//   selectedVariant,
//   setSelectedVariant,
// ] = React.useState(firstVariant)

// if (!isOpen || !product) return null

// const avgRating = product.rating || 0

//   return (
//     <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
//       <div className="bg-card rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
//         <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
//           <h2 className="text-xl font-bold text-foreground">Quick View</h2>
//           <button
//             onClick={onClose}
//             className="p-2 hover:bg-secondary rounded-lg transition-colors"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* Product Image */}
//           <div className="bg-white rounded-xl overflow-hidden">
//             <img
//               src={product.image}
//               alt={product.name}
//               className="w-full h-104 object-cover"
//             />
//           </div>

//           {/* Product Info */}
//           <div className="flex flex-col gap-4">
//             {/* Name & Rating */}
//             <div>
//               <h3 className="text-2xl font-bold text-foreground mb-2">{product.name}</h3>
//               <div className="flex items-center gap-2">
//                 <div className="flex items-center gap-1">
//                   {Array.from({ length: 5 }).map((_, i) => (
//                     <Star
//                       key={i}
//                       size={16}
//                       className={i < Math.round(avgRating) ? 'fill-accent text-accent' : 'text-muted'}
//                     />
//                   ))}
//                 </div>
//                 <span className="text-sm text-muted-foreground">
//                   {avgRating.toFixed(1)} ({product.reviewCount})
//                 </span>
//               </div>
//             </div>

//             {/* Price */}
//             <div className="border-y border-border py-4">
//               <div className="flex items-baseline gap-2">
//                 <span className="text-3xl font-bold text-primary">₹{selectedVariant.price}</span>
//                {product.originalPrice &&
//                  product.originalPrice > firstVariant.price && (
//                   <>
//                     <span className="text-lg text-muted-foreground line-through">
//                       ₹{product.originalPrice}
//                     </span>
//                     <span className="text-sm font-semibold text-accent">
//                      {Math.round(
//   ((product.originalPrice - firstVariant.price) /
//     product.originalPrice) *
//     100
// )}% off
//                     </span>
//                   </>
//                 )}
//               </div>
//             </div>

//             {/* Description */}
//             <p className="text-sm text-muted-foreground">{product.description}</p>

//             <div className="mb-4">
//   <label className="block text-sm font-medium mb-2">
//     Select Quantity
//   </label>

//  <select
//   value={selectedVariant.unit}
//   onChange={(e) => {

//     const variant =
//       product.variants.find(
//         (v) =>
//           v.unit ===
//           e.target.value
//       )

//     if (variant) {
//       setSelectedVariant(
//         variant
//       )
//     }
//   }}
//   className="w-full border border-border rounded-lg px-3 py-2 bg-background"
// >
//     {product.variants?.map((variant) => (
//       <option
//         key={variant.unit}
//         value={variant.unit}
//       >
//         {variant.unit} - ₹{variant.price}
//       </option>
//     ))}
//   </select>
// </div>

//             {/* Benefits */}
//          {product.benefits &&
//   product.benefits.length > 0 && (
//     <div>

//       <p className="text-sm font-semibold text-foreground mb-3">
//         Key Benefits
//       </p>

//       <div className="flex flex-wrap gap-2">

//         {product.benefits.map(
//           (benefit, idx) => (
//             <span
//               key={idx}
//               className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium"
//             >
//               {benefit}
//             </span>
//           )
//         )}
//       </div>
//     </div>
//   )}

//             {/* Quantity & Actions */}
//             <div className="flex items-center gap-3 pt-4">
//               <div className="flex items-center border border-border rounded-lg">
//                 <button
//                   onClick={() => setQuantity(Math.max(1, quantity - 1))}
//                   className="px-3 py-2 hover:bg-secondary transition-colors text-foreground"
//                 >
//                   -
//                 </button>
//                 <input
//                   type="number"
//                   value={quantity}
//                   onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
//                   className="w-12 text-center bg-transparent outline-none"
//                 />
//                 <button
//                   onClick={() => setQuantity(quantity + 1)}
//                   className="px-3 py-2 hover:bg-secondary transition-colors text-foreground"
//                 >
//                   +
//                 </button>
//               </div>

//               <button
//                onClick={() => {
//   addToCart(
//   {
//     ...product,
//     selectedVariant,
//   },
//   quantity
// )
//   toast.success(
//     `${product.name} added to cart successfully`
//   )

//   onClose()
// }}
                
//                 className="flex-1 btn-base bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center gap-2 p-2"
//               >
//                 <ShoppingCart size={18} />
//                 Add to Cart
//               </button>

//               <button
//                 onClick={() => addToWishlist(product)}
//                 className="p-2 rounded-lg border border-border hover:bg-secondary transition-colors"
//               >
//                 <Heart
//                   size={18}
//                   className={isInWishlist(product.id) ? 'fill-accent text-accent' : 'text-foreground'}
//                 />
//               </button>
//             </div>

//             {/* View Details Link */}
//             <Link
//               href={`/products/${product.id}`}
//               className="text-center py-2 text-primary font-medium hover:underline text-sm"
//               onClick={onClose}
//             >
//              View Full Product Details
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }
