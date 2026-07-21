

// 'use client'

// import React from 'react'
// import Link from 'next/link'
// import { Heart, ShoppingCart, Star, Eye } from 'lucide-react'
// import { Product } from '@/lib/types'
// import { useCart, useWishlist } from '@/lib/context'
// import { reviews } from '@/lib/products'
// import { useRouter } from 'next/navigation'

// interface ProductCardProps {
//   product: Product
//   onQuickView?: (product: Product) => void
// }

// export function ProductCard({ product, onQuickView }: ProductCardProps) {
//   const router = useRouter()

//   const { addToCart } = useCart()
//   const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist()
//   const inWishlist = isInWishlist(product.id)

// const handleAddToCart = (e: React.MouseEvent) => {
//   e.preventDefault()
//   e.stopPropagation()

//   router.push(`/products/${product.id}`)
// }

//  const handleWishlist = (e: React.MouseEvent) => {
//   e.preventDefault()
//   e.stopPropagation()

//   if (inWishlist) {
//     removeFromWishlist(product.id)
//   } else {
//     addToWishlist(product)

//     router.push('/wishlist')
//   }
// }

//   const handleQuickView = (e: React.MouseEvent) => {
//     e.preventDefault()
//     e.stopPropagation()
//     onQuickView?.(product)
//   }
  
//   const productReviews = reviews.filter(r => r.productId === product.id)

//   // const discount = product.originalPrice
//   //   ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
//   //   : 0

//   const firstVariant = product.variants[0]

// const discount = product.originalPrice
//   ? Math.round(
//       ((product.originalPrice - firstVariant.price) /
//         product.originalPrice) *
//         100
//     )
//   : 0

//   const avgRating = productReviews.length
//   ? productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
//   : product.rating || 0

//   return (
//     <div className="card-base group overflow-hidden flex flex-col h-full">
//       {/* Image Container */}
//       <div className="relative w-full h-60 bg-secondary overflow-hidden flex items-center justify-center">
//         <img
//           src={product.image}
//           alt={product.name}
//           className="w-full h-full object-contain bg-white p-2"
//         />

//         {/* Badges */}
//         <div className="absolute top-2 right-2 flex flex-col gap-1 z-10">
//           {discount > 0 && (
//             <div className="bg-accent text-accent-foreground px-2 py-0.5 rounded-full text-[10px] font-semibold">
//               -{discount}%
//             </div>
//           )}
//           {!product.inStock && (
//             <div className="bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-xs font-bold">
//               Out of Stock
//             </div>
//           )}
//         </div>

//         {/* Action Buttons - Appear on Hover */}
//         <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center gap-3">
//           <button
//             onClick={handleWishlist}
//             className="p-2 rounded-full bg-white/90 text-foreground hover:bg-white transition-smooth"
//             aria-label="Add to wishlist"
//           >
//             <Heart
//               size={16}
//               className={inWishlist ? 'fill-accent text-accent' : ''}
//             />
//           </button>
//           <button
//             onClick={handleQuickView}
//             className="p-2 rounded-full bg-white/90 text-foreground hover:bg-white transition-smooth flex items-center gap-2"
//           >
//             <Eye size={16} />
//           </button>
//           <button
//             onClick={handleAddToCart}
//             disabled={!product.inStock}
//             className="p-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-smooth"
//           >
//             <ShoppingCart size={16} />
//           </button>
//         </div>

//         {/* Stock Overlay */}
//         {!product.inStock && (
//           <div className="absolute inset-0 bg-black/40" />
//         )}
//       </div>

//       {/* Content Section */}
//       <div className="flex-1 p-3 flex flex-col gap-2">
//         {/* Category */}
//         <p className="text-xs font-semibold text-primary uppercase tracking-wider">
//           {product.category}
//         </p>

//         {/* Title */}
//         <h3 className="font-semibold text-foreground text-sm line-clamp-2 group-hover:text-primary transition-colors">
//           {product.name}
//         </h3>

