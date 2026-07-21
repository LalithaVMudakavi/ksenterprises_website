// 'use client'

// import { useState } from 'react'
// import Image from 'next/image'
// import Link from 'next/link'
// import { ShoppingCart, Heart, ChevronLeft, Star, Minus, Plus } from 'lucide-react'
// import { products, reviews, CATEGORIES } from '@/lib/products'
// import { useCart, useWishlist } from '@/lib/context'
// import { useParams } from 'next/navigation'
// import { toast } from 'sonner'

// export default function ProductPage() {
//   const params = useParams()
//   const id = params?.id as string

//   const product = products.find((p) => p.id === id)

//   const firstVariant =
//   product?.variants?.[0] || {
//     unit: '1L',
//     price: 0,
//   }
  
//   const [quantity, setQuantity] = useState(1)
//   const [selectedVariant, setSelectedVariant] = useState(firstVariant)
//   const { addToCart } = useCart()
//   const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist()

//   if (!product) {
//     return (
//       <div className="text-center py-12">
//         <h1 className="text-2xl font-bold text-foreground mb-4">Product not found</h1>
//         <Link href="/products" className="text-primary hover:text-primary/80">
//           Back to products
//         </Link>
//       </div>
//     )
//   }

//   const inWishlist = isInWishlist(product.id)
//   const productReviews = reviews.filter((r) => r.productId === product.id)

//  const discount = product?.originalPrice
//   ? Math.round(
//       ((product.originalPrice - firstVariant.price) /
//         product.originalPrice) *
//         100
//     )
//   : 0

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

//   const handleWishlist = () => {
//     if (inWishlist) {
//       removeFromWishlist(product.id)
//     } else {
//       addToWishlist(product)
//     }
//   }

//   const relatedProducts = products.filter(
//     (p) => p.category === product.category && p.id !== product.id
//   ).slice(0, 4)

//   return (
//     <div>
//       {/* Breadcrumb */}
//       <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
//         <Link href="/" className="hover:text-primary">
//           Home
//         </Link>
//         <span>/</span>
//         <Link href="/products" className="hover:text-primary">
//           Products
//         </Link>
//         <span>/</span>
//         <span className="text-foreground">{product.name}</span>
//       </div>

//       {/* Product content */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-14">
//         {/* Image */}
//         <div className="relative h-115 sm:h-120 md:h-125 bg-card border border-border rounded-2xl overflow-hidden flex items-center justify-center p-4">
//   <Image
//     src={product.image}
//     alt={product.name}
//     fill
//     className="object-contain hover:scale-105 transition-transform duration-500 p-4"
//   />

//   {discount > 0 && (
//     <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-sm font-semibold px-3 py-1 rounded-full shadow-md">
//       {discount}% OFF
//     </div>
//   )}
// </div>

//         {/* Details */}
//         <div>
//           <div className="mb-4">
//             <p className="text-sm text-primary font-semibold uppercase tracking-wider mb-1">
//               {CATEGORIES[product.category]}
//             </p>
//             <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-1">
//               {product.name}
//             </h1>
            
//           {/* Description */}
//           <p className="text-lg text-foreground mb-4">{product.description}</p>
//           </div>

//           {/* Rating */}
//           <div className="flex items-center gap-4 mb-2 pb-4 border-b border-border">
//             <div className="flex items-center gap-2">
//               <div className="flex items-center gap-1">
//                 {[...Array(5)].map((_, i) => (
//                   <Star
//                     key={i}
//                     size={18}
//                     className={
//                       i < Math.floor(product.rating)
//                         ? 'fill-accent text-accent'
//                         : 'text-muted-foreground'
//                     }
//                   />
//                 ))}
//               </div>
//               <span className="font-semibold text-foreground">{product.rating}</span>
//             </div>
//             <p className="text-sm text-muted-foreground">({product.reviewCount} reviews)</p>
//           </div>

//           {/* Certification */}
//           {product.certification && (
//             <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-6">
//               <p className="text-sm font-semibold text-primary">✓ {product.certification}</p>
//             </div>
//           )}

