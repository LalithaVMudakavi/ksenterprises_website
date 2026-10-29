'use client'

import React, { useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronRight, Lock, Truck, Home, CreditCard } from 'lucide-react'
import { useCart } from '@/lib/context'

type Step = 'address' | 'shipping' | 'payment' | 'confirmation'

type OrderItem = {
  name: string
  quantity: number
  unit: string
  price: number
  total: number
}

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart()
  const [step, setStep] = useState<Step>('address')
  const steps: Step[] = ['address', 'shipping', 'payment', 'confirmation']
  const [orderItems, setOrderItems] = useState<OrderItem[]>([])
  const [orderSummary, setOrderSummary] = useState({
  subtotal: 0,
  shipping: 0,
  tax: 0,
  total: 0,
})
const [orderNumber, setOrderNumber] = useState('')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    shippingMethod: 'standard-delivery',
    paymentMethod: 'cash on delivery',
  })

  const subtotal = cartTotal
  const shipping = useMemo(() => (subtotal > 1000 ? 0 : 100), [subtotal])
  const total = subtotal + shipping

  const stepOrder: Step[] = ['address', 'shipping', 'payment', 'confirmation']


const isStepAccessible = (target: Step) => {
  const currentIndex = stepOrder.indexOf(step)
  const targetIndex = stepOrder.indexOf(target)

  return targetIndex <= currentIndex
}

const [isSubmitting, setIsSubmitting] = useState(false)
const submissionInProgress = useRef(false)


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validateAddress = () => {
  if (
  !formData.firstName ||
  !formData.email ||
  !formData.phone ||
  !formData.address ||
  !formData.city ||
  !formData.pincode
) {
  alert('Please fill all required fields')
  return false
}
  const city = formData.city.trim().toLowerCase()
  if (city !== 'bangalore' && city !== 'bengaluru') {
    alert('We currently deliver only within Bangalore/Bengaluru.')
    return false
  }
  return true
}

const buildWhatsAppMessage = (order: any) => {
  const date = new Date(order.createdAt).toLocaleDateString('en-IN')

  const itemsText = order.items
    .map(
      (item: any, index: number) => `
${index + 1}. ${item.name}
--------------------------------------
Quantity       : ${item.quantity}
Unit Price     : ₹${item.price}
Total           : ₹${item.total}
`
    )
    .join('\n')

  return `
======================================
         NEW ORDER RECEIVED
======================================

ORDER INFORMATION
--------------------------------------
Order ID       : ${order.id}
Order Date     : ${date}

CUSTOMER INFORMATION
--------------------------------------
Customer Name  : ${order.customer.name}
Phone Number   : ${order.customer.phone}
Email Address  : ${order.customer.email}

DELIVERY ADDRESS
--------------------------------------
${order.address.street}

${order.address.city}, ${order.address.state}
Pincode        : ${order.address.pincode}

SHIPPING METHOD
--------------------------------------
${order.shippingMethod}

PAYMENT METHOD
--------------------------------------
${order.paymentMethod}

ORDER ITEMS
======================================
${itemsText}

PAYMENT SUMMARY
--------------------------------------
Subtotal       : ₹${order.pricing.subtotal}
Shipping       : ₹${order.pricing.shipping}
Grand Total    : ₹${order.pricing.total}

======================================
Please prepare and process this order.
======================================
`
}


