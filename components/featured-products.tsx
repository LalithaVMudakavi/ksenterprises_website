

// 'use client'

// import React, { useState } from 'react'
// import Link from 'next/link'
// import { products } from '@/lib/products'
// import { ProductCard } from './product-card'
// import { QuickViewModal } from './quick-view-modal'

// export function FeaturedProducts() {
//   const featuredProducts = products.slice(0, 3)

//   const [selectedProduct, setSelectedProduct] = useState<any>(null)
//   const [isOpen, setIsOpen] = useState(false)

//   const openQuickView = (product: any) => {
//     setSelectedProduct(product)
//     setIsOpen(true)
//   }

//   const closeQuickView = () => {
//     setIsOpen(false)
//     setSelectedProduct(null)
//   }

//   return (
//     <section className="mb-16">

//       {/* HEADER */}
//       <div className="flex items-end justify-between gap-4 mb-8">

//         {/* Left Content */}
//         <div>

//           <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">

//             Featured Products

//           </h2>

//           <p className="text-muted-foreground">

//             Our best-selling organic health essentials

//           </p>

//         </div>

//         {/* Right Link */}
//         <Link
//           href="/products"
//           className="hidden sm:flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors whitespace-nowrap"
//         >

//           View All

//           <span className="text-lg">
//             →
//           </span>

//         </Link>

//       </div>

//       {/* PRODUCTS */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

//         {featuredProducts.map((product) => (

//           <ProductCard
//             key={product.id}
//             product={product}
//             onQuickView={openQuickView}
//           />

//         ))}

//       </div>

//       {/* Mobile View All */}
//       <div className="flex justify-center mt-8 sm:hidden">

//         <Link
//           href="/products"
//           className="flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors"
//         >

//           View All

//           <span>
//             →
//           </span>

//         </Link>

//       </div>

//       {/* QUICK VIEW MODAL */}
//       <QuickViewModal
//         product={selectedProduct}
//         isOpen={isOpen}
//         onClose={closeQuickView}
//       />

//     </section>
//   )
// }

'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { products } from '@/lib/products'
import { ProductCard } from './product-card'
import { QuickViewModal } from './quick-view-modal'

export function FeaturedProducts() {

  const featuredProducts = products.slice(0, 3)

  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [isOpen, setIsOpen] = useState(false)

  const openQuickView = (product: any) => {
    setSelectedProduct(product)
    setIsOpen(true)
  }

  const closeQuickView = () => {
    setIsOpen(false)
    setSelectedProduct(null)
  }

  return (
    <section className="py-14 sm:py-16 -mt-16">

      {/* Header */}
      <div className="text-center mb-2">

        {/* Badge */}
        <span className="
          inline-flex
          items-center
          rounded-full
          bg-[#f3df9b]/20
          px-4 py-2
          text-xs
          font-semibold
          text-[#173d31]
          mb-2
        ">
          🌿 Best Sellers
        </span>

        {/* Title */}
        <h2 className="
          text-3xl
          sm:text-4xl
          font-black
          text-[#173d31]
          mb-1
        ">
          Featured Products
        </h2>

        {/* Description */}
        <p className="
          text-gray-600
          text-sm
          sm:text-base
          max-w-2xl
          mx-auto
        ">
          Our best-selling organic health essentials
        </p>

        {/* View All Button */}
        <div className="flex justify-end mt-2">

               <Link
          href="/products"
          className="hidden sm:flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors whitespace-nowrap"
        >

          View All

          <span className="text-lg">
            →
          </span>

        </Link>

        </div>

      </div>

      {/* Products Grid */}
      <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-6
      ">

        {featuredProducts.map((product) => (

          <div
            key={product.id}
            className="
              bg-white
              border border-[#e7ece8]
              rounded-[2rem]
              overflow-hidden
              transition-all
              duration-300
              hover:shadow-2xl
              hover:-translate-y-1
            "
          >

            <ProductCard
              product={product}
              onQuickView={openQuickView}
            />

          </div>

        ))}

      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={selectedProduct}
        isOpen={isOpen}
        onClose={closeQuickView}
      />

    </section>
  )
}