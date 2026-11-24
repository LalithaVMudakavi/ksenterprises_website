
// import { NextResponse } from 'next/server'
// import { Resend } from 'resend'

// export const runtime = 'nodejs'

// const resend = new Resend(process.env.RESEND_API_KEY)

// type OrderItem = {
//   name: string
//   quantity: number
//   unit: string
//   price: number
//   total: number
// }

// type Order = {
//   id: string
//   createdAt: string
//   items: OrderItem[]
//   pricing: {
//     subtotal: number
//     shipping: number
//     tax: number
//     total: number
//   }
//   customer: {
//     name: string
//     email: string
//     phone: string
//   }
//   address: {
//     street: string
//     city: string
//     state: string
//     pincode: string
//   }
//   shippingMethod: string
//   paymentMethod: string
// }

// const money = (amount: number) =>
//   `₹${amount.toLocaleString('en-IN')}`

// async function sendEmail(
//   to: string,
//   subject: string,
//   text: string
// ) {
//   const { data, error } = await resend.emails.send({
//     from: process.env.EMAIL_FROM!,
//     to,
//     subject,
//     text,
    
//   })

//   if (error) {
//     throw new Error(error.message)
//   }

//   return data
// }

// export async function POST(req: Request) {
//   try {
//     if (
//       !process.env.RESEND_API_KEY ||
//       !process.env.EMAIL_FROM ||
//       !process.env.OWNER_EMAIL
//     ) {
//       return NextResponse.json(
//         { success: false, message: 'Email configuration is incomplete.' },
//         { status: 500 }
//       )
//     }

//     const order = (await req.json()) as Order

//     if (
//       !order ||
//       typeof order.id !== 'string' ||
//       !order.customer ||
//       typeof order.customer.name !== 'string' ||
//       typeof order.customer.email !== 'string' ||
//       !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(order.customer.email) ||
//       !Array.isArray(order.items) ||
//       order.items.length === 0 ||
//       !order.pricing ||
//       !Number.isFinite(order.pricing.total) ||
//       !order.address
//     ) {
//       return NextResponse.json(
//         { success: false, message: 'Invalid order details.' },
//         { status: 400 }
//       )
//     }

//     const itemLines = order.items.map((item, index) => {
//       return [
//         `${index + 1}. ${item.name}`,
//         `   Quantity: ${item.quantity}`,
//         `   Unit: ${item.unit}`,
//         `   Unit price: ${money(item.price)}`,
//         `   Item total: ${money(item.total)}`,
//       ].join('\n')
//     }).join('\n\n')

//     const customerEmail = `
// Hello ${order.customer.name},

// Thank you for shopping with K S Enterprises!

// Your order has been placed successfully.

// ORDER DETAILS
// Order ID: ${order.id}
// Order date: ${new Date(order.createdAt).toLocaleString('en-IN')}

// ITEMS
// ${itemLines}

// PAYMENT SUMMARY
// Subtotal: ${money(order.pricing.subtotal)}
// Shipping: ${money(order.pricing.shipping)}
// Total: ${money(order.pricing.total)}

// DELIVERY ADDRESS
// ${order.address.street}
// ${order.address.city}, ${order.address.state}
// Pincode: ${order.address.pincode}

// Payment method: ${order.paymentMethod}
// Shipping method: ${order.shippingMethod}

// Thank you for choosing K S Enterprises!
// `

//     const ownerEmail = `
// NEW ORDER RECEIVED - K S ENTERPRISES

// Order ID: ${order.id}
// Order date: ${new Date(order.createdAt).toLocaleString('en-IN')}

// CUSTOMER DETAILS
// Name: ${order.customer.name}
// Email: ${order.customer.email}
// Phone: ${order.customer.phone}

// DELIVERY ADDRESS
// ${order.address.street}
// ${order.address.city}, ${order.address.state}
// Pincode: ${order.address.pincode}

// ORDER ITEMS
// ${itemLines}

// PAYMENT SUMMARY
// Subtotal: ${money(order.pricing.subtotal)}
// Shipping: ${money(order.pricing.shipping)}
// Tax: ${money(order.pricing.tax)}
// Grand Total: ${money(order.pricing.total)}

// Payment method: ${order.paymentMethod}
// Shipping method: ${order.shippingMethod}

// Please process this order.
// `

//     // Attempt each email independently.
//     const results = await Promise.allSettled([
//       sendEmail(
//         order.customer.email,
//         `Order confirmation - ${order.id}`,
//         customerEmail
//       ),
//       sendEmail(
//         process.env.OWNER_EMAIL!,
//         `New order received - ${order.id}`,
//         ownerEmail
//       ),
//     ])

//     const notifications = {
//       customer: results[0].status === 'fulfilled' ? 'sent' : 'failed',
//       owner: results[1].status === 'fulfilled' ? 'sent' : 'failed',
//     }

//     results.forEach((result, index) => {
//       if (result.status === 'rejected') {
//         console.error(
//           `Order email failed for ${index === 0 ? 'customer' : 'owner'}:`,
//           result.reason
//         )
//       }
//     })

//     return NextResponse.json({
//       success: true,
//       message: 'Email notification attempts completed.',
//       notifications,
//     })
//   } catch (error) {
//     console.error('Order email API error:', error)

//     return NextResponse.json(git add .
//       { success: false, message: 'Unable to send order emails.' },
//       { status: 500 }
//     )
//   }
// }