//           {/* Price */}
//           <div className="mb-4">
//             <div className="flex items-center gap-3 mb-2">
//               <span className="text-3xl font-bold text-foreground">₹{selectedVariant.price}</span>
//               {product.originalPrice && (
//                 <span className="text-base text-muted-foreground line-through">
//                   ₹{product.originalPrice}
//                 </span>
//               )}
//             </div>
//             {/* <p className="text-sm text-primary font-semibold">Free shipping on orders above ₹1,000</p> */}
//           </div>

//           <div className="mb-6">
//   <h3 className="font-semibold text-foreground mb-2">
//     Select Quantity
//   </h3>

//   <select
//     value={selectedVariant.unit}
//     onChange={(e) => {
//       const variant = product.variants.find(
//         (v) => v.unit === e.target.value
//       )

//       if (variant) {
//         setSelectedVariant(variant)
//       }
//     }}
//     className="w-full border border-border rounded-xl px-4 py-3 bg-background"
//   >
//     {product.variants.map((variant) => (
//       <option
//         key={variant.unit}
//         value={variant.unit}
//       >
//         {variant.unit} - ₹{variant.price}
//       </option>
//     ))}
//   </select>
// </div>

//           {/* Benefits */}
//           {product.benefits.length > 0 && (
//             <div className="mb-5">
//               <h3 className="font-semibold text-foreground mb-1">Key Benefits</h3>
//               <ul className="grid grid-cols-3 gap-2">
//                 {product.benefits.map((benefit, i) => (
//                   <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
//                     <span className="text-primary">✓</span>
//                     {benefit}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {/* Stock status */}
//           <div className="mb-6">
//             <p className="text-sm mb-1">
//               <span className="font-semibold text-foreground">Availability:</span>{' '}
//               <span className={product.inStock ? 'text-primary' : 'text-destructive'}>
//                 {product.inStock ? 'In Stock' : 'Out of Stock'}
//               </span>
//             </p>
//             <p className="text-sm text-muted-foreground">Unit: {selectedVariant.unit}</p>
//           </div>

//           {/* Quantity and actions */}
//       {product.inStock && (
//   <div className="flex items-center gap-4 flex-wrap">
    
//     {/* Quantity */}
//     <div className="flex items-center border border-border rounded-xl overflow-hidden shrink-0">
//       <button
//         onClick={() => setQuantity(Math.max(1, quantity - 1))}
//         className="h-11 w-11 flex items-center justify-center hover:bg-muted transition-colors"
//       >
//         <Minus size={16} />
//       </button>

//       <span className="w-12 text-center font-semibold text-foreground">
//         {quantity}
//       </span>

//       <button
//         onClick={() => setQuantity(quantity + 1)}
//         className="h-11 w-11 flex items-center justify-center hover:bg-muted transition-colors"
//       >
//         <Plus size={16} />
//       </button>
//     </div>

//     {/* Add to Cart */}
//     <button
//       onClick={handleAddToCart}
//       className="flex-1 min-w-45 bg-primary text-primary-foreground h-11 rounded-xl font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
//     >
//       <ShoppingCart size={18} />
//       Add to Cart
//     </button>

//     {/* Wishlist */}
//     <button
//       onClick={handleWishlist}
//       className={`h-11 w-11 rounded-xl transition-colors flex items-center justify-center shrink-0 ${
//         inWishlist
//           ? 'bg-accent text-accent-foreground'
//           : 'border border-border hover:bg-muted'
//       }`}
//     >
//       <Heart
//         size={18}
//         fill={inWishlist ? 'currentColor' : 'none'}
//       />
//     </button>
//   </div>
// )}
//         </div>
//       </div>

