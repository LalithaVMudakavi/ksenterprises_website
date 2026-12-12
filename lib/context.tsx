'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { CartItem, Product, ProductVariant, } from './types'

interface CartContextType {
  cartItems: CartItem[]
  addToCart: (product: Product & {selectedVariant?: ProductVariant},quantity: number) => void
  // removeFromCart: (productId: string) => void
  // updateQuantity: (productId: string, quantity: number) => void

  removeFromCart: (productId: string, variantUnit: string) => void
updateQuantity: (productId: string, variantUnit: string, quantity: number) => void
  clearCart: () => void
  cartTotal: number
  cartCount: number
}

interface WishlistContextType {
  wishlist: Product[]
  wishlistCount: number 
  addToWishlist: (product: Product) => void
  removeFromWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)
const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('cart')
    if (saved) {
      setCartItems(JSON.parse(saved))
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('cart', JSON.stringify(cartItems))
    }
  }, [cartItems, isLoaded])

  const addToCart = (product: Product & {selectedVariant?: ProductVariant},quantity: number) => {
    setCartItems((prev) => {
      const existing = prev.find(
      (item) => item.id === product.id &&(item.selectedVariant?.unit || item.variants?.[0]?.unit) ===
      (product.selectedVariant?.unit || product.variants?.[0]?.unit))
      if (existing) {
        return prev.map((item) =>
          item.id === product.id &&
(
  item.selectedVariant?.unit ||
  item.variants?.[0]?.unit
) ===
(
  product.selectedVariant?.unit ||
  product.variants?.[0]?.unit
)
  ? {
      ...item,
      cartQuantity:
        item.cartQuantity +
        quantity,
    }
  : item
        )
      }
      return [...prev, { ...product, cartQuantity: quantity }]
    })
  }

  // const removeFromCart = (productId: string) => {
  //   setCartItems((prev) => prev.filter((item) => item.id !== productId))
  // }

  // const updateQuantity = (productId: string, quantity: number) => {
  //   if (quantity <= 0) {
  //     removeFromCart(productId)
  //     return
  //   }
  //   setCartItems((prev) =>
  //     prev.map((item) => (item.id === productId ? { ...item, cartQuantity: quantity } : item))
  //   )
  // }

  const removeFromCart = (productId: string, variantUnit: string) => {
  setCartItems((prev) =>
    prev.filter(
      (item) =>
        !(
          item.id === productId &&
          (item.selectedVariant?.unit ?? item.variants?.[0]?.unit ?? '') === variantUnit
        )
    )
  )
}

const updateQuantity = (
  productId: string,
  variantUnit: string,
  quantity: number
) => {
  if (quantity <= 0) {
    removeFromCart(productId, variantUnit)
    return
  }

  setCartItems((prev) =>
    prev.map((item) =>
      item.id === productId &&
      (item.selectedVariant?.unit ?? item.variants?.[0]?.unit ?? '') === variantUnit
        ? { ...item, cartQuantity: quantity }
        : item
    )
  )
}

  const clearCart = () => {
    setCartItems([])
  }

  const cartTotal = cartItems.reduce(
  (sum, item) => {

    const price =
      item.selectedVariant?.price ||
      item.variants?.[0]?.price ||
      0

    return (
      sum +
      price * item.cartQuantity
    )
  },
  0
)
  const cartCount = cartItems.reduce((sum, item) => sum + item.cartQuantity, 0)

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  )
}

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<Product[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const wishlistCount = wishlist.length

  useEffect(() => {
    const saved = localStorage.getItem('wishlist')
    if (saved) {
      setWishlist(JSON.parse(saved))
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('wishlist', JSON.stringify(wishlist))
    }
  }, [wishlist, isLoaded])

  const addToWishlist = (product: Product) => {
    setWishlist((prev) => {
      if (prev.find((item) => item.id === product.id)) {
        return prev
      }
      return [...prev, product]
    })
  }

  const removeFromWishlist = (productId: string) => {
    setWishlist((prev) => prev.filter((item) => item.id !== productId))
  }

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.id === productId)
  }

  return (
    <WishlistContext.Provider value={{ wishlist, wishlistCount, addToWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return context
}