const handlePlaceOrder = async () => {
  if (submissionInProgress.current) return
  if (!validateAddress()) return

  if (cartItems.length === 0) {
    alert('Your cart is empty.')
    return
  }

  submissionInProgress.current = true
  setIsSubmitting(true)

  try {
    const snapshotItems: OrderItem[] = cartItems.map((item) => {
      const price =
        item.selectedVariant?.price ??
        item.variants?.[0]?.price ??
        0

      const unit =
        item.selectedVariant?.unit ??
        item.variants?.[0]?.unit ??
        ''

      return {
        name: item.name,
        quantity: item.cartQuantity,
        unit,
        price,
        total: price * item.cartQuantity,
      }
    })

    const snapshotSummary = {
      subtotal,
      shipping,
      tax: 0,
      total,
    }

    const newOrderId = `ORD${Date.now()}`
    const createdAt = new Date().toISOString()

    const newOrder = {
      id: newOrderId,
      createdAt,
      items: snapshotItems,
      pricing: snapshotSummary,
      customer: {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
      },
      address: {
        street: formData.address.trim(),
        city: formData.city.trim(),
        state: formData.state.trim(),
        pincode: formData.pincode.trim(),
      },
      shippingMethod: formData.shippingMethod,
      paymentMethod: formData.paymentMethod,
    }

    // Save the order before attempting notifications.
    const storedOrders = JSON.parse(
      localStorage.getItem('orders') || '[]'
    )

    if (!Array.isArray(storedOrders)) {
      throw new Error('Stored orders data is invalid.')
    }

    localStorage.setItem(
      'orders',
      JSON.stringify([newOrder, ...storedOrders])
    )

    // Show confirmation independently of WhatsApp delivery.
    setOrderNumber(newOrderId)
    setOrderItems(snapshotItems)
    setOrderSummary(snapshotSummary)
    clearCart()
    setStep('confirmation')

    // Notifications are best-effort; they must not undo checkout.
    try {
      const response = await fetch('/api/place-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newOrder),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        console.error('Order notification API failed:', result)
      } else if (
        result.notifications &&
        Object.values(result.notifications).some(
          (status) => status !== 'sent'
        )
      ) {
        console.warn('One or more WhatsApp notifications failed:', result)
      }
    } catch (notificationError) {
      console.error(
        'WhatsApp notification request failed:',
        notificationError
      )
    }
  } catch (error) {
    console.error('Unable to save order locally:', error)
    alert('Unable to save your order in this browser.')
  } finally {
    submissionInProgress.current = false
    setIsSubmitting(false)
  }
}

  if (cartItems.length === 0 && step !== 'confirmation') {
    return (
      <div className="text-center py-16">
        <h1 className="text-3xl font-bold text-foreground mb-4">Your cart is empty</h1>
        <Link
          href="/products"
          className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  if (step === 'confirmation') {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center animate-scale-in">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <div className="text-3xl">✓</div>
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-4">Order Confirmed!</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Thank you for your purchase. You will receive an whatsapp confirmation shortly.
        </p>
        <div className="bg-card border border-border rounded-xl p-8 mb-8 text-left">
          <p className="text-sm text-muted-foreground mb-4">Order Number:</p>
          <p className="text-2xl font-bold text-primary mb-8">#{orderNumber}</p>
          <div className="space-y-4 pb-8 border-b border-border">
            {/* {orderItems.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <span className="text-foreground">{item.name} x {item.cartQuantity}</span>
                <span className="font-semibold text-foreground">₹{item.price * item.cartQuantity}</span>
              </div>
            ))} */}

            {orderItems.map((item, index) => (
  <div key={index} className="flex justify-between items-center">
    <span className="text-foreground">
      {item.name}({item.unit})x{item.quantity}
    </span>
    <span className="font-semibold text-foreground">
      ₹{item.total}
    </span>
  </div>
))}

          </div>
          <div className="space-y-3 mt-8">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold">₹{orderSummary.subtotal}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span className="font-semibold"> {orderSummary.shipping === 0 ? 'Free' : `₹${orderSummary.shipping}`}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-3 mt-3">
              <span className="font-bold text-foreground">Total</span>
              <span className="text-2xl font-bold text-primary">₹{orderSummary.total}</span>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <Link
            href="/products"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90"
          >
            Continue Shopping
          </Link>
          <p className="text-sm text-muted-foreground">
            You can track your order in your account
          </p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Checkout</h1>

      {/* Progress Steps */}
      <div className="mb-12 flex gap-4 md:gap-8">
       {steps.map((s, idx) => (
          <React.Fragment key={s}>
            <button
              onClick={() => isStepAccessible(s) && setStep(s)}
              className={`flex items-center gap-2 pb-2 transition-colors ${
  step === s
    ? 'border-b-2 border-primary text-primary font-bold'
    : isStepAccessible(s)
    ? 'text-foreground cursor-pointer'
    : 'text-muted-foreground opacity-50 cursor-not-allowed'
}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  step === s
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-foreground'
                }`}
              >
                {idx + 1}
              </div>
              <span className="hidden sm:inline capitalize">{s}</span>
            </button>
            {idx < 2 && <ChevronRight className="text-muted-foreground mt-2" size={20} />}
          </React.Fragment>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Address Step */}
          {step === 'address' && (
            <div className="card-base p-8 space-y-6 animate-slide-in-up">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <Home size={24} />
                  Delivery Address
                </h2>
              </div>

              <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
                Delivery is currently available only within Bangalore/Bengaluru.
                Please enter Bangalore or Bengaluru as your city.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name*"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary outline-none"
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="email"
                  name="email"
                  placeholder="Email*"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary outline-none"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number*"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary outline-none"
                />
              </div>

              <input
                type="text"
                name="address"
                placeholder="Street Address*"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary outline-none"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  name="city"
                  placeholder="City (Bengaluru only)*"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                  className="px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary outline-none"
                />
                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary outline-none"
                />
                <input
                  type="text"
                  name="pincode"
                  placeholder="Pincode*"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  className="px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary outline-none"
                />
              </div>

              <button
                onClick={() => {
                if (validateAddress()) setStep('shipping')
                }}
                className="w-full btn-base bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center gap-2"
              >
                Continue to Shipping
                <ChevronRight size={18} />
              </button>
            </div>
          )}

          {/* Shipping Step */}
          {step === 'shipping' && (
            <div className="card-base p-8 space-y-6 animate-slide-in-up">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Truck size={24} />
                Shipping Method
              </h2>

              <div className="space-y-3">
                {[
                  { id: 'standard-delivery', label: 'Standard Delivery', desc: '1 business day', price: shipping },
                ].map((option) => (
                  <label
                    key={option.id}
                    className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      formData.shippingMethod === option.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name="shippingMethod"
                      value={option.id}
                      checked={formData.shippingMethod === option.id}
                      onChange={handleInputChange}
                      className="w-5 h-5"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{option.label}</p>
                      <p className="text-sm text-muted-foreground">{option.desc}</p>
                    </div>
                    <span className="font-bold text-foreground">
                      {option.price === 0 ? 'FREE' : `₹${option.price}`}
                    </span>
                  </label>
                ))}
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => setStep('address')}
                  className="flex-1 px-6 py-3 border border-border rounded-lg font-semibold hover:bg-secondary transition-colors text-foreground"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep('payment')}
                  className="flex-1 btn-base bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center gap-2"
                >
                  Continue to Payment
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* Payment Step */}
          {step === 'payment' && (
            <div className="card-base p-8 space-y-6 animate-slide-in-up">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <CreditCard size={24} />
                Payment Method
              </h2>

              <div className="space-y-3">
                {[
                  // { id: 'card', label: 'Credit/Debit Card', icon: '💳' },
                  // { id: 'upi', label: 'UPI', icon: '📱' },
                  // { id: 'netbanking', label: 'Net Banking', icon: '🏦' },
                  { id: 'cash on delivery', label: 'Cash on Delivery', icon: '💵' },
                ].map((option) => (
                  <label
                    key={option.id}
                    className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      formData.paymentMethod === option.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={option.id}
                      checked={formData.paymentMethod === option.id}
                      onChange={handleInputChange}
                      className="w-5 h-5"
                    />
                    <span className="text-xl">{option.icon}</span>
                    <span className="font-semibold text-foreground">{option.label}</span>
                  </label>
                ))}
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => setStep('shipping')}
                  className="flex-1 px-6 py-3 border border-border rounded-lg font-semibold hover:bg-secondary transition-colors text-foreground"
                >
                  Back
                </button>
                
<button
  onClick={handlePlaceOrder}
  disabled={isSubmitting}
  className="flex-1 btn-base bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
>
  <Lock size={18} />
  {isSubmitting ? 'Placing Order...' : 'Place Order'}
</button>

              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="card-base p-6 sticky top-24 space-y-6">
            <h3 className="text-xl font-bold text-foreground">Order Summary</h3>

            {/* Items */}
            <div className="space-y-3 max-h-64 overflow-y-auto pb-4 border-b border-border">
              {/* {(step === 'confirmation' ? orderItems : cartItems).map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground line-clamp-2">
                    {item.name} x {item.cartQuantity}
                  </span>
                  <span className="font-semibold text-foreground whitespace-nowrap ml-2">
                    ₹{item.price * item.cartQuantity}
                  </span>
                </div>
              ))} */}

             {cartItems.map((item) => (
             <div key={item.id} className="flex justify-between text-sm">
             <span>{item.name}({item.selectedVariant?.unit || item.variants?.[0]?.unit}) x {item.cartQuantity}</span>
             <span>₹{( item.selectedVariant?.price || item.variants?.[0]?.price || 0 ) * item.cartQuantity}</span>
            </div>
            ))}
            </div>

            {/* Pricing */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-semibold">{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-3 mt-3">
                <span className="font-bold text-foreground">Total</span>
                <span className="text-2xl font-bold text-primary">₹{total}</span>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="space-y-2 pt-4 border-t border-border text-xs text-muted-foreground">
              <p className="flex items-center gap-2">
                <Lock size={14} />
                Secure SSL Encrypted
              </p>
              <p>✓ 100% Organic Guaranteed</p>
              <p>✓ Easy Returns & Refunds</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
