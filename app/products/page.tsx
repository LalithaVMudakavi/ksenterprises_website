
// 'use client'

// import {
//   Suspense,
//   useState,
//   useMemo,
//   useEffect,
// } from 'react'
// import { useSearchParams } from 'next/navigation'
// import { ProductCard } from '@/components/product-card'
// // import { FilterSidebar } from '@/components/filter-sidebar'
// import { QuickViewModal } from '@/components/quick-view-modal'
// // import { ALL_PRODUCTS } from '@/lib/products'
// import {
//   products as ALL_PRODUCTS,
//   CATEGORIES,
// } from '@/lib/products'
// import { Product } from '@/lib/types'
// import { Filter, X } from 'lucide-react'


// function ProductsContent() {
//   const searchParams = useSearchParams()
//   const [showFilters, setShowFilters] = useState(false)
//   const [selectedCategory, setSelectedCategory] = useState<string | undefined>(
//     searchParams.get('category') || undefined
//   )
//   const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000])
//   const [selectedRating, setSelectedRating] = useState<number | undefined>()
//   const [sortBy, setSortBy] = useState('popular')
//   const [searchQuery, setSearchQuery] = useState('')
//   const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)
  
//   useEffect(() => {
//   setSelectedCategory(
//     searchParams.get('category') || undefined
//   )
// }, [searchParams])

//   const filteredProducts = useMemo(() => {
//     let filtered = ALL_PRODUCTS.filter((product) => {
//       // Category filter
//       if (selectedCategory && product.category !== selectedCategory) {
//         return false
//       }

//       // Price range filter
//       const minPrice = product.variants?.[0]?.price || 0

// if (minPrice < priceRange[0] || minPrice > priceRange[1]) {
//   return false
// }

//       // Rating filter
//       if (selectedRating) {
//        const avgRating = product.rating || 0
//         if (avgRating < selectedRating) {
//           return false
//         }
//       }

//       // Search query
//       if (searchQuery) {
//         const query = searchQuery.toLowerCase()
//         return (
//           product.name.toLowerCase().includes(query) ||
//           product.description.toLowerCase().includes(query) ||
//           product.category.toLowerCase().includes(query)
//         )
//       }

//       return true
//     })

//     // Sorting
//     switch (sortBy) {
//     case 'price-asc':
//       return filtered.sort(
//        (a, b) =>
//        (a.variants?.[0]?.price || 0) -
//        (b.variants?.[0]?.price || 0)
//       )

//     case 'price-desc':
//        return filtered.sort(
//         (a, b) =>
//         (b.variants?.[0]?.price || 0) -
//         (a.variants?.[0]?.price || 0)
//        )

//     case 'rated':
//         return filtered.sort((a, b) => {
//           const avgA = a.rating || 0
//           const avgB = b.rating || 0
//           return avgB - avgA
//         })
        
//       case 'newest':
//         return filtered.sort(() => Math.random() - 0.5) // Placeholder
//       default: // popular
//         return filtered
//     }
//   }, [selectedCategory, priceRange, selectedRating, sortBy, searchQuery])

//   const handleResetFilters = () => {
//     setSelectedCategory(undefined)
//     setPriceRange([0, 10000])
//     setSelectedRating(undefined)
//     setSortBy('popular')
//     setSearchQuery('')
//   }

//   return (
//    <div className="space-y-8 pb-4">

//  {/* Heading */}
// <div className="
//   text-center
//   py-2
// ">

//   <span className="
//     inline-flex
//     items-center
//     rounded-full
//     bg-[#f3df9b]/20
//     px-4 py-2
//     text-xs
//     font-semibold
//     text-[#173d31]
//     mb-2
//   ">
//     🌿 Organic Collection
//   </span>

//   <h1 className="
//     text-2xl
//     sm:text-3xl
//     lg:text-4xl
//     font-black
//     text-[#173d31]
//     mb-1
//   ">
//     All Products
//   </h1>

//   <p className="
//     text-gray-600
//     text-sm
//     sm:text-base
//     max-w-2xl
//     mx-auto
//   ">
//     Explore our premium collection of
//     organic health and wellness products
//   </p>

// </div>

// {/* Filters */}
// <div className="
//   bg-white
//   border border-[#e7ece8]
//   rounded-xl
//   p-3
//   shadow-sm -mt-3
// ">

//   <div className="
//     flex
//     flex-col
//     lg:flex-row
//     items-stretch
//     lg:items-center
//     gap-4
//   ">

//     {/* Search */}
//     <div className="
//       flex-1
//       relative
//     ">

//       <input
//         type="text"
//         placeholder="Search products..."
//         value={searchQuery}
//         onChange={(e) =>
//           setSearchQuery(e.target.value)
//         }
//         className="
//           w-full
//           h-10
//           rounded-2xl
//           border border-[#dfe7df]
//           bg-[#f8faf8]
//           px-5
//           text-sm
//           outline-none
//           focus:border-[#173d31]
//           transition-all
//         "
//       />

//     </div>