//         {/* Rating */}
//         <div className="flex items-center gap-2 text-sm">
//           <div className="flex items-center gap-0.5">
//             {Array.from({ length: 5 }).map((_, i) => (
//               <Star
//                 key={i}
//                 size={14}
//                 className={i < Math.floor(avgRating) ? 'fill-accent text-accent' : 'text-muted'}
//               />
//             ))}
//           </div>
//           <span className="text-xs text-muted-foreground">
//            <span>
//   ({product.reviewCount})
// </span>
//           </span>
//         </div>

//         {/* Description */}
//         <p className="text-xs text-muted-foreground line-clamp-1 flex-1">
//           {product.description}
//         </p>

//         {/* Price Section */}
//         <div className="border-t border-border pt-3 space-y-2">
//          <div className="flex items-center justify-between">
//   <div className="flex items-baseline gap-2">
//     <span className="text-base font-bold text-foreground">
//       ₹{product.variants[0].price}
//     </span>

//     {product.originalPrice && (
//       <span className="text-sm text-muted-foreground line-through">
//         ₹{product.originalPrice}
//       </span>
//     )}
//   </div>

//   <span className="text-xs bg-secondary px-2 py-1 rounded-md">
//     {product.variants[0].unit}
//   </span>
// </div>

//           {/* Quick Add Button */}
//           <button
//             onClick={handleAddToCart}
//             disabled={!product.inStock}
//            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-xs py-2 rounded-lg transition-colors"
//           >
//             <ShoppingCart size={16} />
//             Add to Cart
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }











// 'use client'

// import React, { useState } from 'react'
// import Link from 'next/link'
// import { Heart, ShoppingCart, Star, Eye } from 'lucide-react'
// import { Product } from '@/lib/types'
// import { useCart, useWishlist } from '@/lib/context'
// import { reviews } from '@/lib/products'
// import { useRouter } from 'next/navigation'
// import { toast } from 'sonner'

// interface ProductCardProps {
//   product: Product
//   onQuickView?: (product: Product) => void
// }

// export function ProductCard({ product, onQuickView }: ProductCardProps) {
//   const router = useRouter()

//   const { addToCart } = useCart()
//   const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist()
  
//   const inWishlist = isInWishlist(product.id)

//   const [selectedVariant, setSelectedVariant] = useState(product.variants[0])

// const [quantity, setQuantity] = useState(1)

// const handleAddToCart = () => {

//   addToCart(
//     {
//       ...product,
//       selectedVariant,
//     },
//     quantity
//   )

//   toast.success(
//     `${product.name} added to cart successfully`
//   )

//   setQuantity(1)
// }
//  const handleWishlist = (e: React.MouseEvent) => {
//   e.preventDefault()
//   e.stopPropagation()

//   if (inWishlist) {
//     removeFromWishlist(product.id)
//   } else {
//     addToWishlist(product)

//     router.push('/wishlist')
//   }
// }

// const handleQuickView = (e?: React.MouseEvent) => {

//   e?.preventDefault()
//   e?.stopPropagation()

//   onQuickView?.(product)
// }

//   const increaseQuantity = (e: React.MouseEvent) => {
//   e.preventDefault()
//   e.stopPropagation()

//   setQuantity(prev => prev + 1)
// }

// const decreaseQuantity = (e: React.MouseEvent) => {
//   e.preventDefault()
//   e.stopPropagation()

//   if (quantity > 1) {
//     setQuantity(prev => prev - 1)
//   }
// }
  
//   const productReviews = reviews.filter(r => r.productId === product.id)

//   // const discount = product.originalPrice
//   //   ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
//   //   : 0

//   const firstVariant = product.variants[0]

// const discount = product.originalPrice
//   ? Math.round(
//       ((product.originalPrice - firstVariant.price) /
//         product.originalPrice) *
//         100
//     )
//   : 0

//   const avgRating = productReviews.length
//   ? productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
//   : product.rating || 0