//       {/* Related products */}
//       {/* {relatedProducts.length > 0 && (
//         <section>
//           <h2 className="text-2xl font-bold text-foreground mb-4">Related Products</h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {relatedProducts.map((relatedProduct) => (
//               <Link key={relatedProduct.id} href={`/products/${relatedProduct.id}`}>
//                 <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
//                   <div className="relative aspect-square bg-muted">
//                     <Image
//                       src={relatedProduct.image}
//                       alt={relatedProduct.name}
//                       width={200}
//                       height={200}
//                       className="w-full h-full object-cover"
//                     />
//                   </div>
//                   <div className="p-4 flex-1 flex flex-col">
//                     <h3 className="font-semibold text-foreground line-clamp-2 mb-2">
//                       {relatedProduct.name}
//                     </h3>
//                     <div className="flex items-center gap-2 mb-3 mt-auto">
//                       <span className="text-lg font-bold text-foreground">₹{relatedProduct.price}</span>
//                       {relatedProduct.originalPrice && (
//                         <span className="text-sm text-muted-foreground line-through">
//                           ₹{relatedProduct.originalPrice}
//                         </span>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         </section>
//       )} */}
//     </div>
//   )
// }



'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Heart, ChevronLeft, Star, Minus, Plus } from 'lucide-react'
import { products, reviews, CATEGORIES } from '@/lib/products'
import { useCart, useWishlist } from '@/lib/context'
import { useParams } from 'next/navigation'
import { toast } from 'sonner'

