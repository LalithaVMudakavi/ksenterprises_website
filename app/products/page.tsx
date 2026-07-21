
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
//     <div className="space-y-6">

//   {/* Heading Section */}
//   <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">

//     <div>

//       <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-1">

//         All Products

//       </h1>

//       <p className="text-muted-foreground text-[13px] ">

//         Explore our collection of premium organic products

//       </p>

//     </div>
//   </div>

//   {/* Search + Filter Row */}
//   <div className="card-base p-1 md:p-4 -mt-2">

//     {/* Search + Filter Row */}
// <div className="flex items-center gap-3 flex-wrap">

//   {/* Search Input */}
//   <div className="flex-1 min-w-70 relative">

//     <input
//       type="text"
//       placeholder="Search by name, category..."
//       value={searchQuery}
//       onChange={(e) =>
//         setSearchQuery(e.target.value)
//       }
//       className="w-full px-4 py-2 border border-border rounded-full focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground placeholder-muted-foreground transition-smooth"
//     />

//   </div>

// {/* Category Dropdown */}
// <select
//   value={selectedCategory || ''}
//   onChange={(e) =>
//     setSelectedCategory(
//       e.target.value || undefined
//     )
//   }
//   className="px-4 py-2 border border-border rounded-full bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-smooth min-w-60"
// >

//   <option value="">
//     All Products
//   </option>

//   {Object.entries(CATEGORIES).map(
//     ([key, label]) => (

//       <option
//         key={key}
//         value={key}
//       >

//         {label}

//       </option>

//     )
//   )}

// </select>

//   {/* Filter Button */}
//   {/* <button
//     className="btn-base bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6 py-3 text-sm whitespace-nowrap"
//   >

//     Filter

//   </button> */}

//   {/* Clear Button */}
//   <button
//     onClick={handleResetFilters}
//     className="btn-base bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border rounded-full px-6 py-2 text-sm whitespace-nowrap"
//   >

//     Clear

//   </button>

// </div>

//   </div>


//       <div className="flex gap-6">
//         {/* Products Section */}
//         <main className="flex-1 min-w-0">
//           {/* Results Info & Sort */}
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-3 pb-2 border-b border-border">
//             <div>
//               <p className="text-sm font-medium text-foreground">
//                 Showing <span className="font-bold text-primary">{filteredProducts.length}</span> products
//               </p>
//             </div>
         
//           </div>

//           {/* Products Grid */}
//           {filteredProducts.length > 0 ? (
//             <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-5 animate-fade-in">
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
import { useSearchParams } from 'next/navigation'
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


function ProductsContent() {
  const searchParams = useSearchParams()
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
      default: // popular
        return filtered
    }
  }, [selectedCategory, priceRange, selectedRating, sortBy, searchQuery])

  const handleResetFilters = () => {
    setSelectedCategory(undefined)
    setPriceRange([0, 10000])
    setSelectedRating(undefined)
    setSortBy('popular')
    setSearchQuery('')
  }

  return (
   <div className="space-y-8 pb-4">

 {/* Heading */}
<div className="
  text-center
  py-2
">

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

</div>

{/* Filters */}
<div className="
  bg-white
  border border-[#e7ece8]
  rounded-xl
  p-3
  shadow-sm -mt-3
">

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
        onChange={(e) =>
          setSearchQuery(e.target.value)
        }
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
      onChange={(e) =>
        setSelectedCategory(
          e.target.value || undefined
        )
      }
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

      {Object.entries(CATEGORIES).map(
        ([key, label]) => (

          <option
            key={key}
            value={key}
          >
            {label}
          </option>

        )
      )}

    </select>

    {/* Sort */}
    <select
      value={sortBy}
      onChange={(e) =>
        setSortBy(e.target.value)
      }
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

</div>


      <div className="flex gap-6 -mt-3">
        {/* Products Section */}
        <main className="flex-1 min-w-0">
          {/* Results Info & Sort */}
         <div className="
  flex
  items-center
  justify-between
  mb-2
  px-1
">
            <div>
              <p className="text-sm font-medium text-foreground">
                Showing <span className="font-bold text-primary">{filteredProducts.length}</span> products
              </p>
            </div>
         
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 animate-fade-in">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 animate-fade-in">
              <p className="text-lg font-medium text-foreground mb-2">No products found</p>
              <p className="text-muted-foreground mb-6">Try adjusting your filters or search query</p>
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
    <Suspense fallback={<div className="text-center py-8 animate-pulse">Loading products...</div>}>
      <ProductsContent />
    </Suspense>
  )
}