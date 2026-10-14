// 'use client'

// import React, { useState } from 'react'
// import Link from 'next/link'
// import { ShoppingCart, Heart, Search, Menu, X, ChevronDown, Package } from 'lucide-react'
// import { useCart } from '@/lib/context'
// import { useWishlist } from '@/lib/context'
// import { CATEGORIES } from '@/lib/products'
// import { useEffect, useRef } from 'react'
// import { usePathname, useSearchParams } from 'next/navigation'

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
//   const [categoryOpen, setCategoryOpen] = useState(false)
//   const categoryRef = useRef<HTMLDivElement>(null)

//   // const isCategoryPage = pathname.startsWith('/products')

//   const categoryLinks = Object.entries(CATEGORIES).map(([key, label]) => ({
//     href: `/products?category=${key}`,
//     label,
//   }))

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
//     <header className="sticky top-0 z-50 bg-background border-b border-border">
//       {/* Promo bar */}
//       {/* <div className="bg-primary text-primary-foreground py-2.5 px-4 text-center text-sm font-medium">
//         Free shipping on orders above ₹1,000 • Organic & Chemical-Free Guaranteed
//       </div> */}

//       {/* Main header */}
//       <div className="px-4 md:px-6 py-4 flex items-center justify-between gap-8">
//          <div className="flex items-center justify-start pl-2 gap-3">

//         {/* <Link
//           href="/"
//           className="flex items-center gap-3"
//         > */}

//           {/* Logo Icon */}
//           <div className="w-11 h-11 rounded-2xl bg-primary/10 border border-primary/10 flex items-center justify-center">

//             <span className="text-xl">
//               🌿
//             </span>

//           </div>

//           {/* Logo Text */}
//           <div className="hidden sm:block">

//             <h1 className="text-[22px] font-bold tracking-tight text-foreground leading-none">

//               K S Enterprises

//             </h1>

//             <p className="text-xs text-muted-foreground mt-1">

//               Organic & Natural Products

//             </p>

//           </div>
// {/* 
//         </Link> */}

//       </div>
//         {/* Desktop Navigation */}
//         <nav className="hidden lg:flex items-center gap-1">
//           <Link
//   href="/"
//   className={`
//     relative px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300
//     ${
//       isHomePage
//         ? 'text-primary bg-primary/10'
//         : 'text-foreground hover:bg-secondary'
//     }
//   `}
// >
//   Home
// </Link>

//           {/* <Link
//             href="/products"
//             className="px-3 py-2 rounded-lg text-sm font-medium transition-smooth hover:bg-secondary text-foreground"
//           >
//             All Products
//           </Link> */}

//    <Link
//   href="/products"
//   className={`
//     relative px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300
//     ${
//       isProductsPage
//         ? 'text-primary bg-primary/10'
//         : 'text-foreground hover:bg-secondary'
//     }
//   `}
// >
//   All Products
// </Link>

//          <div className="relative" ref={categoryRef}>

//   {/* Categories Button */}
// <button
//   onClick={() => setCategoryOpen(!categoryOpen)}
//   className={`
//     px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2
//     ${
//       isCategoryPage
//         ? 'text-primary bg-primary/10'
//         : 'text-foreground hover:bg-secondary'
//     }
//   `}
// >
//     Categories

//     <ChevronDown
//       size={16}
//       className={`transition-transform duration-300 ${
//         categoryOpen ? 'rotate-180' : ''
//       }`}
//     />
//   </button>

//   {/* Dropdown */}
//   {categoryOpen && (
//     <div className="absolute left-0 top-full mt-3 w-64 bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">

//       <div className="p-2">

//         {categoryLinks.map(({ href, label }) => (

//           <Link
//             key={href}
//             href={href}
//             onClick={() => {
//   requestAnimationFrame(() => {
//     setCategoryOpen(false)
//   })
// }}
//             className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-gray-700 hover:bg-green-50 hover:text-green-700 transition-all duration-200"
//           >

//             {label}

//             <span className="opacity-0 hover:opacity-100">
//               →
//             </span>

//           </Link>

//         ))}

//       </div>

//     </div>
//   )}

// </div>
//           {/* <Link
//             href="/about"
//             className="px-3 py-2 rounded-lg text-sm font-medium transition-smooth hover:bg-secondary text-foreground"
//           >
//             About
//           </Link> */}

