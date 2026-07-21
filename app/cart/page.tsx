'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Trash2, Minus, Plus, ChevronRight } from 'lucide-react'
import { useCart } from '@/lib/context'

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart()
  const [promoCode, setPromoCode] = useState('')

  const subtotal = cartTotal
  const shipping = subtotal > 1000 ? 0 : 100
  const tax = Math.round(subtotal * 0.05) // 5% tax
  const total = subtotal + shipping + tax

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-5xl mb-4">🛒</div>
        <h1 className="text-3xl font-bold text-foreground mb-4">Your cart is empty</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Start adding some organic health products to your cart!
        </p>
        <Link
          href="/products"
          className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
     <div>
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
            {/* Cart header */}
            <div className="hidden md:grid grid-cols-[1.5fr_120px_140px_120px_50px] gap-4 px-6 py-5 bg-black/5 border-b border-border text-sm font-bold text-foreground">
              <div>Product</div>
              <div>Price</div>
              <div>Quantity</div>
              <div>Total</div>
              <div></div>
            </div>

            {/* Cart items */}
            <div className="divide-y divide-border">
              {cartItems.map((item) => (
                <div key={item.id}
                className="px-5 sm:px-6 py-6 transition-all">
                 <div className="grid grid-cols-1 md:grid-cols-[1.5fr_120px_140px_120px_50px] gap-5 items-center">
                    {/* Product info */}
                    <div className="flex gap-4 md:col-span-1">
                      <div className="w-20 h-20 bg-white border border-border rounded-2xl overflow-hidden shrink-0 p-2 shadow-sm">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={60}
                          height={60}
                          className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/products/${item.id}`}
                          className="font-bold text-base text-foreground hover:text-primary line-clamp-2 transition-colors"
                        >
                          {item.name}
                        </Link>
                       <p className="text-xs text-primary font-semibold mt-2 uppercase tracking-wide">
  {item.selectedVariant?.unit ||
    item.variants?.[0]?.unit}
</p>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-lg font-medium text-foreground">
                      ₹{item.selectedVariant?.price ||item.variants?.[0]?.price || 0}
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center border border-border rounded-2xl overflow-hidden w-fit bg-background shadow-sm">
                      <button
                        onClick={() => updateQuantity(item.id, item.cartQuantity - 1)}
                       className="h-9 w-9 flex items-center justify-center hover:bg-secondary transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-9 text-center font-bold text-foreground">
                        {item.cartQuantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.cartQuantity + 1)}
                        className="h-9 w-9 flex items-center justify-center hover:bg-secondary transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    {/* Total */}
                    <div className="text-lg font-black text-primary">
                     ₹{(item.selectedVariant?.price || item.variants?.[0]?.price || 0) * item.cartQuantity}
                    </div>

                    {/* Remove button */}
                    <div className="flex justify-end">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="h-10 w-10 flex items-center justify-center hover:bg-destructive/10 rounded-xl transition-colors text-destructive"
                        aria-label="Remove from cart"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart footer actions */}
            <div className="border-t border-border px-6 py-5 flex flex-col sm:flex-row gap-4 justify-between bg-gray-50">
              <Link
                href="/products"
                className="h-11 px-6 border border-border rounded-2xl font-semibold hover:bg-gray-200 transition-all text-center flex items-center justify-center"
              >
                Continue Shopping
              </Link>
              <button
                onClick={() => clearCart()}
                className="h-10 px-5 text-destructive border border-border rounded-2xl font-semibold hover:bg-destructive/5 transition-all"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-3xl p-6 sticky top-24 shadow-sm">
            <h2 className="text-2xl font-black text-foreground mb-6">Order Summary</h2>

            {/* Promo code */}
            {/* <div className="mb-6 pb-6 border-b border-border">
              <label className="block text-sm font-semibold text-foreground mb-2">
                Promo Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground text-sm"
                />
                <button className="px-4 py-2 bg-muted text-foreground rounded-lg font-semibold hover:bg-muted/80 transition-colors text-sm">
                  Apply
                </button>
              </div>
            </div> */}

            {/* Price breakdown */}
            <div className="space-y-3 mb-6 pb-6 border-b border-border">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground font-semibold">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax (5%)</span>
                <span className="text-foreground font-semibold">₹{tax}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-foreground font-semibold">
                  {shipping === 0 ? (
                    <span className="text-primary">Free</span>
                  ) : (
                    `₹${shipping}`
                  )}
                </span>
              </div>
              {shipping === 0 && (
                <p className="text-xs text-primary font-semibold">✓ Free shipping unlocked!</p>
              )}
            </div>

            {/* Total */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-1">
                <span className="text-lg font-bold text-foreground">Total</span>
                <span className="text-2xl font-bold text-primary">₹{total}</span>
              </div>
              <p className="text-xs text-muted-foreground">Including all taxes</p>
            </div>

            {/* Checkout button */}
            <Link
              href="/checkout"
              className="w-full h-11 rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl mb-3"
            >
              Proceed to Checkout
              <ChevronRight size={20} />
            </Link>

            {/* Trust badges */}
            <div className="space-y-2 text-xs text-muted-foreground text-center">
              <p>✓ Secure checkout with SSL encryption</p>
              <p>✓ 100% organic, chemical-free guarantee</p>
              <p>✓ Money-back guarantee if not satisfied</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