//     {/* Category */}
//     <select
//       value={selectedCategory || ''}
//       onChange={(e) =>
//         setSelectedCategory(
//           e.target.value || undefined
//         )
//       }
//       className="
//         h-10
//         min-w-55
//         rounded-2xl
//         border border-[#dfe7df]
//         bg-[#f8faf8]
//         px-4
//         text-sm
//         font-medium
//         text-[#173d31]
//         outline-none
//         focus:border-[#173d31]
//         cursor-pointer
//       "
//     >

//       <option value="">
//         All Categories
//       </option>

//       {Object.entries(CATEGORIES).map(
//         ([key, label]) => (

//           <option
//             key={key}
//             value={key}
//           >
//             {label}
//           </option>

//         )
//       )}

//     </select>

//     {/* Sort */}
//     <select
//       value={sortBy}
//       onChange={(e) =>
//         setSortBy(e.target.value)
//       }
//       className="
//         h-10
//         min-w-45
//         rounded-2xl
//         border border-[#dfe7df]
//         bg-[#f8faf8]
//         px-4
//         text-sm
//         font-medium
//         text-[#173d31]
//         outline-none
//         focus:border-[#173d31]
//         cursor-pointer
//       "
//     >

//       <option value="popular">
//         Most Popular
//       </option>

//       <option value="price-asc">
//         Price: Low to High
//       </option>

//       <option value="price-desc">
//         Price: High to Low
//       </option>

//       <option value="rated">
//         Top Rated
//       </option>

//     </select>

//     {/* Clear */}
//     <button
//       onClick={handleResetFilters}
//       className="
//         h-10
//         px-6
//         rounded-2xl
//         bg-[#173d31]
//         hover:bg-[#214d3c]
//         text-white
//         font-semibold
//         text-sm
//         transition-all
//         duration-300
//         shadow-sm
//       "
//     >
//       Clear
//     </button>

//   </div>

// </div>


//       <div className="flex gap-6 -mt-3">
//         {/* Products Section */}
//         <main className="flex-1 min-w-0">
//           {/* Results Info & Sort */}
//          <div className="
//   flex
//   items-center
//   justify-between
//   mb-2
//   px-1
// ">
//             <div>
//               <p className="text-sm font-medium text-foreground">
//                 Showing <span className="font-bold text-primary">{filteredProducts.length}</span> products
//               </p>
//             </div>
         
//           </div>

//           {/* Products Grid */}
//           {filteredProducts.length > 0 ? (
//             <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 animate-fade-in">
//               {filteredProducts.map((product) => (
//                 <ProductCard
//                   key={product.id}
//                   product={product}
//                   onQuickView={setQuickViewProduct}
//                 />
//               ))}
//             </div>
//           ) : (
//             <div className="text-center py-16 animate-fade-in">
//               <p className="text-lg font-medium text-foreground mb-2">No products found</p>
//               <p className="text-muted-foreground mb-6">Try adjusting your filters or search query</p>
//               <button
//                 onClick={handleResetFilters}
//                 className="btn-base bg-primary text-primary-foreground hover:bg-primary/90"
//               >
//                 Clear Filters
//               </button>
//             </div>
//           )}
//         </main>
//       </div>

//       {/* Quick View Modal */}
//       <QuickViewModal
//         product={quickViewProduct}
//         isOpen={quickViewProduct !== null}
//         onClose={() => setQuickViewProduct(null)}
//       />
//     </div>
//   )
// }

// export default function ProductsPage() {
//   return (
//     <Suspense fallback={<div className="text-center py-8 animate-pulse">Loading products...</div>}>
//       <ProductsContent />
//     </Suspense>
//   )
// }  




'use client'

import {
  Suspense,
  useState,
  useMemo,
  useEffect,
} from 'react'
// import { useSearchParams } from 'next/navigation'

import { useSearchParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ProductCard } from '@/components/product-card'
// import { FilterSidebar } from '@/components/filter-sidebar'
import { QuickViewModal } from '@/components/quick-view-modal'
// import { ALL_PRODUCTS } from '@/lib/products'
import {
  products as ALL_PRODUCTS,
  CATEGORIES,
} from '@/lib/products'
import { Product } from '@/lib/types'
import { Filter, X } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
}

// function ProductsContent() {
//   const searchParams = useSearchParams()

function ProductsContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const [showFilters, setShowFilters] = useState(false)

  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(
    searchParams.get('category') || undefined
  )

  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000])
  const [selectedRating, setSelectedRating] = useState<number | undefined>()
  const [sortBy, setSortBy] = useState('popular')
  const [searchQuery, setSearchQuery] = useState('')
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)

  useEffect(() => {
    setSelectedCategory(
      searchParams.get('category') || undefined
    )
  }, [searchParams])

  const filteredProducts = useMemo(() => {
    let filtered = ALL_PRODUCTS.filter((product) => {
      // Category filter
      if (selectedCategory && product.category !== selectedCategory) {
        return false
      }

      // Price range filter
      const minPrice = product.variants?.[0]?.price || 0

      if (minPrice < priceRange[0] || minPrice > priceRange[1]) {
        return false
      }

      // Rating filter
      if (selectedRating) {
        const avgRating = product.rating || 0

        if (avgRating < selectedRating) {
          return false
        }
      }

      // Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase()

        return (
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query)
        )
      }

      return true
    })

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        return filtered.sort(
          (a, b) =>
            (a.variants?.[0]?.price || 0) -
            (b.variants?.[0]?.price || 0)
        )

      case 'price-desc':
        return filtered.sort(
          (a, b) =>
            (b.variants?.[0]?.price || 0) -
            (a.variants?.[0]?.price || 0)
        )

      case 'rated':
        return filtered.sort((a, b) => {
          const avgA = a.rating || 0
          const avgB = b.rating || 0

          return avgB - avgA
        })

      case 'newest':
        return filtered.sort(() => Math.random() - 0.5) // Placeholder

      default:
        return filtered
    }
  }, [selectedCategory, priceRange, selectedRating, sortBy, searchQuery])

  const handleCategoryChange = (value: string) => {
  const nextCategory = value || undefined

  setSelectedCategory(nextCategory)

  router.push(
    nextCategory
      ? `/products?category=${encodeURIComponent(nextCategory)}`
      : '/products'
  )
}

  // const handleResetFilters = () => {
  //   setSelectedCategory(undefined)
  //   setPriceRange([0, 10000])
  //   setSelectedRating(undefined)
  //   setSortBy('popular')
  //   setSearchQuery('')
  // }

  const handleResetFilters = () => {
  setSelectedCategory(undefined)
  setPriceRange([0, 10000])
  setSelectedRating(undefined)
  setSortBy('popular')
  setSearchQuery('')

  router.push('/products')
}

  return (
    <div className="space-y-8 pb-4">

      {/* Heading */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="text-center py-2"
      >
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
          🌿 Organic Collection
        </span>

        <h1 className="
          text-2xl
          sm:text-3xl
          lg:text-4xl
          font-black
          text-[#173d31]
          mb-1
        ">
          All Products
        </h1>

        <p className="
          text-gray-600
          text-sm
          sm:text-base
          max-w-2xl
          mx-auto
        ">
          Explore our premium collection of
          organic health and wellness products
        </p>
      </motion.section>

      {/* Filters */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="
          bg-white
          border border-[#e7ece8]
          rounded-xl
          p-3
          shadow-sm -mt-3
        "
      >
        <div className="
          flex
          flex-col
          lg:flex-row
          items-stretch
          lg:items-center
          gap-4
        ">

          {/* Search */}
          <div className="
            flex-1
            relative
          ">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="
                w-full
                h-10
                rounded-2xl
                border border-[#dfe7df]
                bg-[#f8faf8]
                px-5
                text-sm
                outline-none
                focus:border-[#173d31]
                transition-all
              "
            />
          </div>

          {/* Category */}
          <select
            value={selectedCategory || ''}
            // onChange={(e) =>
            //   setSelectedCategory(e.target.value || undefined)
            // }
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="
              h-10
              min-w-55
              rounded-2xl
              border border-[#dfe7df]
              bg-[#f8faf8]
              px-4
              text-sm
              font-medium
              text-[#173d31]
              outline-none
              focus:border-[#173d31]
              cursor-pointer
            "
          >
            <option value="">
              All Categories
            </option>

            {Object.entries(CATEGORIES).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="
              h-10
              min-w-45
              rounded-2xl
              border border-[#dfe7df]
              bg-[#f8faf8]
              px-4
              text-sm
              font-medium
              text-[#173d31]
              outline-none
              focus:border-[#173d31]
              cursor-pointer
            "
          >
            <option value="popular">
              Most Popular
            </option>

            <option value="price-asc">
              Price: Low to High
            </option>

            <option value="price-desc">
              Price: High to Low
            </option>

            <option value="rated">
              Top Rated
            </option>
          </select>

          {/* Clear */}
          <button
            onClick={handleResetFilters}
            className="
              h-10
              px-6
              rounded-2xl
              bg-[#173d31]
              hover:bg-[#214d3c]
              text-white
              font-semibold
              text-sm
              transition-all
              duration-300
              shadow-sm
            "
          >
            Clear
          </button>

        </div>
      </motion.section>

      {/* Products Section - No parent animation wrapper */}
      <div className="flex gap-6 -mt-3">

        <main className="flex-1 min-w-0">

          {/* Results Info */}
          <div className="
            flex
            items-center
            justify-between
            mb-2
            px-1
          ">
            <div>
              <p className="text-sm font-medium text-foreground">
                Showing{' '}
                <span className="font-bold text-primary">
                  {filteredProducts.length}
                </span>{' '}
                products
              </p>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                >
                  <ProductCard
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                </motion.div>
              ))}

            </div>
          ) : (
            <div className="text-center py-16 animate-fade-in">
              <p className="text-lg font-medium text-foreground mb-2">
                No products found
              </p>

              <p className="text-muted-foreground mb-6">
                Try adjusting your filters or search query
              </p>

              <button
                onClick={handleResetFilters}
                className="btn-base bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Clear Filters
              </button>
            </div>
          )}

        </main>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={quickViewProduct !== null}
        onClose={() => setQuickViewProduct(null)}
      />

    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="text-center py-8 animate-pulse">
          Loading products...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  )
}
