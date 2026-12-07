

// 'use client'

// import React, { useMemo, useState } from 'react'
// import Link from 'next/link'
// import { ShoppingCart, Heart, Search, Menu, X, ChevronDown, Package } from 'lucide-react'
// import { useCart } from '@/lib/context'
// import { useWishlist } from '@/lib/context'
// import { CATEGORIES, products } from '@/lib/products'
// import { useEffect, useRef } from 'react'
// import { usePathname, useSearchParams } from 'next/navigation'
// import Image from 'next/image'



// export function Header() {
//   const pathname = usePathname()
//   const searchParams = useSearchParams()

//   const category = searchParams.get('category')

//   const isHomePage = pathname === '/'

//   const isProductsPage = pathname === '/products' && !category

//   const isCategoryPage = pathname === '/products' && !!category

//   const { cartCount } = useCart()
//   const { wishlistCount } = useWishlist()
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
//   const [searchOpen, setSearchOpen] = useState(false)
//   const [searchQuery, setSearchQuery] = useState('')
//   const [searchFocused, setSearchFocused] = useState(false)
//   const [categoryOpen, setCategoryOpen] = useState(false)
//   const categoryRef = useRef<HTMLDivElement>(null)

//   const [isMounted, setIsMounted] = useState(false)

// useEffect(() => {
//   setIsMounted(true)
// }, [])

//   const searchResults = useMemo(() => {
//     const query = searchQuery.trim().toLowerCase()
//     if (!query) return []

//     return products
//       .filter(
//         (product) =>
//           product.name.toLowerCase().includes(query) ||
//           product.description.toLowerCase().includes(query) ||
//           product.category.toLowerCase().includes(query)
//       )
//       .slice(0, 6)
//   }, [searchQuery])

//   // const isCategoryPage = pathname.startsWith('/products')

//   // const categoryLinks = Object.entries(CATEGORIES).map(([key, label]) => ({
//   //   href: `/products?category=${key}`,
//   //   label,
//   // }))

//   const categoryLinks = Object.entries(CATEGORIES).map(([key, label]) => ({
//   href: {
//     pathname: '/products',
//     query: { category: key },
//   },
//   label,
// }))

//   useEffect(() => {
//   function handleClickOutside(event: MouseEvent) {
//     if (
//       categoryRef.current &&
//       !categoryRef.current.contains(event.target as Node)
//     ) {
//       setCategoryOpen(false)
//     }
//   }

//   document.addEventListener('mousedown', handleClickOutside)

//   return () => {
//     document.removeEventListener('mousedown', handleClickOutside)
//   }
// }, [])

//   return (
// <header className="
//   sticky
//   top-0
//   z-50
//   bg-white
//   border-b
//   border-[#e7ece8]
//   shadow-sm
// ">      {/* Promo bar */}
//       {/* <div className="bg-primary text-primary-foreground py-2.5 px-4 text-center text-sm font-medium">
//         Free shipping on orders above ₹1,000 • Organic & Chemical-Free Guaranteed
//       </div> */}

//       {/* Main header */}
//       <div className="
//   px-4
//   sm:px-6
//   lg:px-8
//   xl:px-10
//   py-3
//   lg:py-4
//   flex
//   items-center
//   gap-3
//   sm:gap-4
//   xl:gap-6
// ">
//          <div className="flex shrink-0 items-center justify-start gap-3">

//          <div className="flex items-center gap-3">

//   {/* Logo Image */}
//   <Image
//     src="/images/logo.png"
//     alt="KS Enterprises"
//     width={80}
//     height={100}
//     priority
//     className="
//       w-16
//       h-16
//       object-contain
//       shrink-0
//     "
//   />

//   {/* Logo Text */}
//   <div className="min-w-0">
//     <h1
//       className="
//       text-sm
//       sm:text-lg
//       md:text-xl
//       lg:text-[22px]
//       font-black
//       tracking-tight
//       text-[#173d31]
//       leading-none
//       truncate
//       "
//     >
//       K S Enterprises
//     </h1>

//     <p
//       className="
//       text-[10px]
//       sm:text-[11px]
//       md:text-xs
//       text-muted-foreground
//       mt-0.5
//       truncate
//       "
//     >
//       Organic & Natural Products
//     </p>
//   </div>

// </div>
// {/* 
//         </Link> */}

