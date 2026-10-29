// import { NextResponse } from 'next/server'
// import twilio from 'twilio'

// const client = twilio(
//   process.env.TWILIO_ACCOUNT_SID!,
//   process.env.TWILIO_AUTH_TOKEN!
// )

// export async function POST(req: Request) {
//   try {
//     const order = await req.json()

//     console.log('========== NEW ORDER ==========')
//     console.log(order)
//     console.log('===============================')

//     const customerPhone = `whatsapp:+91${order.customer.phone
//       .replace(/\D/g, '')
//       .slice(-10)}`

//     // -----------------------------
//     // Customer Message
//     // -----------------------------
//     const customerMessage = `🛍️ *K S ENTERPRISES*

// ━━━━━━━━━━━━━━━━━━━━

// Hello *${order.customer.name}* 👋

// Thank you for shopping with *K S Enterprises*.

// ✅ *Your order has been placed successfully.*

// ━━━━━━━━━━━━━━━━━━━━

// 📦 *Order Details*

// 🆔 Order ID
// ${order.id}

// 💰 Total Amount
// ₹${order.pricing.total}

// 💳 Payment Method
// ${order.paymentMethod}

// 🚚 Shipping
// ${order.shippingMethod}

// ━━━━━━━━━━━━━━━━━━━━

// ⏳ *What's Next?*

// • Your order is being processed.
// • We will notify you when it is packed.
// • Another update will be sent once it is shipped.

// ━━━━━━━━━━━━━━━━━━━━

// Need any assistance?

// 📞 +91 7795280458
// 📧 support@ksenterprises.com
// 🌐 https://ksenterprises.com

// ━━━━━━━━━━━━━━━━━━━━

// 🙏 Thank you for choosing
// *K S Enterprises*

// We look forward to serving you again! 🌿`

//     // -----------------------------
//     // Order Items
//     // -----------------------------
//     const orderItems = order.items
//       .map(
//         (item: any, index: number) =>

// `${index + 1}. *${item.name}*
//    • Quantity : ${item.quantity}
//    • Size : ${item.unit}
//    • Price : ₹${item.price}
//    • Total : ₹${item.total}`
//       )
//       .join('\n\n')

//     // -----------------------------
//     // Admin Message
//     // -----------------------------
//     const adminMessage = `🚨 *NEW ORDER RECEIVED*

// ━━━━━━━━━━━━━━━━━━━━

// 🆔 *Order ID*
// ${order.id}

// 📅 *Order Date*
// ${new Date(order.createdAt).toLocaleString('en-IN')}

// ━━━━━━━━━━━━━━━━━━━━

// 👤 *CUSTOMER DETAILS*

// Name
// ${order.customer.name}

// Phone
// ${order.customer.phone}

// Email
// ${order.customer.email}

// ━━━━━━━━━━━━━━━━━━━━

// 📍 *DELIVERY ADDRESS*

// ${order.address.street}

// ${order.address.city}

// ${order.address.state}

// ${order.address.pincode}

// ━━━━━━━━━━━━━━━━━━━━

// 🛒 *ORDER ITEMS*

// ${orderItems}

// ━━━━━━━━━━━━━━━━━━━━

// 💰 *PAYMENT SUMMARY*

// Subtotal : ₹${order.pricing.subtotal}

// Shipping : ₹${order.pricing.shipping}

// Tax : ₹${order.pricing.tax}

// ━━━━━━━━━━━━━━━━━━━━

// 💵 *Grand Total*
// ₹${order.pricing.total}

// ━━━━━━━━━━━━━━━━━━━━

// 🚚 Shipping Method

// ${order.shippingMethod}

// 💳 Payment Method

// ${order.paymentMethod}

// ━━━━━━━━━━━━━━━━━━━━

// ⚡ Please process this order as soon as possible.`

// // -----------------------------
// // Send Customer WhatsApp Message
// // -----------------------------
// await client.messages.create({
//   from: process.env.TWILIO_WHATSAPP_FROM!,
//   to: customerPhone,
//   body: customerMessage,
// })

// // -----------------------------
// // Send Admin WhatsApp Message
// // -----------------------------
// await client.messages.create({
//   from: process.env.TWILIO_WHATSAPP_FROM!,
//   to: process.env.TWILIO_WHATSAPP_TO!,
//   body: adminMessage,
// })

//     return NextResponse.json({
//       success: true,
//       message: 'WhatsApp notifications sent successfully.',
//     })
//   } catch (error) {
//     console.error(error)

//     return NextResponse.json(
//       {
//         success: false,
//         message: 'Unable to process order.',
//       },
//       { status: 500 }
//     )
//   }
// }



import { NextResponse } from 'next/server'
import twilio from 'twilio'

export const runtime = 'nodejs'

