'use client'

import Link from 'next/link'
import { Heart, ShoppingCart } from 'lucide-react'
import { useWishlist } from '@/lib/context'
import { ProductCard } from '@/components/product-card'

export default function WishlistPage() {
  const { wishlist } = useWishlist()

  if (wishlist.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-5xl mb-4">❤️</div>
        <h1 className="text-3xl font-bold text-foreground mb-4">Your wishlist is empty</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Add products to your wishlist to save them for later!
        </p>
        <Link
          href="/products"
          className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-4">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-1">My Wishlist <span>({wishlist.length})</span></h1>
        {/* <p className="text-lg text-muted-foreground">
          {wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved
        </p> */}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlist.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          href="/products"
          className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}