//       </div>
//         {/* Desktop Navigation */}
//                 {/* =======================
//             CENTER : NAVIGATION
//         ======================= */}

//         <div className="hidden min-w-0 flex-1 justify-center lg:flex">
//           <nav
//             className="
//             flex
//             items-center
//             gap-1
//             xl:gap-2
//             rounded-full
//             border
//             border-[#173d31]/10
//             bg-white/80
//             backdrop-blur-xl
//             shadow-[0_8px_25px_rgba(0,0,0,0.04)]
//             px-2
//             py-2
//             "
//           >
//             {/* Home */}

//             <Link
//               href="/"
//               className={`
//               group
//               relative
//               px-3
//               xl:px-5
//               py-2.5
//               rounded-full
//               text-sm
//               font-semibold
//               transition-all
//               duration-300
//               ${
//                 isHomePage
//                   ? 'bg-[#173d31] text-white shadow-lg'
//                   : 'text-gray-700 hover:bg-[#173d31]/8 hover:text-[#173d31]'
//               }
//               `}
//             >
//               Home

//               {!isHomePage && (
//                 <span
//                   className="
//                   absolute
//                   left-1/2
//                   -translate-x-1/2
//                   bottom-1
//                   h-[2px]
//                   w-0
//                   bg-[#173d31]
//                   transition-all
//                   duration-300
//                   group-hover:w-6
//                   "
//                 />
//               )}
//             </Link>

//             {/* Products */}

//             <Link
//               href="/products"
//               className={`
//               group
//               relative
//               px-3
//               xl:px-5
//               py-2.5
//               rounded-full
//               text-sm
//               font-semibold
//               transition-all
//               duration-300
//               ${
//                 isProductsPage
//                   ? 'bg-[#173d31] text-white shadow-lg'
//                   : 'text-gray-700 hover:bg-[#173d31]/8 hover:text-[#173d31]'
//               }
//               `}
//             >
//               All Products

//               {!isProductsPage && (
//                 <span
//                   className="
//                   absolute
//                   left-1/2
//                   -translate-x-1/2
//                   bottom-1
//                   h-[2px]
//                   w-0
//                   bg-[#173d31]
//                   transition-all
//                   duration-300
//                   group-hover:w-6
//                   "
//                 />
//               )}
//             </Link>

//             {/* Categories */}

//             <div
//               className="relative"
//               ref={categoryRef}
//             >
//               <button
//                 onClick={() => setCategoryOpen(!categoryOpen)}
//                 className={`
//                 group
//                 flex
//                 items-center
//                 gap-2
//                 px-3
//                 xl:px-5
//                 py-2.5
//                 rounded-full
//                 text-sm
//                 font-semibold
//                 transition-all
//                 duration-300
//                 ${
//                   isCategoryPage
//                     ? 'bg-[#173d31] text-white shadow-lg'
//                     : 'text-gray-700 hover:bg-[#173d31]/8 hover:text-[#173d31]'
//                 }
//                 `}
//               >
//                 Categories

//                 <ChevronDown
//                   size={16}
//                   className={`
//                   transition-transform
//                   duration-300
//                   ${categoryOpen ? 'rotate-180' : ''}
//                   `}
//                 />

//                 {!isCategoryPage && (
//                   <span
//                     className="
//                     absolute
//                     left-1/2
//                     -translate-x-1/2
//                     bottom-1
//                     h-[2px]
//                     w-0
//                     bg-[#173d31]
//                     transition-all
//                     duration-300
//                     group-hover:w-6
//                     "
//                   />
//                 )}
//               </button>

//                           {/* ==========================
//                   CATEGORY DROPDOWN
//               ========================== */}

//               {categoryOpen && (
//                 <div
//                   className="
//                   absolute
//                   left-1/2
//                   -translate-x-1/2
//                   top-full
//                   mt-5
//                   w-72
//                   rounded-3xl
//                   border
//                   border-[#173d31]/10
//                   bg-white/95
//                   backdrop-blur-2xl
//                   shadow-[0_25px_70px_rgba(0,0,0,0.12)]
//                   overflow-hidden
//                   animate-in
//                   fade-in
//                   zoom-in-95
//                   duration-200
//                   z-50
//                   "
//                 >
//                   {/* Arrow */}

//                   <div
//                     className="
//                     absolute
//                     -top-2
//                     left-1/2
//                     -translate-x-1/2
//                     w-4
//                     h-4
//                     bg-white
//                     border-l
//                     border-t
//                     border-[#173d31]/10
//                     rotate-45
//                     "
//                   />