//           <Link
//   href="/about"
//   className={`
//     relative px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300
//     ${
//       pathname === '/about'
//         ? 'text-primary bg-primary/10'
//         : 'text-foreground hover:bg-secondary'
//     }
//   `}
// >
//   About
// </Link>

//         </nav>

//         {/* Right Actions */}
//         <div className="flex items-center gap-2 ml-auto">
//           {/* Mobile Search */}
//           <button
//             onClick={() => setSearchOpen(!searchOpen)}
//             className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
//             aria-label="Search"
//           >
//             <Search size={20} />
//           </button>

//           {/* Orders */}
// {/* <Link
//   href="/orders"
//   className="p-2 rounded-lg hover:bg-secondary transition-colors relative group"
//   aria-label="Orders"
// >
//   <Package size={20} />
//   <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-foreground text-background text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
//     Orders
//   </span>
// </Link> */}

// <div className="hidden xl:flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/15">
  
//   <span className="text-sm">
//     🚚
//   </span>

//   <p className="text-xs font-medium text-primary whitespace-nowrap">
//     Free Shipping Above ₹1,000
//   </p>

// </div>

//           {/* Wishlist */}
//           <Link
//             href="/wishlist"
//             className="p-2 rounded-lg hover:bg-secondary transition-colors relative group"
//             aria-label="Wishlist"
//           >
//             <Heart size={20} />
//             {wishlistCount > 0 && (
//               <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
//                 {wishlistCount}
//               </span>
//             )}
//             <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-foreground text-background text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
//               Wishlist
//             </span>
//           </Link>

//           {/* Cart */}
//           <Link
//             href="/cart"
//             className="p-2 rounded-lg hover:bg-secondary transition-colors relative group"
//             aria-label="Shopping cart"
//           >
//             <ShoppingCart size={20} />
//             {cartCount > 0 && (
//               <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
//                 {cartCount}
//               </span>
//             )}
//             <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-foreground text-background text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
//               Cart
//             </span>
//           </Link>

//           {/* Mobile menu button */}
//           <button
//             className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             aria-label="Toggle menu"
//           >
//             {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Search Bar */}
//       {searchOpen && (
//         <div className="md:hidden px-4 pb-4">
//           <div className="flex items-center gap-2 bg-secondary rounded-full px-4 py-2.5 border border-border">
//             <Search size={18} className="text-muted-foreground" />
//             <input
//               type="text"
//               placeholder="Search products..."
//               className="bg-transparent text-sm placeholder-muted-foreground outline-none w-full"
//               autoFocus
//             />
//           </div>
//         </div>
//       )}

//       {/* Mobile Menu */}
//       {mobileMenuOpen && (
//         <div className="lg:hidden border-t border-border bg-secondary">
//           <div className="px-4 py-4 space-y-2">
//             <Link
//               href="/products"
//               className="block px-3 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-background transition-colors"
//               onClick={() => setMobileMenuOpen(false)}
//             >
//               All Products
//             </Link>

//             {/* Mobile Categories */}
//             <button
//               onClick={() => setCategoryOpen(!categoryOpen)}
//               className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-background transition-colors flex items-center justify-between"
//             >
//               Categories
//               <ChevronDown size={16} className={`transition-transform ${categoryOpen ? 'rotate-180' : ''}`} />
//             </button>
//             {categoryOpen && (
//               <div className="pl-4 space-y-1">
//                 {categoryLinks.map(({ href, label }) => (
//                   <Link
//                     key={href}
//                     href={href}
//                     className="block px-3 py-2 rounded-lg text-sm text-foreground hover:bg-background transition-colors"
//                     onClick={() => {
//                       setMobileMenuOpen(false)
//                       setCategoryOpen(false)
//                     }}
//                   >
//                     {label}
//                   </Link>
//                 ))}
//               </div>
//             )}

//             <Link
//               href="/about"
//               className="block px-3 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-background transition-colors"
//               onClick={() => setMobileMenuOpen(false)}
//             >
//               About
//             </Link>
//           </div>
//         </div>
//       )}
//     </header>
//   )
// }




'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { ShoppingCart, Heart, Search, Menu, X, ChevronDown, Package } from 'lucide-react'
import { useCart } from '@/lib/context'
import { useWishlist } from '@/lib/context'
import { CATEGORIES, products } from '@/lib/products'
import { useEffect, useRef } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import Image from 'next/image'