export default function ProductPage() {
  const params = useParams()
  const id = params?.id as string

  const product = products.find((p) => p.id === id)

  const firstVariant =
  product?.variants?.[0] || {
    unit: '1L',
    price: 0,
  }
  
  const [quantity, setQuantity] = useState(1)
  const [selectedVariant, setSelectedVariant] = useState(firstVariant)
  const { addToCart } = useCart()
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist()

  if (!product) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-foreground mb-4">Product not found</h1>
        <Link href="/products" className="text-primary hover:text-primary/80">
          Back to products
        </Link>
      </div>
    )
  }

  const inWishlist = isInWishlist(product.id)
  const productReviews = reviews.filter((r) => r.productId === product.id)

 const discount = product?.originalPrice
  ? Math.round(
      ((product.originalPrice - firstVariant.price) /
        product.originalPrice) *
        100
    )
  : 0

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

  const handleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4)

  return (
   <div className="pb-12">
      {/* Breadcrumb */}
    <div className="
  flex
  items-center
  gap-2
  mb-6
  text-sm
  text-gray-500
">
        <Link href="/" className="hover:text-[#173d31] transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-[#173d31] transition-colors">
          Products
        </Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      {/* Product content */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 xl:gap-12 items-stretch mb-14">
        {/* Image */}
        <div className="
  relative
  h-105
  sm:h-125
  bg-[#f8faf8]
  border border-[#e7ece8]
  rounded-4xl
  overflow-hidden
  flex
  items-center
  justify-center
  p-6
">
  <Image
    src={product.image}
    alt={product.name}
    fill
    className="object-contain hover:scale-105 transition-transform duration-500 p-4"
  />

  {discount > 0 && (
    <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-sm font-semibold px-3 py-1 rounded-full shadow-md">
      {discount}% OFF
    </div>
  )}
</div>

        {/* Details */}
        <div>
          <div className="mb-4">
            <p className="text-xs text-[#173d31] font-semibold uppercase tracking-wider mb-1">
              {CATEGORIES[product.category]}
            </p>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              {product.name}
            </h1>
            
          {/* Description */}
          <p className="text-base text-foreground mb-4">{product.description}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-4 mb-2 pb-4 border-b border-[#edf1ed]">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={
                      i < Math.floor(product.rating)
                        ? 'fill-accent text-accent'
                        : 'text-muted-foreground'
                    }
                  />
                ))}
              </div>
              <span className="font-semibold text-foreground">{product.rating}</span>
            </div>
            <p className="text-sm text-muted-foreground">({product.reviewCount} reviews)</p>
          </div>

          {/* Certification */}
          {product.certification && (
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-6">
              <p className="text-sm font-semibold text-primary">✓ {product.certification}</p>
            </div>
          )}

          {/* Price */}
          <div className="mb-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl font-bold text-foreground">₹{selectedVariant.price}</span>
              {product.originalPrice && (
                <span className="text-base text-muted-foreground line-through">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
            {/* <p className="text-sm text-primary font-semibold">Free shipping on orders above ₹1,000</p> */}
          </div>

          <div className="mb-6">
  <h3 className="font-semibold text-foreground mb-2">
    Select Quantity
  </h3>

  <select
    value={selectedVariant.unit}
    onChange={(e) => {
      const variant = product.variants.find(
        (v) => v.unit === e.target.value
      )

      if (variant) {
        setSelectedVariant(variant)
      }
    }}
   className="
  w-full
  h-12
  rounded-2xl
  border border-[#dfe7df]
  bg-[#f8faf8]
  px-4
  text-sm
  font-medium
  text-[#173d31]
  outline-none
  focus:border-[#173d31]
  transition-all
"
  >
    {product.variants.map((variant) => (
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
          {product.benefits.length > 0 && (
            <div className="mb-5">
              <h3 className="font-semibold text-foreground mb-1">Key Benefits</h3>
              <ul className="grid grid-cols-3 gap-2">
                {product.benefits.map((benefit, i) => (
                  <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="text-[#173d31]">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Stock status */}
          <div className="mb-6">
            <p className="text-sm mb-1">
              <span className="font-semibold text-foreground">Availability:</span>{' '}
              <span className={product.inStock ? 'text-primary' : 'text-destructive'}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </p>
            <p className="text-sm text-muted-foreground">Unit: {selectedVariant.unit}</p>
          </div>

          {/* Quantity and actions */}
      {product.inStock && (
  <div className="flex
items-center
gap-3
flex-wrap
mt-6
pt-5
border-t
border-[#edf1ed]">
    
    {/* Quantity */}
    <div className="flex items-center border border-border rounded-2xl overflow-hidden shrink-0">
      <button
        onClick={() => setQuantity(Math.max(1, quantity - 1))}
        className="h-11 w-11 flex items-center justify-center hover:bg-[#173d31]/5 transition-colors"
      >
        <Minus size={16} />
      </button>

      <span className="w-12 text-center font-semibold text-foreground">
        {quantity}
      </span>

      <button
        onClick={() => setQuantity(quantity + 1)}
        className="h-11 w-11 flex items-center justify-center hover:bg-[#173d31]/10 transition-colors"
      >
        <Plus size={16} />
      </button>
    </div>

    {/* Add to Cart */}
    <button
      onClick={handleAddToCart}
     className="
  flex-1
  min-w-55
  h-12
  rounded-2xl
  bg-primary text-primary-foreground
  hover:bg-[#214d3c]
  font-semibold
  transition-all
  duration-300
  flex
  items-center
  justify-center
  gap-2
  shadow-md
  hover:shadow-lg
"
    >
      <ShoppingCart size={18} />
      Add to Cart
    </button>

    {/* Wishlist */}
    <button
      onClick={handleWishlist}
      className={`h-11 w-11 rounded-xl transition-colors flex items-center justify-center shrink-0 ${
        inWishlist
          ? 'bg-accent text-accent-foreground'
          : 'border border-border hover:bg-muted'
      }`}
    >
      <Heart
        size={18}
        fill={inWishlist ? 'currentColor' : 'none'}
      />
    </button>
  </div>
)}
        </div>
      </div>

      {/* Related products */}
      {/* {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Link key={relatedProduct.id} href={`/products/${relatedProduct.id}`}>
                <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
                  <div className="relative aspect-square bg-muted">
                    <Image
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      width={200}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-semibold text-foreground line-clamp-2 mb-2">
                      {relatedProduct.name}
                    </h3>
                    <div className="flex items-center gap-2 mb-3 mt-auto">
                      <span className="text-lg font-bold text-foreground">₹{relatedProduct.price}</span>
                      {relatedProduct.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ₹{relatedProduct.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )} */}
    </div>
  )
}