function normalizeCustomerPhone(phone: unknown): string {
  if (typeof phone !== 'string') {
    throw new Error('Customer phone number is missing.')
  }

  const digits = phone.replace(/\D/g, '')

  // Accept an Indian 10-digit number or a number with India's 91 prefix.
  if (/^[6-9]\d{9}$/.test(digits)) {
    return `whatsapp:+91${digits}`
  }

  if (/^91[6-9]\d{9}$/.test(digits)) {
    return `whatsapp:+${digits}`
  }

  throw new Error('Enter a valid Indian mobile number.')
}

export async function POST(req: Request) {
  try {
    const order = await req.json()

    if (
      !order ||
      typeof order.id !== 'string' ||
      typeof order.createdAt !== 'string' ||
      !order.customer ||
      typeof order.customer.name !== 'string' ||
      typeof order.customer.email !== 'string' ||
      !Array.isArray(order.items) ||
      order.items.length === 0 ||
      !order.pricing ||
      !Number.isFinite(order.pricing.total) ||
      !order.address
    ) {
      return NextResponse.json(
        { success: false, message: 'Invalid order data.' },
        { status: 400 }
      )
    }

    const requiredEnv = [
      'TWILIO_ACCOUNT_SID',
      'TWILIO_AUTH_TOKEN',
      'TWILIO_WHATSAPP_FROM',
      'TWILIO_WHATSAPP_TO',
    ]

    const missing = requiredEnv.filter(
      (key) => !process.env[key]
    )

    if (missing.length > 0) {
      console.error('Missing Twilio environment configuration:', missing)

      return NextResponse.json(
        {
          success: false,
          message: 'WhatsApp notification configuration is incomplete.',
        },
        { status: 500 }
      )
    }

    const customerPhone = normalizeCustomerPhone(order.customer.phone)
    const ownerPhone = process.env.TWILIO_WHATSAPP_TO!

    if (!ownerPhone.startsWith('whatsapp:+')) {
      return NextResponse.json(
        {
          success: false,
          message: 'Owner WhatsApp number must use whatsapp:+countrycode format.',
        },
        { status: 500 }
      )
    }

    const client = twilio(
      process.env.TWILIO_ACCOUNT_SID!,
      process.env.TWILIO_AUTH_TOKEN!
    )

    const orderItems = order.items
      .map((item: {
        name: string
        quantity: number
        unit: string
        price: number
        total: number
      }, index: number) => {
        return `${index + 1}. *${item.name}*
• Quantity: ${item.quantity}
• Size: ${item.unit}
• Price: ₹${item.price}
• Total: ₹${item.total}`
      })
      .join('\n\n')

    const customerMessage = `🛍️ *K S ENTERPRISES*

Hello *${order.customer.name}*,

Thank you for shopping with us!

✅ Your order has been placed.

*Order ID:* ${order.id}
*Total:* ₹${order.pricing.total}
*Payment:* ${order.paymentMethod}
*Shipping:* ${order.shippingMethod}

We will update you as your order is processed.

Thank you for choosing K S Enterprises! 🌿`

    const adminMessage = `🚨 *NEW ORDER RECEIVED*

*Order ID:* ${order.id}
*Order Date:* ${new Date(order.createdAt).toLocaleString('en-IN')}

*CUSTOMER*
Name: ${order.customer.name}
Phone: ${order.customer.phone}
Email: ${order.customer.email}

*DELIVERY ADDRESS*
${order.address.street}
${order.address.city}, ${order.address.state}
Pincode: ${order.address.pincode}

*ITEMS*
${orderItems}

*PAYMENT SUMMARY*
Subtotal: ₹${order.pricing.subtotal}
Shipping: ₹${order.pricing.shipping}
Total: ₹${order.pricing.total}

Payment method: ${order.paymentMethod}
Shipping method: ${order.shippingMethod}

Please process this order.`

    // Attempt both sends independently.
    const results = await Promise.allSettled([
      client.messages.create({
        from: process.env.TWILIO_WHATSAPP_FROM!,
        to: customerPhone,
        body: customerMessage,
      }),
      client.messages.create({
        from: process.env.TWILIO_WHATSAPP_FROM!,
        to: ownerPhone,
        body: adminMessage,
      }),
    ])

    const notifications = {
      customer: results[0].status === 'fulfilled' ? 'sent' : 'failed',
      owner: results[1].status === 'fulfilled' ? 'sent' : 'failed',
    }

    // Log failure reasons on the server, without logging customer/order data.
    results.forEach((result, index) => {
      if (result.status === 'rejected') {
        console.error(
          `WhatsApp send failed for ${index === 0 ? 'customer' : 'owner'}:`,
          result.reason
        )
      }
    })

    return NextResponse.json({
      success: true,
      message: 'Order notification attempts completed.',
      notifications,
    })
  } catch (error) {
    console.error('Order notification route error:', error)

    return NextResponse.json(
      {
        success: false,
        message: 'Unable to process WhatsApp notifications.',
      },
      { status: 500 }
    )
  }
}