// return (
//   <div
//    onClick={handleQuickView}
//     className="
//       group
//       bg-white
//       border border-[#e8ece8]
//       rounded-[1.8rem]
//       overflow-hidden
//       transition-all
//       duration-300
//       hover:shadow-xl
//       hover:-translate-y-1
//       h-full
//       flex
//       flex-col
//       cursor-pointer
//     "
//   >

//     {/* IMAGE SECTION */}
//     <div className="
//       relative
//       bg-[#f8faf8]
//       h-52
//       flex
//       items-center
//       justify-center
//       overflow-hidden
//     ">

//       {/* Product Image */}
//       <img
//         src={product.image}
//         alt={product.name}
//         className="
//           w-full
//           h-full
//           object-contain
//           p-4
//           transition-all
//           duration-500
//           group-hover:scale-105
//         "
//       />

//       {/* Discount Badge */}
//       {discount > 0 && (
//         <div className="
//           absolute
//           top-3
//           left-3
//           bg-[#173d31]
//           text-white
//           text-[11px]
//           font-bold
//           px-3
//           py-1
//           rounded-full
//           shadow-md
//         ">
//           {discount}% OFF
//         </div>
//       )}

//       {/* Wishlist */}
//       <button
//         onClick={handleWishlist}
//         className="
//           absolute
//           top-3
//           right-3
//           w-9
//           h-9
//           rounded-full
//           bg-white
//           flex
//           items-center
//           justify-center
//           shadow-md
//           hover:scale-105
//           transition-all
//           duration-300
//           cursor-pointer
//         "
//       >

//         <Heart
//           size={16}
//           className={
//             inWishlist
//               ? 'fill-red-500 text-red-500'
//               : 'text-[#173d31]'
//           }
//         />

//       </button>

//     </div>

//     {/* CONTENT */}
//     <div className="
//       p-4
//       flex
//       flex-col
//       gap-2
//       flex-1
//     ">

//       {/* Category */}
//       <p className="
//         text-[11px]
//         font-bold
//         uppercase
//         tracking-wider
//         text-[#173d31]
//       ">
//         {product.category}
//       </p>

//       {/* Product Name */}
//       <h3 className="
//         text-[17px]
//         font-bold
//         text-[#173d31]
//         -mt-2
//       ">
//         {product.name}
//       </h3>

//       {/* Rating + Reviews */}
//       <div className="
//         flex
//         items-center
//         justify-between
//       ">

//         <div className="
//           flex
//           items-center
//           gap-2
//         ">

//           <div className="flex items-center gap-0.5">

//             {Array.from({ length: 5 }).map((_, i) => (

//               <Star
//                 key={i}
//                 size={14}
//                 className={
//                   i < Math.floor(avgRating)
//                     ? 'fill-yellow-400 text-yellow-400'
//                     : 'text-gray-300'
//                 }
//               />

//             ))}

//           </div>

//           <span className="
//             text-xs
//             text-gray-500
//           ">
//             ({product.reviewCount})
//           </span>

//         </div>

//         {!product.inStock && (
//           <span className="
//             text-[11px]
//             font-semibold
//             text-red-500
//           ">
//             Out of Stock
//           </span>
//         )}

//       </div>

//       {/* Price */}
//       {/* <div className="
//         flex
//         items-center
//         gap-2
//       ">

//         <span className="
//           text-2xl
//           font-black
//           text-[#173d31]
//           leading-none
//         ">
//           ₹{selectedVariant.price}
//         </span>

//         {product.originalPrice && (
//           <span className="
//             text-sm
//             text-gray-400
//             line-through
//           ">
//             ₹{product.originalPrice}
//           </span>
//         )}

//       </div> */}

// {/* Bottom Section */}
// <div className="
//   mt-3
//   pt-3
//   border-t
//   border-[#edf1ed]
//   flex
//   flex-col
//   gap-3
// ">