//                   {/* Header */}

//                   <div
//                     className="
//                     px-6
//                     py-4
//                     border-b
//                     border-[#173d31]/10
//                     bg-gradient-to-r
//                     from-[#173d31]
//                     to-[#285846]
//                     "
//                   >
//                     <p className="text-white font-semibold text-base">
//                       Browse Categories
//                     </p>

//                     <p className="text-white/80 text-xs mt-1">
//                       Explore our natural and organic collections
//                     </p>
//                   </div>

//                   {/* Category List */}

//                   <div className="p-2">
//                     {categoryLinks.map(({ href, label }) => (
//                       <Link
//                         key={label}
//                         href={href}
//                         onClick={() => {
//                           requestAnimationFrame(() => {
//                             setCategoryOpen(false)
//                           })
//                         }}
//                         className="
//                         group
//                         flex
//                         items-center
//                         justify-between
//                         rounded-2xl
//                         px-4
//                         py-3
//                         text-sm
//                         font-medium
//                         text-gray-700
//                         transition-all
//                         duration-300
//                         hover:bg-[#173d31]/8
//                         hover:text-[#173d31]
//                         "
//                       >
//                         <span>{label}</span>

//                         <span
//                           className="
//                           translate-x-0
//                           opacity-0
//                           transition-all
//                           duration-300
//                           group-hover:translate-x-1
//                           group-hover:opacity-100
//                           text-[#173d31]
//                           "
//                         >
//                           →
//                         </span>
//                       </Link>
//                     ))}
//                   </div>

//                   {/* Footer */}

                
//                 </div>
//               )}
//             </div>

//             {/* About */}

//             <Link
//               href="/about"
//               className={`
//               group
//               relative
//               px-3
//               xl:px-5
//               py-2.5
//               rounded-full
//               text-sm
//               font-semibold
//               transition-all
//               duration-300
//               ${
//                 pathname === '/about'
//                   ? 'bg-[#173d31] text-white shadow-lg'
//                   : 'text-gray-700 hover:bg-[#173d31]/8 hover:text-[#173d31]'
//               }
//               `}
//             >
//               About

//               {pathname !== '/about' && (
//                 <span
//                   className="
//                   absolute
//                   left-1/2
//                   -translate-x-1/2
//                   bottom-1
//                   h-[2px]
//                   w-0
//                   bg-[#173d31]
//                   transition-all
//                   duration-300
//                   group-hover:w-6
//                   "
//                 />
//               )}
//             </Link>
//           </nav>
//         </div>

//         {/* Right Actions */}
//         <div className="flex shrink-0 items-center gap-1 sm:gap-2">
//           {/* Mobile Search */}
//           {/* <button
//             onClick={() => setSearchOpen(!searchOpen)}
//             className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
//             aria-label="Search"
//           >
//             <Search size={20} />
//           </button> */}

// <div className="relative hidden w-80 shrink-0 xl:block 2xl:w-96">
//   <div className="flex items-center gap-2 rounded-full border border-primary/15 bg-primary/10 px-4 py-2.5">
//     <Search size={18} className="shrink-0 text-primary" />
//     <input
//       type="search"
//       value={searchQuery}
//       onChange={(event) => setSearchQuery(event.target.value)}
//       onFocus={() => setSearchFocused(true)}
//       onBlur={() => setSearchFocused(false)}
//       onKeyDown={(event) => {
//         if (event.key === 'Escape') {
//           setSearchQuery('')
//           setSearchFocused(false)
//           event.currentTarget.blur()
//         }
//       }}
//       placeholder="Search products..."
//       aria-label="Search products"
//       aria-expanded={searchFocused && !!searchQuery.trim()}
//       className="w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
//     />
//   </div>

