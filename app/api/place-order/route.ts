import { NextResponse } from 'next/server'
import twilio from 'twilio'

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID!,
  process.env.TWILIO_AUTH_TOKEN!
)

export async function POST(req: Request) {
  try {
    const order = await req.json()

    console.log('========== NEW ORDER ==========')
    console.log(order)
    console.log('===============================')

    const customerPhone = `whatsapp:+91${order.customer.phone
      .replace(/\D/g, '')
      .slice(-10)}`

    // -----------------------------
    // Customer Message
    // -----------------------------
    const customerMessage = `🛍️ *K S ENTERPRISES*

━━━━━━━━━━━━━━━━━━━━

Hello *${order.customer.name}* 👋

Thank you for shopping with *K S Enterprises*.

✅ *Your order has been placed successfully.*

━━━━━━━━━━━━━━━━━━━━

📦 *Order Details*

🆔 Order ID
${order.id}

💰 Total Amount
₹${order.pricing.total}

💳 Payment Method
${order.paymentMethod}

🚚 Shipping
${order.shippingMethod}

━━━━━━━━━━━━━━━━━━━━

⏳ *What's Next?*

• Your order is being processed.
• We will notify you when it is packed.
• Another update will be sent once it is shipped.

━━━━━━━━━━━━━━━━━━━━

Need any assistance?

📞 +91 7795280458
📧 support@ksenterprises.com
🌐 https://ksenterprises.com

━━━━━━━━━━━━━━━━━━━━

🙏 Thank you for choosing
*K S Enterprises*

We look forward to serving you again! 🌿`

    // -----------------------------
    // Order Items
    // -----------------------------
    const orderItems = order.items
      .map(
        (item: any, index: number) =>

`${index + 1}. *${item.name}*
   • Quantity : ${item.quantity}
   • Size : ${item.unit}
   • Price : ₹${item.price}
   • Total : ₹${item.total}`
      )
      .join('\n\n')

    // -----------------------------
    // Admin Message
    // -----------------------------
    const adminMessage = `🚨 *NEW ORDER RECEIVED*

━━━━━━━━━━━━━━━━━━━━

🆔 *Order ID*
${order.id}

📅 *Order Date*
${new Date(order.createdAt).toLocaleString('en-IN')}

━━━━━━━━━━━━━━━━━━━━

👤 *CUSTOMER DETAILS*

Name
${order.customer.name}

Phone
${order.customer.phone}

Email
${order.customer.email}

━━━━━━━━━━━━━━━━━━━━

📍 *DELIVERY ADDRESS*

${order.address.street}

${order.address.city}

${order.address.state}

${order.address.pincode}

━━━━━━━━━━━━━━━━━━━━

🛒 *ORDER ITEMS*

${orderItems}

━━━━━━━━━━━━━━━━━━━━

💰 *PAYMENT SUMMARY*

Subtotal : ₹${order.pricing.subtotal}

Shipping : ₹${order.pricing.shipping}

Tax : ₹${order.pricing.tax}

━━━━━━━━━━━━━━━━━━━━

💵 *Grand Total*
₹${order.pricing.total}

━━━━━━━━━━━━━━━━━━━━

🚚 Shipping Method

${order.shippingMethod}

💳 Payment Method

${order.paymentMethod}

━━━━━━━━━━━━━━━━━━━━

⚡ Please process this order as soon as possible.`

    // -----------------------------
    // Send Customer Message
    // -----------------------------
    await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_NUMBER!,
      to: customerPhone,
      body: customerMessage,
    })

    // -----------------------------
    // Send Admin Message
    // -----------------------------
    await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_NUMBER!,
      to: process.env.ADMIN_PHONE!,
      body: adminMessage,
    })

    return NextResponse.json({
      success: true,
      message: 'WhatsApp notifications sent successfully.',
    })
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      {
        success: false,
        message: 'Unable to process order.',
      },
      { status: 500 }
    )
  }
}