//   {/* Price + Variant */}
//   <div className="
//     flex
//     items-center
//     justify-between
//     gap-3
//   ">

//     {/* Price */}
//     <div className="
//       flex
//       flex-col
//     ">

//       <div className="
//         flex
//         items-center
//         gap-2
//       ">

//         <span className="
//           text-[24px]
//           font-black
//           text-[#173d31]
//           leading-none
//         ">
//           ₹{selectedVariant.price}
//         </span>

//         {product.originalPrice && (
//           <span className="
//             text-sm
//             text-gray-400
//             line-through
//           ">
//             ₹{product.originalPrice}
//           </span>
//         )}

//       </div>

//     </div>

//     {/* Variant */}
//     <select
//        onClick={(e) => e.stopPropagation()}
//       value={selectedVariant.unit}
//       onChange={(e) => {

//         const variant = product.variants.find(
//           v => v.unit === e.target.value
//         )

//         if (variant) {
//           setSelectedVariant(variant)
//         }
//       }}
//       className="
//         h-10
//         rounded-xl
//         border border-[#e2e8e2]
//         bg-[#f8faf8]
//         px-3
//         text-sm
//         font-semibold
//         text-[#173d31]
//         outline-none
//         cursor-pointer
//         hover:border-[#173d31]/30
//         transition-all
//       "
//     >

//       {product.variants.map((variant, index) => (

//         <option
//           key={index}
//           value={variant.unit}
//         >
//           {variant.unit}
//         </option>

//       ))}

//     </select>

//   </div>

//   {/* Controls */}
//   <div className="
//     flex
//     items-center
//     gap-3
//   ">

//     {/* Quantity */}
//     <div className="
//       h-11
//       flex
//       items-center
//       rounded-xl
//       border border-[#e2e8e2]
//       bg-[#f8faf8]
//       overflow-hidden
//       shrink-0
//     ">

//       {/* Minus */}
//       <button
//         onClick={decreaseQuantity}
//         className="
//           w-10
//           h-full
//           flex
//           items-center
//           justify-center
//           text-[#173d31]
//           hover:bg-[#173d31]/5
//           transition-all
//           text-lg
//           font-semibold
//           cursor-pointer
//         "
//       >
//         −
//       </button>

//       {/* Quantity */}
//       <div className="
//         w-9
//         flex
//         items-center
//         justify-center
//         text-sm
//         font-bold
//         text-[#173d31]
//       ">
//         {quantity}
//       </div>

//       {/* Plus */}
//       <button
//         onClick={increaseQuantity}
//         className="
//           w-10
//           h-full
//           flex
//           items-center
//           justify-center
//           text-[#173d31]
//           hover:bg-[#173d31]/5
//           transition-all
//           text-lg
//           font-semibold
//           cursor-pointer
//         "
//       >
//         +
//       </button>

//     </div>

//     {/* Add To Cart */}
//     <button
//      onClick={(e) => {
//   e.stopPropagation()
//   handleAddToCart
// }}
//       disabled={!product.inStock}
//       className="
//         flex-1
//         h-11
//         rounded-xl
//        bg-primary text-primary-foreground
//         font-semibold
//         text-sm
//         flex
//         items-center
//         justify-center
//         gap-2
//         transition-all
//         duration-300
//         shadow-sm
//         hover:shadow-md
//         disabled:opacity-50
//         cursor-pointer
//       "
//     >

//       <ShoppingCart size={16} />

//       Add to Cart

//     </button>

//   </div>

// </div>
   

//     </div>

//   </div>
// )
// }





'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react'
import { Product } from '@/lib/types'
import { useCart, useWishlist } from '@/lib/context'
import { reviews } from '@/lib/products'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

interface ProductCardProps {
  product: Product
  onQuickView?: (product: Product) => void
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const router = useRouter()

  const { addToCart } = useCart()
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist()
  
  const inWishlist = isInWishlist(product.id)