//   {searchFocused && searchQuery.trim() && (
//     <div className="absolute right-0 top-full z-50 mt-2 max-h-96 w-80 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl border border-border bg-white shadow-xl 2xl:w-96">
//       {searchResults.length > 0 ? (
//         <div className="divide-y divide-border">
//           {searchResults.map((product) => (
//             <Link
//               key={product.id}
//               href={`/products/${product.id}`}
//               onMouseDown={(event) => event.preventDefault()}
//               onClick={() => {
//                 setSearchQuery('')
//                 setSearchFocused(false)
//               }}
//               className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-secondary"
//             >
//               <Image
//                 src={product.image}
//                 alt={product.name}
//                 width={48}
//                 height={48}
//                 className="h-12 w-12 rounded-lg object-cover"
//               />
//               <div className="min-w-0 flex-1">
//                 <p className="truncate text-sm font-medium text-foreground">{product.name}</p>
//                 <p className="truncate text-xs text-muted-foreground">{product.description}</p>
//               </div>
//               <span className="whitespace-nowrap text-sm font-semibold text-primary">
//                 ₹{product.variants[0]?.price}
//               </span>
//             </Link>
//           ))}
//         </div>
//       ) : (
//         <p className="px-4 py-6 text-center text-sm text-muted-foreground">
//           This product is not available.
//         </p>
//       )}
//     </div>
//   )}
// </div>

//           {/* Wishlist */}
//           <Link
//             href="/wishlist"
//             className="
//   p-2.5
//   rounded-2xl
//   hover:bg-[#173d31]/8
//   transition-all
//   duration-300
//   relative
//   group
// "
//             aria-label="Wishlist"
//           >
//             <Heart size={20} />
//             {/* {wishlistCount > 0 && (
//               <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
//                 {wishlistCount}
//               </span>
//             )} */}

//             {isMounted && wishlistCount > 0 && (
//   <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
//     {wishlistCount}
//   </span>
// )}
//             <span
//   className="
//     absolute
//     top-full
//     left-1/2
//     -translate-x-1/2
//     mt-2
//     px-3
//     py-1.5
//     rounded-xl
//     bg-[#173d31]
//     text-white
//     text-xs
//     font-medium
//     whitespace-nowrap
//     opacity-0
//     group-hover:opacity-100
//     transition-all
//     duration-300
//     pointer-events-none
//     shadow-xl
//     z-50
//   "
// >
//   Wishlist
// </span>
//           </Link>

//           {/* Cart */}
//           <Link
//             href="/cart"
//             className="
//   p-2.5
//   rounded-2xl
//   hover:bg-[#173d31]/8
//   transition-all
//   duration-300
//   relative
//   group
// "
//             aria-label="Shopping cart"
//           >
//             <ShoppingCart size={20} />
//             {/* {cartCount > 0 && (
//               <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
//                 {cartCount}
//               </span>
//             )} */}

//             {isMounted && cartCount > 0 && (
//   <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
//     {cartCount}
//   </span>
// )}
//           <span
//   className="
//     absolute
//     top-full
//     left-1/2
//     -translate-x-1/2
//     mt-2
//     px-3
//     py-1.5
//     rounded-xl
//     bg-[#173d31]
//     text-white
//     text-xs
//     font-medium
//     whitespace-nowrap
//     opacity-0
//     group-hover:opacity-100
//     transition-all
//     duration-300
//     pointer-events-none
//     shadow-xl
//     z-50
//   "
// >
//   Cart
// </span>
//           </Link>

//         </div>
//       </div>

//       {/* MOBILE NAVBAR */}
// <div className="lg:hidden border-t border-border bg-background">

//   <div className="flex items-center gap-2 overflow-x-auto px-3 py-3 scrollbar-hide">

//     <Link
//       href="/"
//       className={`
//         whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition-all
//         ${
//           isHomePage
//             ? 'bg-primary/10 text-primary'
//             : ' text-foreground'
//         }
//       `}
//     >
//       Home
//     </Link>

//     <Link
//       href="/products"
//       className={`
//         whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition-all
//         ${
//           isProductsPage
//             ? 'bg-primary/10 text-primary'
//             : ' text-foreground'
//         }
//       `}
//     >
//      All Products
//     </Link>


//     <Link
//       href="/about"
//       className={`
//         whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition-all
//         ${
//           pathname === '/about'
//             ? 'bg-primary/10 text-primary'
//             : ' text-foreground'
//         }
//       `}
//     >
//       About
//     </Link>

//   </div>
// </div>
//     </header>
//   )
// }




'use client'

import React, { useMemo, useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ShoppingCart,
  Heart,
  Search,
  X,
  ChevronDown,
} from 'lucide-react'
import { useCart, useWishlist } from '@/lib/context'
import { CATEGORIES, products } from '@/lib/products'
import { usePathname, useSearchParams } from 'next/navigation'