export function Header() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const category = searchParams.get('category')

  const isHomePage = pathname === '/'

  const isProductsPage = pathname === '/products' && !category

  const isCategoryPage = pathname === '/products' && !!category

  const { cartCount } = useCart()
  const { wishlistCount } = useWishlist()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const [categoryOpen, setCategoryOpen] = useState(false)
  const categoryRef = useRef<HTMLDivElement>(null)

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

  // const isCategoryPage = pathname.startsWith('/products')

  // const categoryLinks = Object.entries(CATEGORIES).map(([key, label]) => ({
  //   href: `/products?category=${key}`,
  //   label,
  // }))

  const categoryLinks = Object.entries(CATEGORIES).map(([key, label]) => ({
  href: {
    pathname: '/products',
    query: { category: key },
  },
  label,
}))

  useEffect(() => {
  function handleClickOutside(event: MouseEvent) {
    if (
      categoryRef.current &&
      !categoryRef.current.contains(event.target as Node)
    ) {
      setCategoryOpen(false)
    }
  }

  document.addEventListener('mousedown', handleClickOutside)

  return () => {
    document.removeEventListener('mousedown', handleClickOutside)
  }
}, [])

  return (
<header className="
  sticky
  top-0
  z-50
  bg-white/90
  backdrop-blur-xl
  border-b
  border-[#e7ece8]
  shadow-sm
">      {/* Promo bar */}
      {/* <div className="bg-primary text-primary-foreground py-2.5 px-4 text-center text-sm font-medium">
        Free shipping on orders above ₹1,000 • Organic & Chemical-Free Guaranteed
      </div> */}

      {/* Main header */}
      <div className="
  px-4
  sm:px-6
  lg:px-10
  py-4
  flex
  items-center
  justify-between
  gap-6
">
         <div className="flex items-center justify-start gap-3">

         <div className="flex items-center gap-3">

  {/* Logo Image */}
  <Image
    src="/images/logo.png"
    alt="KS Enterprises"
    width={80}
    height={100}
    priority
    className="
      w-16
      h-16
      object-contain
      shrink-0
    "
  />

  {/* Logo Text */}
  <div className="min-w-0">
    <h1
      className="
      text-sm
      sm:text-lg
      md:text-xl
      lg:text-[22px]
      font-black
      tracking-tight
      text-[#173d31]
      leading-none
      truncate
      "
    >
      K S Enterprises
    </h1>

    <p
      className="
      text-[10px]
      sm:text-[11px]
      md:text-xs
      text-muted-foreground
      mt-0.5
      truncate
      "
    >
      Organic & Natural Products
    </p>
  </div>

</div>
{/* 
        </Link> */}

      </div>
        {/* Desktop Navigation */}
                {/* =======================
            CENTER : NAVIGATION
        ======================= */}

        <div className="hidden lg:flex justify-center w-full">
          <nav
            className="
            flex
            items-center
            gap-2
            rounded-full
            border
            border-[#173d31]/10
            bg-white/80
            backdrop-blur-xl
            shadow-[0_8px_25px_rgba(0,0,0,0.04)]
            px-2
            py-2
            "
          >
            {/* Home */}

            <Link
              href="/"
              className={`
              group
              relative
              px-5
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
                <span
                  className="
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
                  "
                />
              )}
            </Link>

            {/* Products */}

            <Link
              href="/products"
              className={`
              group
              relative
              px-5
              py-2.5
              rounded-full
              text-sm
              font-semibold
              transition-all
              duration-300
              ${
                isProductsPage
                  ? 'bg-[#173d31] text-white shadow-lg'
                  : 'text-gray-700 hover:bg-[#173d31]/8 hover:text-[#173d31]'
              }
              `}
            >
              All Products

              {!isProductsPage && (
                <span
                  className="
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
                  "
                />
              )}
            </Link>

            {/* Categories */}

            <div
              className="relative"
              ref={categoryRef}
            >
              <button
                onClick={() => setCategoryOpen(!categoryOpen)}
                className={`
                group
                flex
                items-center
                gap-2
                px-5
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
                  <span
                    className="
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
                    "
                  />
                )}
              </button>

                          {/* ==========================
                  CATEGORY DROPDOWN
              ========================== */}

              {categoryOpen && (
                <div
                  className="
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
                  "
                >
                  {/* Arrow */}

                  <div
                    className="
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
                    "
                  />

                  {/* Header */}

                  <div
                    className="
                    px-6
                    py-4
                    border-b
                    border-[#173d31]/10
                    bg-gradient-to-r
                    from-[#173d31]
                    to-[#285846]
                    "
                  >
                    <p className="text-white font-semibold text-base">
                      Browse Categories
                    </p>

                    <p className="text-white/80 text-xs mt-1">
                      Explore our natural and organic collections
                    </p>
                  </div>

                  {/* Category List */}

                  <div className="p-2">
                    {categoryLinks.map(({ href, label }) => (
                      <Link
                        key={label}
                        href={href}
                        onClick={() => {
                          requestAnimationFrame(() => {
                            setCategoryOpen(false)
                          })
                        }}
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

                        <span
                          className="
                          translate-x-0
                          opacity-0
                          transition-all
                          duration-300
                          group-hover:translate-x-1
                          group-hover:opacity-100
                          text-[#173d31]
                          "
                        >
                          →
                        </span>
                      </Link>
                    ))}
                  </div>

                  {/* Footer */}

                
                </div>
              )}
            </div>

            {/* About */}

            <Link
              href="/about"
              className={`
              group
              relative
              px-5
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
                <span
                  className="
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
                  "
                />
              )}
            </Link>
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 ml-auto">
          {/* Mobile Search */}
          {/* <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
            aria-label="Search"
          >
            <Search size={20} />
          </button> */}

<div className="relative hidden xl:block w-72 shrink-0">
  <div className="flex items-center gap-2 rounded-full border border-primary/15 bg-primary/10 px-4 py-2">
    <Search size={17} className="shrink-0 text-primary" />
    <input
      type="search"
      value={searchQuery}
      onChange={(event) => setSearchQuery(event.target.value)}
      onFocus={() => setSearchFocused(true)}
      onBlur={() => setSearchFocused(false)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setSearchQuery('')
          setSearchFocused(false)
          event.currentTarget.blur()
        }
      }}
      placeholder="Search products..."
      aria-label="Search products"
      aria-expanded={searchFocused && !!searchQuery.trim()}
      className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
    />
  </div>

  {searchFocused && searchQuery.trim() && (
    <div className="absolute right-0 top-full z-50 mt-2 max-h-96 w-96 overflow-y-auto rounded-2xl border border-border bg-white shadow-xl">
      {searchResults.length > 0 ? (
        <div className="divide-y divide-border">
          {searchResults.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                setSearchQuery('')
                setSearchFocused(false)
              }}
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
                <p className="truncate text-sm font-medium text-foreground">{product.name}</p>
                <p className="truncate text-xs text-muted-foreground">{product.description}</p>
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

          {/* Wishlist */}
          <Link
            href="/wishlist"
            className="
  p-2.5
  rounded-2xl
  hover:bg-[#173d31]/8
  transition-all
  duration-300
  relative
  group
"
            aria-label="Wishlist"
          >
            <Heart size={20} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
            <span
  className="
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
  "
>
  Wishlist
</span>
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            className="
  p-2.5
  rounded-2xl
  hover:bg-[#173d31]/8
  transition-all
  duration-300
  relative
  group
"
            aria-label="Shopping cart"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          <span
  className="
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
  "
>
  Cart
</span>
          </Link>

        </div>
      </div>

      {/* MOBILE NAVBAR */}
<div className="lg:hidden border-t border-border bg-background">

  <div className="flex items-center gap-2 overflow-x-auto px-3 py-3 scrollbar-hide">

    <Link
      href="/"
      className={`
        whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition-all
        ${
          isHomePage
            ? 'bg-primary/10 text-primary'
            : ' text-foreground'
        }
      `}
    >
      Home
    </Link>

    <Link
      href="/products"
      className={`
        whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition-all
        ${
          isProductsPage
            ? 'bg-primary/10 text-primary'
            : ' text-foreground'
        }
      `}
    >
     All Products
    </Link>


    <Link
      href="/about"
      className={`
        whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition-all
        ${
          pathname === '/about'
            ? 'bg-primary/10 text-primary'
            : ' text-foreground'
        }
      `}
    >
      About
    </Link>

  </div>
</div>
    </header>
  )
}