  const [selectedVariant, setSelectedVariant] = useState(product.variants[0])

const [quantity, setQuantity] = useState(1)

const handleAddToCart = () => {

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

  setQuantity(1)
}
 const handleWishlist = (e: React.MouseEvent) => {
  e.preventDefault()
  e.stopPropagation()

  if (inWishlist) {
    removeFromWishlist(product.id)
  } else {
    addToWishlist(product)

    router.push('/wishlist')
  }
}

const handleQuickView = (e?: React.MouseEvent) => {

  e?.preventDefault()
  e?.stopPropagation()

  onQuickView?.(product)
}

  const increaseQuantity = (e: React.MouseEvent) => {
  e.preventDefault()
  e.stopPropagation()

  setQuantity(prev => prev + 1)
}

const decreaseQuantity = (e: React.MouseEvent) => {
  e.preventDefault()
  e.stopPropagation()

  if (quantity > 1) {
    setQuantity(prev => prev - 1)
  }
}
  
  const productReviews = reviews.filter(r => r.productId === product.id)

  // const discount = product.originalPrice
  //   ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
  //   : 0

  const firstVariant = product.variants[0]

const discount = product.originalPrice
  ? Math.round(
      ((product.originalPrice - firstVariant.price) /
        product.originalPrice) *
        100
    )
  : 0