export function Header() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const category = searchParams.get('category')

  // const isHomePage = pathname === '/'
  // const isProductsPage = pathname === '/products' && !category
  // const isCategoryPage = pathname === '/products' && !!category

  const isHomePage = pathname === '/'

const isProductsPage = pathname === '/products'

const isCategoryPage =
  pathname === '/products' && Boolean(category)

const isAllProductsPage =
  pathname === '/products' && !category

  const { cartCount } = useCart()
  const { wishlistCount } = useWishlist()

  const [searchQuery, setSearchQuery] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const [categoryOpen, setCategoryOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  

  // const categoryRef = useRef<HTMLDivElement>(null)

  const categoryRef = useRef<HTMLDivElement>(null)
const mobileCategoryRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    if (!query) return []

    return products
      .filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query)
      )
      .slice(0, 6)
  }, [searchQuery])

  const categoryLinks = Object.entries(CATEGORIES).map(([key, label]) => ({
    href: {
      pathname: '/products',
      query: { category: key },
    },
    label,
  }))

  // useEffect(() => {
  //   function handleClickOutside(event: MouseEvent) {
  //     if (
  //       categoryRef.current &&
  //       !categoryRef.current.contains(event.target as Node)
  //     ) {
  //       setCategoryOpen(false)
  //     }
  //   }

  //   document.addEventListener('mousedown', handleClickOutside)

  //   return () => {
  //     document.removeEventListener('mousedown', handleClickOutside)
  //   }
  // }, [])