  const avgRating = productReviews.length
  ? productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
  : product.rating || 0

return (
  <div
    className="
      group
      bg-white
      border border-[#e8ece8]
      rounded-[1.8rem]
      overflow-hidden
      transition-all
      duration-300
      hover:shadow-xl
      hover:-translate-y-1
      h-full
      flex
      flex-col
      cursor-pointer
    "
  >

    {/* IMAGE SECTION */}
    <div onClick={handleQuickView} 
    className="
  relative
  bg-[#f8faf8]
  h-62
  flex
  items-center
  justify-center
  overflow-hidden
  p-5
">

      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
       className="
  w-full
  h-full
  object-contain
  scale-[1.15]
  transition-all
  duration-500
  group-hover:scale-[1.22]
"
      />

      {/* Discount Badge */}
      {discount > 0 && (
        <div className="
          absolute
          top-3
          left-3
          bg-[#173d31]
          text-white
          text-[11px]
          font-bold
          px-3
          py-1
          rounded-full
          shadow-md
        ">
          {discount}% OFF
        </div>
      )}

      {/* Wishlist */}
      <button
        onClick={handleWishlist}
        className="
          absolute
          top-3
          right-3
          w-8
          h-8
          rounded-full
          bg-white
          flex
          items-center
          justify-center
          shadow-md
          hover:scale-105
          transition-all
          duration-300
          cursor-pointer
        "
      >

        <Heart
          size={14}
          className={
            inWishlist
              ? 'fill-red-500 text-red-500'
              : 'text-[#173d31]'
          }
        />

      </button>

    </div>

    {/* CONTENT */}
    <div className="
      p-4
      flex
      flex-col
      gap-2
      flex-1
    ">

      {/* Category */}
      <p className="
        text-[10px]
        font-bold
        uppercase
        tracking-wider
        text-[#173d31]
      ">
        {product.category}
      </p>

      {/* Product Name */}
      <h3 onClick={handleQuickView} className="
        text-[15px]
        font-bold
        text-[#173d31]
        -mt-2
      ">
        {product.name}
      </h3>

      {/* Rating + Reviews */}
      <div className="
        flex
        items-center
        justify-between
      ">

        <div className="
          flex
          items-center
          gap-2
        ">

          <div className="flex items-center gap-0.5">

            {Array.from({ length: 5 }).map((_, i) => (

              <Star
                key={i}
                size={14}
                className={
                  i < Math.floor(avgRating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                }
              />

            ))}

          </div>

          <span className="
            text-xs
            text-gray-500
          ">
            ({product.reviewCount})
          </span>

        </div>

        {!product.inStock && (
          <span className="
            text-[11px]
            font-semibold
            text-red-500
          ">
            Out of Stock
          </span>
        )}

      </div>

      {/* Price */}
      {/* <div className="
        flex
        items-center
        gap-2
      ">

        <span className="
          text-2xl
          font-black
          text-[#173d31]
          leading-none
        ">
          ₹{selectedVariant.price}
        </span>

        {product.originalPrice && (
          <span className="
            text-sm
            text-gray-400
            line-through
          ">
            ₹{product.originalPrice}
          </span>
        )}

      </div> */}

{/* Bottom Section */}
<div className="
  mt-1
  pt-1
  border-t
  border-[#edf1ed]
  flex
  flex-col
  gap-3
">

  {/* Price + Variant */}
  <div className="
    flex
    items-center
    justify-between
    gap-3
  ">

    {/* Price */}
    <div className="
      flex
      flex-col
    ">

      <div className="
        flex
        items-center
        gap-2
      ">

        <span className="
          text-[20px]
          font-semibold
          text-[#173d31]
          leading-none
        ">
          ₹{selectedVariant.price}
        </span>

        {product.originalPrice && (
          <span className="
            text-sm
            text-gray-400
            line-through
          ">
            ₹{product.originalPrice}
          </span>
        )}

      </div>

    </div>

    {/* Variant */}
    <select
       onClick={(e) => e.stopPropagation()}
      value={selectedVariant.unit}
      onChange={(e) => {

        const variant = product.variants.find(
          v => v.unit === e.target.value
        )

        if (variant) {
          setSelectedVariant(variant)
        }
      }}
      className="
        h-8
        rounded-xl
        border border-[#e2e8e2]
        bg-[#f8faf8]
        px-3
        text-sm
        font-semibold
        text-[#173d31]
        outline-none
        cursor-pointer
        hover:border-[#173d31]/30
        transition-all
      "
    >

      {product.variants.map((variant, index) => (

        <option
          key={index}
          value={variant.unit}
        >
          {variant.unit}
        </option>

      ))}

    </select>

  </div>

  {/* Controls */}
  <div className="
    flex
    items-center
    gap-3
  ">

    {/* Quantity */}
    <div className="
      h-9
      flex
      items-center
      rounded-xl
      border border-[#e2e8e2]
      bg-[#f8faf8]
      overflow-hidden
      shrink-0
    ">

      {/* Minus */}
      <button
        onClick={decreaseQuantity}
        className="
          w-10
          h-full
          flex
          items-center
          justify-center
          text-[#173d31]
          hover:bg-[#173d31]/5
          transition-all
          text-lg
          font-semibold
          cursor-pointer
        "
      >
        −
      </button>

      {/* Quantity */}
      <div className="
        w-9
        flex
        items-center
        justify-center
        text-sm
        font-bold
        text-[#173d31]
      ">
        {quantity}
      </div>

      {/* Plus */}
      <button
        onClick={increaseQuantity}
        className="
          w-10
          h-full
          flex
          items-center
          justify-center
          text-[#173d31]
          hover:bg-[#173d31]/5
          transition-all
          text-lg
          font-semibold
          cursor-pointer
        "
      >
        +
      </button>

    </div>

    {/* Add To Cart */}
    <button
//      onClick={(e) => {
//   e.stopPropagation()
//   handleAddToCart
// }}
       onClick={(e) => {
    e.preventDefault()
    e.stopPropagation()
    handleAddToCart()
  }}
      disabled={!product.inStock}
      className="
        flex-1
        h-9
        rounded-xl
       bg-primary text-primary-foreground
        font-semibold
        text-sm
        flex
        items-center
        justify-center
        gap-2
        transition-all
        duration-300
        shadow-sm
        hover:shadow-md
        disabled:opacity-50
        cursor-pointer
      "
    >

      Add to
      <ShoppingCart size={16} />

    </button>

  </div>

</div>
   

    </div>

  </div>
)
}