useEffect(() => {
  function handleClickOutside(event: MouseEvent) {
    const target = event.target as Node

    const clickedDesktopCategory =
      categoryRef.current?.contains(target)

    const clickedMobileCategory =
      mobileCategoryRef.current?.contains(target)

    if (!clickedDesktopCategory && !clickedMobileCategory) {
      setCategoryOpen(false)
    }
  }

  document.addEventListener('mousedown', handleClickOutside)

  return () => {
    document.removeEventListener('mousedown', handleClickOutside)
  }
}, [])


  const closeSearch = () => {
    setSearchQuery('')
    setSearchFocused(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#e7ece8] shadow-sm">

      {/* MAIN HEADER */}
      <div className="
        px-3
        sm:px-6
        lg:px-8
        xl:px-10
        py-2.5
        sm:py-3
        lg:py-4
        flex
        items-center
        gap-2
        sm:gap-4
        xl:gap-6
      ">

        {/* LOGO */}
        <div className="flex shrink-0 items-center justify-start">
          <div className="flex items-center gap-2 sm:gap-3">

            <Image
              src="/images/logo.png"
              alt="KS Enterprises"
              width={80}
              height={100}
              priority
              className="
                w-12
                h-12
                sm:w-16
                sm:h-16
                object-contain
                shrink-0
              "
            />

            <div className="min-w-0">
              <h1 className="
                text-sm
                sm:text-lg
                md:text-xl
                lg:text-[22px]
                font-black
                tracking-tight
                text-[#173d31]
                leading-none
                whitespace-nowrap
              ">
                K S Enterprises
              </h1>

              <p className="
                text-[9px]
                sm:text-[11px]
                md:text-xs
                text-muted-foreground
                mt-1
                whitespace-nowrap
              ">
                Organic & Natural Products
              </p>
            </div>

          </div>
        </div>

        {/* DESKTOP NAVIGATION - ORIGINAL DESIGN */}
        <div className="hidden min-w-0 flex-1 justify-center lg:flex">
          <nav className="
            flex
            items-center
            gap-1
            xl:gap-2
            rounded-full
            border
            border-[#173d31]/10
            bg-white/80
            backdrop-blur-xl
            shadow-[0_8px_25px_rgba(0,0,0,0.04)]
            px-2
            py-2
          ">

            {/* HOME */}
            <Link
              href="/"
              className={`
                group
                relative
                px-3
                xl:px-5
                py-2.5
                rounded-full
                text-sm
                font-semibold
                transition-all
                duration-300
                ${
                  isHomePage
                    ? 'bg-[#173d31] text-white shadow-lg'
                    : 'text-gray-700 hover:bg-[#173d31]/8 hover:text-[#173d31]'
                }
              `}
            >
              Home

              {!isHomePage && (
                <span className="
                  absolute
                  left-1/2
                  -translate-x-1/2
                  bottom-1
                  h-[2px]
                  w-0
                  bg-[#173d31]
                  transition-all
                  duration-300
                  group-hover:w-6
                " />
              )}
            </Link>

            {/* ALL PRODUCTS */}
            <Link
              href="/products"
              className={`
                group
                relative
                px-3
                xl:px-5
                py-2.5
                rounded-full
                text-sm
                font-semibold
                transition-all
                duration-300
                ${
                 isAllProductsPage
                    ? 'bg-[#173d31] text-white shadow-lg'
                    : 'text-gray-700 hover:bg-[#173d31]/8 hover:text-[#173d31]'
                }
              `}
            >
              All Products

              {!isAllProductsPage && (
                <span className="
                  absolute
                  left-1/2
                  -translate-x-1/2
                  bottom-1
                  h-[2px]
                  w-0
                  bg-[#173d31]
                  transition-all
                  duration-300
                  group-hover:w-6
                " />
              )}
            </Link>

            {/* CATEGORIES */}
            <div className="relative" ref={categoryRef}>
              <button
                type="button"
                onClick={() => setCategoryOpen(!categoryOpen)}
                aria-expanded={categoryOpen}
                className={`
                  group
                  flex
                  items-center
                  gap-2
                  px-3
                  xl:px-5
                  py-2.5
                  rounded-full
                  text-sm
                  font-semibold
                  transition-all
                  duration-300
                  ${
                    isCategoryPage
                      ? 'bg-[#173d31] text-white shadow-lg'
                      : 'text-gray-700 hover:bg-[#173d31]/8 hover:text-[#173d31]'
                  }
                `}
              >
                Categories

                <ChevronDown
                  size={16}
                  className={`
                    transition-transform
                    duration-300
                    ${categoryOpen ? 'rotate-180' : ''}
                  `}
                />

                {!isCategoryPage && (
                  <span className="
                    absolute
                    left-1/2
                    -translate-x-1/2
                    bottom-1
                    h-[2px]
                    w-0
                    bg-[#173d31]
                    transition-all
                    duration-300
                    group-hover:w-6
                  " />
                )}
              </button>

              {/* DESKTOP CATEGORY DROPDOWN */}
              {categoryOpen && (
                <div className="
                  absolute
                  left-1/2
                  -translate-x-1/2
                  top-full
                  mt-5
                  w-72
                  rounded-3xl
                  border
                  border-[#173d31]/10
                  bg-white/95
                  backdrop-blur-2xl
                  shadow-[0_25px_70px_rgba(0,0,0,0.12)]
                  overflow-hidden
                  animate-in
                  fade-in
                  zoom-in-95
                  duration-200
                  z-50
                ">

                  <div className="
                    absolute
                    -top-2
                    left-1/2
                    -translate-x-1/2
                    w-4
                    h-4
                    bg-white
                    border-l
                    border-t
                    border-[#173d31]/10
                    rotate-45
                  " />

                  <div className="
                    px-6
                    py-4
                    border-b
                    border-[#173d31]/10
                    bg-gradient-to-r
                    from-[#173d31]
                    to-[#285846]
                  ">
                    <p className="text-white font-semibold text-base">
                      Browse Categories
                    </p>

                    <p className="text-white/80 text-xs mt-1">
                      Explore our natural and organic collections
                    </p>
                  </div>

                  <div className="p-2">
                    {categoryLinks.map(({ href, label }) => (
                      <Link
                        key={label}
                        href={href}
                        onClick={() => setCategoryOpen(false)}
                        className="
                          group
                          flex
                          items-center
                          justify-between
                          rounded-2xl
                          px-4
                          py-3
                          text-sm
                          font-medium
                          text-gray-700
                          transition-all
                          duration-300
                          hover:bg-[#173d31]/8
                          hover:text-[#173d31]
                        "
                      >
                        <span>{label}</span>

                        <span className="
                          translate-x-0
                          opacity-0
                          transition-all
                          duration-300
                          group-hover:translate-x-1
                          group-hover:opacity-100
                          text-[#173d31]
                        ">
                          →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* ABOUT */}
            <Link
              href="/about"
              className={`
                group
                relative
                px-3
                xl:px-5
                py-2.5
                rounded-full
                text-sm
                font-semibold
                transition-all
                duration-300
                ${
                  pathname === '/about'
                    ? 'bg-[#173d31] text-white shadow-lg'
                    : 'text-gray-700 hover:bg-[#173d31]/8 hover:text-[#173d31]'
                }
              `}
            >
              About

              {pathname !== '/about' && (
                <span className="
                  absolute
                  left-1/2
                  -translate-x-1/2
                  bottom-1
                  h-[2px]
                  w-0
                  bg-[#173d31]
                  transition-all
                  duration-300
                  group-hover:w-6
                " />
              )}
            </Link>

          </nav>
        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-2 ml-auto lg:ml-0">

          {/* DESKTOP SEARCH */}
          <div className="relative hidden w-80 shrink-0 xl:block 2xl:w-96">
            <div className="flex items-center gap-2 rounded-full border border-primary/15 bg-primary/10 px-4 py-2.5">
              <Search size={18} className="shrink-0 text-primary" />

              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') {
                    closeSearch()
                    event.currentTarget.blur()
                  }
                }}
                placeholder="Search products..."
                aria-label="Search products"
                aria-expanded={searchFocused && !!searchQuery.trim()}
                className="w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
              />
            </div>

            {searchFocused && searchQuery.trim() && (
              <div className="absolute right-0 top-full z-50 mt-2 max-h-96 w-80 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl border border-border bg-white shadow-xl 2xl:w-96">

                {searchResults.length > 0 ? (
                  <div className="divide-y divide-border">
                    {searchResults.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.id}`}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={closeSearch}
                        className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-secondary"
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={48}
                          height={48}
                          className="h-12 w-12 rounded-lg object-cover"
                        />

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-foreground">
                            {product.name}
                          </p>

                          <p className="truncate text-xs text-muted-foreground">
                            {product.description}
                          </p>
                        </div>

                        <span className="whitespace-nowrap text-sm font-semibold text-primary">
                          ₹{product.variants[0]?.price}
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="px-4 py-6 text-center text-sm text-muted-foreground">
                    This product is not available.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* WISHLIST */}
          <Link
            href="/wishlist"
            className="
              p-2
              sm:p-2.5
              rounded-2xl
              hover:bg-[#173d31]/8
              transition-all
              duration-300
              relative
              group
            "
            aria-label="Wishlist"
          >
            <Heart size={20} className="text-[#173d31] sm:w-[22px] sm:h-[22px]" />

            {isMounted && wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}

            <span className="
              absolute
              top-full
              left-1/2
              -translate-x-1/2
              mt-2
              px-3
              py-1.5
              rounded-xl
              bg-[#173d31]
              text-white
              text-xs
              font-medium
              whitespace-nowrap
              opacity-0
              group-hover:opacity-100
              transition-all
              duration-300
              pointer-events-none
              shadow-xl
              z-50
            ">
              Wishlist
            </span>
          </Link>

          {/* CART */}
          <Link
            href="/cart"
            className="
              p-2
              sm:p-2.5
              rounded-2xl
              hover:bg-[#173d31]/8
              transition-all
              duration-300
              relative
              group
            "
            aria-label="Shopping cart"
          >
            <ShoppingCart size={20} className="text-[#173d31] sm:w-[22px] sm:h-[22px]" />

            {isMounted && cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}

            <span className="
              absolute
              top-full
              left-1/2
              -translate-x-1/2
              mt-2
              px-3
              py-1.5
              rounded-xl
              bg-[#173d31]
              text-white
              text-xs
              font-medium
              whitespace-nowrap
              opacity-0
              group-hover:opacity-100
              transition-all
              duration-300
              pointer-events-none
              shadow-xl
              z-50
            ">
              Cart
            </span>
          </Link>

        </div>
      </div>

      {/* MOBILE SEARCH */}
      <div className="lg:hidden border-t border-[#173d31]/10 bg-white px-3 py-2.5">
        <div className="relative">

          <div className="flex items-center gap-2 rounded-xl border border-[#173d31]/15 bg-[#f8faf8] px-3 py-2.5">
            <Search size={18} className="shrink-0 text-[#173d31]" />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  closeSearch()
                  event.currentTarget.blur()
                }
              }}
              placeholder="Search natural and organic products..."
              aria-label="Search products"
              aria-expanded={searchFocused && !!searchQuery.trim()}
              className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-gray-400"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Clear search"
                className="shrink-0 text-gray-400 hover:text-gray-700"
              >
                {/* <X size={16} /> */}
              </button>
            )}
          </div>

          {/* MOBILE SEARCH RESULTS */}
          {searchFocused && searchQuery.trim() && (
            <div className="absolute left-0 right-0 top-full z-[60] mt-2 max-h-72 overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-xl">

              {searchResults.length > 0 ? (
                searchResults.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={closeSearch}
                    className="flex items-center gap-3 border-b border-gray-100 px-3 py-3 last:border-0"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={42}
                      height={42}
                      className="h-10 w-10 rounded-lg object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-gray-800">
                        {product.name}
                      </p>

                      <p className="truncate text-xs text-gray-500">
                        {product.description}
                      </p>
                    </div>

                    <span className="whitespace-nowrap text-xs font-bold text-[#173d31]">
                      ₹{product.variants[0]?.price}
                    </span>
                  </Link>
                ))
              ) : (
                <p className="px-4 py-5 text-center text-sm text-gray-500">
                  No products found.
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {/* <div className="lg:hidden border-t border-[#173d31]/10 bg-white"> */}

      <div
  ref={mobileCategoryRef}
  className="lg:hidden border-t border-[#173d31]/10 bg-white"
>

        <nav className="grid grid-cols-4 gap-1 px-2 py-2">

          {/* HOME */}
          <Link
            href="/"
            onClick={() => setCategoryOpen(false)}
            className={`
              flex
              items-center
              justify-center
              rounded-xl
              px-1
              py-3
              text-xs
              font-semibold
              transition-all
              ${
                isHomePage
                  ? 'bg-[#173d31] text-white shadow-sm'
                  : 'text-gray-600 hover:bg-[#173d31]/5'
              }
            `}
          >
            Home
          </Link>

          {/* PRODUCTS */}
          <Link
            href="/products"
            onClick={() => setCategoryOpen(false)}
            className={`
              flex
              items-center
              justify-center
              rounded-xl
              px-1
              py-3
              text-xs
              font-semibold
              transition-all
              ${
               isAllProductsPage
                  ? 'bg-[#173d31] text-white shadow-sm'
                  : 'text-gray-600 hover:bg-[#173d31]/5'
              }
            `}
          >
            Products
          </Link>

          {/* CATEGORIES */}
          <button
            type="button"
            onClick={() => setCategoryOpen(!categoryOpen)}
            aria-expanded={categoryOpen}
            className={`
              flex
              items-center
              justify-center
              gap-1
              rounded-xl
              px-1
              py-3
              text-xs
              font-semibold
              transition-all
              ${
               isCategoryPage
                  ? 'bg-[#173d31] text-white shadow-sm'
                  : 'text-gray-600 hover:bg-[#173d31]/5'
              }
            `}
          >
            Categories

            <ChevronDown
              size={13}
              className={`
                shrink-0
                transition-transform
                ${categoryOpen ? 'rotate-180' : ''}
              `}
            />
          </button>

          {/* ABOUT */}
          <Link
            href="/about"
            onClick={() => setCategoryOpen(false)}
            className={`
              flex
              items-center
              justify-center
              rounded-xl
              px-1
              py-3
              text-xs
              font-semibold
              transition-all
              ${
                pathname === '/about'
                  ? 'bg-[#173d31] text-white shadow-sm'
                  : 'text-gray-600 hover:bg-[#173d31]/5'
              }
            `}
          >
            About
          </Link>

        </nav>

        {/* MOBILE CATEGORY DROPDOWN */}
        {categoryOpen && (
          <div className="border-t border-[#173d31]/10 bg-white px-3 py-3 shadow-lg">

            <p className="mb-2 px-2 text-xs font-bold uppercase tracking-wider text-[#173d31]/60">
              Browse Categories
            </p>

            <div className="grid grid-cols-2 gap-2">
              {categoryLinks.map(({ href, label }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setCategoryOpen(false)}
                  className="
                    flex
                    items-center
                    justify-between
                    gap-2
                    rounded-xl
                    border
                    border-[#173d31]/10
                    bg-[#f8faf8]
                    px-3
                    py-3
                    text-xs
                    font-medium
                    text-gray-700
                    transition-colors
                    hover:bg-[#173d31]/10
                    hover:text-[#173d31]
                  "
                >
                  <span>{label}</span>
                  <span className="shrink-0">→</span>
                </Link>
              ))}
            </div>

          </div>
        )}

      </div>

    </header>
  )
}
