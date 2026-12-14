

// import { NextResponse } from 'next/server'
// import twilio from 'twilio'

// export const runtime = 'nodejs'

// // Normalize Indian customer phone numbers.
// function normalizeCustomerPhone(phone: unknown): string {
//   if (typeof phone !== 'string' || !phone.trim()) {
//     throw new Error('Customer phone number is missing.')
//   }

//   const digits = phone.replace(/\D/g, '')
//   let mobile = ''

//   if (/^[6-9]\d{9}$/.test(digits)) {
//     mobile = digits
//   } else if (/^91[6-9]\d{9}$/.test(digits)) {
//     mobile = digits.slice(2)
//   } else if (/^0[6-9]\d{9}$/.test(digits)) {
//     mobile = digits.slice(1)
//   } else if (/^0091[6-9]\d{9}$/.test(digits)) {
//     mobile = digits.slice(4)
//   } else {
//     throw new Error(
//       `Invalid Indian mobile number. Received ${digits.length} digits.`
//     )
//   }

//   return `whatsapp:+91${mobile}`
// }

// // Validate WhatsApp numbers in Twilio format.
// function validateWhatsAppNumber(
//   phone: string,
//   label: string
// ): string {
//   const normalized = phone.trim()

//   if (!/^whatsapp:\+\d{8,15}$/.test(normalized)) {
//     throw new Error(
//       `Invalid ${label} WhatsApp number. Use whatsapp:+countrycode format.`
//     )
//   }

//   return normalized
// }

// export async function POST(req: Request) {
//   try {
//     const order = await req.json()

//     // Validate order data.
//     if (
//       !order ||
//       typeof order.id !== 'string' ||
//       typeof order.createdAt !== 'string' ||
//       !order.customer ||
//       typeof order.customer.name !== 'string' ||
//       typeof order.customer.email !== 'string' ||
//       !Array.isArray(order.items) ||
//       order.items.length === 0 ||
//       !order.pricing ||
//       !Number.isFinite(Number(order.pricing.total)) ||
//       !order.address
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: 'Invalid order data.',
//         },
//         { status: 400 }
//       )
//     }

//     // Check required Twilio environment variables.
//     const requiredEnv = [
//       'TWILIO_ACCOUNT_SID',
//       'TWILIO_AUTH_TOKEN',
//       'TWILIO_WHATSAPP_FROM',
//       'TWILIO_WHATSAPP_TO',
//     ]

//     const missing = requiredEnv.filter(
//       (key) => !process.env[key]?.trim()
//     )

//     if (missing.length > 0) {
//       console.error(
//         'Missing Twilio environment variables:',
//         missing
//       )

//       return NextResponse.json(
//         {
//           success: false,
//           message: 'Twilio configuration is incomplete.',
//         },
//         { status: 500 }
//       )
//     }

//     // Validate sender and owner WhatsApp numbers.
//     const sender = validateWhatsAppNumber(
//       process.env.TWILIO_WHATSAPP_FROM!,
//       'Twilio sender'
//     )

//     const ownerPhone = validateWhatsAppNumber(
//       process.env.TWILIO_WHATSAPP_TO!,
//       'owner'
//     )

//     // Create Twilio client.
//     const client = twilio(
//       process.env.TWILIO_ACCOUNT_SID!,
//       process.env.TWILIO_AUTH_TOKEN!
//     )

//     // Prepare order items.
//     const orderItems = order.items
//       .map(
//         (item: any, index: number) =>
//           `${index + 1}. ${item.name}
// Quantity: ${item.quantity}
// Unit: ${item.unit || 'N/A'}
// Price: ₹${item.price}
// Total: ₹${item.total}`
//       )
//       .join('\n\n')

//     // Customer WhatsApp message.
//     const customerMessage = `🛍️ *K S ENTERPRISES*

// Hello *${order.customer.name}*,

// Thank you for shopping with us!

// ✅ *Your order has been placed successfully.*

// 📦 *Order Details*

// Order ID: ${order.id}

// Total Amount: ₹${order.pricing.total}

// Payment Method: ${order.paymentMethod || 'Not specified'}

// Shipping: ${order.shippingMethod || 'Standard Delivery'}

// We will notify you when your order is processed and shipped.

// Thank you for choosing K S Enterprises! 🌿

// Need assistance?

// 📞 +91 7795280458
// 📧 support@ksenterprises.com
// 🌐 https://ksenterprises.com`

//     // Owner WhatsApp message.
//     const adminMessage = `🚨 *NEW ORDER RECEIVED*

// ━━━━━━━━━━━━━━━━━━

// *ORDER INFORMATION*

// Order ID: ${order.id}

// Order Date: ${new Date(order.createdAt).toLocaleString('en-IN')}

// ━━━━━━━━━━━━━━━━━━

// *CUSTOMER DETAILS*

// Name: ${order.customer.name}

// Phone: ${order.customer.phone}

// Email: ${order.customer.email}

// ━━━━━━━━━━━━━━━━━━

// *DELIVERY ADDRESS*

// ${order.address.street}

// ${order.address.city}, ${order.address.state}

// Pincode: ${order.address.pincode}

// ━━━━━━━━━━━━━━━━━━

// *ORDER ITEMS*

// ${orderItems}

// ━━━━━━━━━━━━━━━━━━

// *PAYMENT SUMMARY*

// Subtotal: ₹${order.pricing.subtotal}

// Shipping: ₹${order.pricing.shipping}

// Tax: ₹${order.pricing.tax ?? 0}

// Grand Total: ₹${order.pricing.total}

// Payment Method: ${order.paymentMethod || 'Not specified'}

// Shipping Method: ${order.shippingMethod || 'Standard Delivery'}

// ━━━━━━━━━━━━━━━━━━

// Please process this order as soon as possible.`

//     // Send a WhatsApp message through Twilio Sandbox.
//     // This testing version does not use Content SID.
   

// async function sendWhatsApp(to: string) {
//   const accountSid = process.env.TWILIO_ACCOUNT_SID!
//   const authToken = process.env.TWILIO_AUTH_TOKEN!
//   const contentSid = process.env.TWILIO_WHATSAPP_CONTENT_SID

//   if (!contentSid) {
//     throw new Error('Twilio WhatsApp Content SID is missing.')
//   }

//   const params = new URLSearchParams({
//     From: sender,
//     To: to,
//     ContentSid: contentSid,
//   })

//   const response = await fetch(
//     `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
//     {
//       method: 'POST',
//       headers: {
//         Authorization:
//           `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString('base64')}`,
//         'Content-Type': 'application/x-www-form-urlencoded',
//       },
//       body: params.toString(),
//       cache: 'no-store',
//     }
//   )

//   const result = await response.json()

//   if (!response.ok) {
//     console.error('Twilio REST API error:', {
//       status: response.status,
//       code: result.code,
//       message: result.message,
//     })

//     throw new Error(
//       `Twilio API error ${result.code}: ${result.message}`
//     )
//   }

//   console.log('WhatsApp message accepted:', result.sid)

//   return result
// }


//   const sendCustomerNotification = async () => {
//   const customerPhone = normalizeCustomerPhone(
//     order.customer.phone
//   )

//   return sendWhatsApp(customerPhone)
// }

// const sendOwnerNotification = async () => {
//   return sendWhatsApp(ownerPhone)
// }

//     // Attempt both notifications independently.
//     const [customerResult, ownerResult] =
//       await Promise.allSettled([
//         sendCustomerNotification(),
//         sendOwnerNotification(),
//       ])

//     // Track notification results.
//     const notifications = {
//       customer:
//         customerResult.status === 'fulfilled'
//           ? 'sent'
//           : 'failed',

//       owner:
//         ownerResult.status === 'fulfilled'
//           ? 'sent'
//           : 'failed',
//     }

//     // Log customer notification result.
//     if (customerResult.status === 'fulfilled') {
//       console.log(
//         'Customer WhatsApp notification accepted:',
//         customerResult.value.sid
//       )
//     } else {
//       console.error(
//         'Customer WhatsApp notification failed:',
//         customerResult.reason
//       )
//     }

//     // Log owner notification result.
//     if (ownerResult.status === 'fulfilled') {
//       console.log(
//         'Owner WhatsApp notification accepted:',
//         ownerResult.value.sid
//       )
//     } else {
//       console.error(
//         'Owner WhatsApp notification failed:',
//         ownerResult.reason
//       )
//     }

//     // Order processing and notification status are separate.
//     return NextResponse.json({
//       success: true,
//       message: 'Order processed. WhatsApp notification attempts completed.',
//       orderId: order.id,
//       notifications,
//       messageSids: {
//         customer:
//           customerResult.status === 'fulfilled'
//             ? customerResult.value.sid
//             : null,

//         owner:
//           ownerResult.status === 'fulfilled'
//             ? ownerResult.value.sid
//             : null,
//       },
//     })
//   } catch (error) {
//     console.error(
//       'WhatsApp notification route error:',
//       error
//     )

//     return NextResponse.json(
//       {
//         success: false,
//         message: 'Unable to process order.',
//       },
//       { status: 500 }
//     )
//   }
// }




// import { NextResponse } from 'next/server'

// export const runtime = 'nodejs'

// function validateWhatsAppNumber(
//   phone: string,
//   label: string
// ): string {
//   const normalized = phone.trim()

// if (!/^whatsapp:\+\d{8,15}$/.test(normalized)) {
//     throw new Error(
//       `Invalid ${label} WhatsApp number. Use whatsapp:+countrycode format.`
//     )
//   }

//   return normalized
// }

// export async function POST(req: Request) {
//   try {
//     const order = await req.json()

//     // Validate order data.
//     if (
//       !order ||
//       typeof order.id !== 'string' ||
//       typeof order.createdAt !== 'string' ||
//       !order.customer ||
//       typeof order.customer.name !== 'string' ||
//       typeof order.customer.email !== 'string' ||
//       !Array.isArray(order.items) ||
//       order.items.length === 0 ||
//       !order.pricing ||
//       !Number.isFinite(Number(order.pricing.total)) ||
//       !order.address
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: 'Invalid order data.',
//         },
//         { status: 400 }
//       )
//     }

//     const requiredEnv = [
//       'TWILIO_ACCOUNT_SID',
//       'TWILIO_AUTH_TOKEN',
//       'TWILIO_WHATSAPP_FROM',
//       'TWILIO_WHATSAPP_TO',
//       'TWILIO_WHATSAPP_CONTENT_SID',
//     ]

//     const missing = requiredEnv.filter(
//       (key) => !process.env[key]?.trim()
//     )

//     if (missing.length > 0) {
//       console.error('Missing environment variables:', missing)

//       return NextResponse.json(
//         {
//           success: false,
//           message: 'Twilio configuration is incomplete.',
//         },
//         { status: 500 }
//       )
//     }

//     const sender = validateWhatsAppNumber(
//       process.env.TWILIO_WHATSAPP_FROM!,
//       'Twilio sender'
//     )

//     const ownerPhone = validateWhatsAppNumber(
//       process.env.TWILIO_WHATSAPP_TO!,
//       'owner'
//     )

//     // Send the existing Twilio template to the owner.
//     const accountSid = process.env.TWILIO_ACCOUNT_SID!
//     const authToken = process.env.TWILIO_AUTH_TOKEN!
//     const contentSid = process.env.TWILIO_WHATSAPP_CONTENT_SID!

//     const params = new URLSearchParams({
//       From: sender,
//       To: ownerPhone,
//       ContentSid: contentSid,
//     })

//   const response = await fetch(
//  `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
//   {
//     method: 'POST',
//     headers: {
//       Authorization:
//         `Basic ${Buffer.from(
//           `${accountSid}:${authToken}`
//         ).toString('base64')}`,
//       'Content-Type': 'application/x-www-form-urlencoded',
//     },
//     body: params.toString(),
//     cache: 'no-store',
//   }
// )

//     const result = await response.json()

//    if (!response.ok) {
//   console.error('TWILIO FAILURE DETAILS:', {
//     httpStatus: response.status,
//     twilioCode: result.code,
//     twilioMessage: result.message,
//     moreInfo: result.more_info,
//   })

//   return NextResponse.json(
//     {
//       success: false,
//       message: 'Owner WhatsApp notification failed.',
//       orderId: order.id,
//       twilioCode: result.code,
//       notifications: {
//         customer: 'skipped',
//         owner: 'failed',
//       },
//     },
//     { status: 502 }
//   )
// }

//     console.log(
//       'Owner WhatsApp notification accepted:',
//       result.sid
//     )

//     return NextResponse.json({
//       success: true,
//       message: 'Owner WhatsApp notification sent.',
//       orderId: order.id,
//       notifications: {
//         customer: 'skipped',
//         owner: 'sent',
//       },
//       messageSids: {
//         customer: null,
//         owner: result.sid,
//       },
//     })

//   } catch (error) {
//     console.error('WhatsApp notification route error:', error)

//     return NextResponse.json(
//       {
//         success: false,
//         message: 'Unable to process order.',
//       },
//       { status: 500 }
//     )
//   }
// }




// import { NextResponse } from 'next/server'
// import clientPromise from '@/lib/mongodb'

// export const runtime = 'nodejs'

// function validateWhatsAppNumber(phone: string, label: string): string {
//   const normalized = phone.trim()

//   if (!/^whatsapp:\+\d{8,15}$/.test(normalized)) {
//     throw new Error(`Invalid ${label} WhatsApp number.`)
//   }

//   return normalized
// }

// export async function POST(req: Request) {
//   try {
//     const order = await req.json()

//     // Validate order data.
//     if (
//       !order ||
//       typeof order.id !== 'string' ||
//       typeof order.createdAt !== 'string' ||
//       !order.customer ||
//       typeof order.customer.name !== 'string' ||
//       typeof order.customer.email !== 'string' ||
//       !Array.isArray(order.items) ||
//       order.items.length === 0 ||
//       !order.pricing ||
//       !Number.isFinite(Number(order.pricing.total)) ||
//       !order.address
//     ) {
//       return NextResponse.json(
//         { success: false, saved: false, message: 'Invalid order data.' },
//         { status: 400 }
//       )
//     }

//     // 1. Save the order in MongoDB first.
//     const client = await clientPromise
//     const db = client.db(process.env.MONGODB_DB)
//     const ordersCollection = db.collection('orders')

//     // Prevent duplicate order IDs.
//     await ordersCollection.createIndex({ id: 1 }, { unique: true })

//     const existingOrder = await ordersCollection.findOne({
//       id: order.id,
//     })

//     if (!existingOrder) {
//       await ordersCollection.insertOne({
//         ...order,
//         savedAt: new Date(),
//       })
//     }

//     console.log('Order saved in MongoDB:', order.id)

//     // 2. Attempt WhatsApp notification separately.
//     // A Twilio failure must not undo the database save.
//     let ownerStatus = 'skipped'
//     let messageSid: string | null = null
//     let notificationError: string | null = null

//     try {
//       const requiredEnv = [
//         'TWILIO_ACCOUNT_SID',
//         'TWILIO_AUTH_TOKEN',
//         'TWILIO_WHATSAPP_FROM',
//         'TWILIO_WHATSAPP_TO',
//         'TWILIO_WHATSAPP_CONTENT_SID',
//       ]

//       const missing = requiredEnv.filter(
//         (key) => !process.env[key]?.trim()
//       )

//       if (missing.length > 0) {
//         throw new Error(
//           `Missing Twilio configuration: ${missing.join(', ')}`
//         )
//       }

//       const sender = validateWhatsAppNumber(
//         process.env.TWILIO_WHATSAPP_FROM!,
//         'Twilio sender'
//       )

//       const ownerPhone = validateWhatsAppNumber(
//         process.env.TWILIO_WHATSAPP_TO!,
//         'owner'
//       )

//       const accountSid = process.env.TWILIO_ACCOUNT_SID!
//       const authToken = process.env.TWILIO_AUTH_TOKEN!
//       const contentSid = process.env.TWILIO_WHATSAPP_CONTENT_SID!

//       const params = new URLSearchParams({
//         From: sender,
//         To: ownerPhone,
//         ContentSid: contentSid,
//       })

//       const response = await fetch(
//         `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
//         {
//           method: 'POST',
//           headers: {
//             Authorization:
//               `Basic ${Buffer.from(
//                 `${accountSid}:${authToken}`
//               ).toString('base64')}`,
//             'Content-Type': 'application/x-www-form-urlencoded',
//           },
//           body: params.toString(),
//           cache: 'no-store',
//         }
//       )

//       const result = await response.json()

//       if (!response.ok) {
//         throw new Error(
//           `Twilio error ${result.code}: ${result.message}`
//         )
//       }

//       ownerStatus = 'sent'
//       messageSid = result.sid

//       console.log('Owner WhatsApp notification accepted:', result.sid)
//     } catch (error) {
//       ownerStatus = 'failed'
//       notificationError =
//         error instanceof Error ? error.message : 'Notification failed'

//       console.error('WhatsApp notification failed:', notificationError)
//     }

//     // 3. Return success because the order is safely stored.
//     return NextResponse.json({
//       success: true,
//       saved: true,
//       message: existingOrder
//         ? 'Order already exists in MongoDB.'
//         : 'Order saved successfully in MongoDB.',
//       orderId: order.id,
//       notifications: {
//         customer: 'skipped',
//         owner: ownerStatus,
//       },
//       messageSids: {
//         customer: null,
//         owner: messageSid,
//       },
//       notificationError,
//     })
//   } catch (error) {
//     console.error('Order processing error:', error)

//     return NextResponse.json(
//       {
//         success: false,
//         saved: false,
//         message: 'Unable to save order in MongoDB.',
//       },
//       { status: 500 }
//     )
//   }
// }



import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import clientPromise from '@/lib/mongodb'

export const runtime = 'nodejs'

// --------------------------------------------------
// WHATSAPP NUMBER VALIDATION
// --------------------------------------------------

function validateWhatsAppNumber(phone: string, label: string): string {
  const normalized = phone.trim()

  if (!/^whatsapp:\+\d{8,15}$/.test(normalized)) {
    throw new Error(`Invalid ${label} WhatsApp number.`)
  }

  return normalized
}

// --------------------------------------------------
// HTML AND FORMATTING HELPERS
// --------------------------------------------------

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatAddress(address: unknown): string {
  if (typeof address === 'string') return address

  if (address && typeof address === 'object') {
    return Object.entries(address as Record<string, unknown>)
      .filter(
        ([, value]) =>
          value !== null &&
          value !== undefined &&
          String(value).trim() !== ''
      )
      .map(([key, value]) => {
        const formattedKey = key
          .replace(/([A-Z])/g, ' $1')
          .replace(/^./, (char) => char.toUpperCase())

        return `${formattedKey}: ${String(value)}`
      })
      .join('\n')
  }

  return String(address ?? 'Not provided')
}

function formatCurrency(value: number): string {
  return `₹${Number(value || 0).toFixed(2)}`
}

// --------------------------------------------------
// ORDER ITEMS
// --------------------------------------------------

function getOrderItems(items: any[]) {
  return items.map((item) => {
    const name =
      item.name ||
      item.title ||
      item.productName ||
      item.product?.name ||
      'Product'

    const quantity = Number(item.quantity ?? item.qty ?? 1)

    const price = Number(
      item.price ??
      item.unitPrice ??
      item.product?.price ??
      0
    )

    const amount = Number(
      item.total ??
      item.subtotal ??
      price * quantity
    )

    return {
      name: String(name),
      quantity,
      unit: String(item.unit ?? item.size ?? ''),
      price,
      amount,
    }
  })
}

// --------------------------------------------------
// EMAIL TEMPLATE LAYOUT
// --------------------------------------------------

function createEmailShell(title: string, content: string): string {
  return `
    <div style="
      margin:0;
      padding:24px 10px;
      background-color:#f5f2eb;
      font-family:Arial,Helvetica,sans-serif;
      color:#332f28;
    ">
      <table
        role="presentation"
        cellpadding="0"
        cellspacing="0"
        border="0"
        width="100%"
        style="
          max-width:680px;
          margin:0 auto;
          background:#ffffff;
          border:1px solid #e8e1d5;
          border-radius:14px;
          overflow:hidden;
        "
      >
        <tr>
          <td
            align="center"
            style="
              padding:30px 22px;
              background:#5b4934;
            "
          >
            <div style="
              font-size:11px;
              letter-spacing:2.5px;
              text-transform:uppercase;
              color:#e9dfce;
            ">
              KS ENTERPRISES
            </div>

            <div style="
              margin-top:8px;
              font-size:25px;
              line-height:1.3;
              font-weight:bold;
              color:#ffffff;
            ">
              KS Wood Pressed Oil
            </div>

            <div style="
              margin-top:8px;
              font-size:13px;
              color:#e9dfce;
            ">
              ${title}
            </div>
          </td>
        </tr>

        <tr>
          <td style="padding:26px 22px;">
            ${content}
          </td>
        </tr>

       
      </table>
    </div>
  `
}

// --------------------------------------------------
// CUSTOMER ORDER EMAIL
// --------------------------------------------------

function createOrderEmail(order: any) {
  const items = getOrderItems(order.items)

  const total = Number(order.pricing.total ?? 0)

  const subtotal = Number(
    order.pricing.subtotal ?? total
  )

  const shipping = Number(
    order.pricing.shipping ??
    order.pricing.deliveryCharge ??
    order.pricing.deliveryCharges ??
    order.pricing.shippingCharge ??
    0
  )

  const tax = Number(order.pricing.tax ?? 0)

  const customerName = String(
    order.customer.name ?? 'Customer'
  )

  const customerEmail = String(
    order.customer.email ?? ''
  )

  const customerPhone = String(
    order.customer.phone ?? ''
  )

  const orderId = String(order.id ?? '')

  const addressText = formatAddress(order.address)

  const addressHtml = escapeHtml(addressText)
    .replace(/\n/g, '<br/>')

  const orderDate = order.createdAt
    ? new Date(order.createdAt).toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Asia/Kolkata',
      })
    : ''

  // Product rows

  const itemRows = items.map((item) => `
    <tr>
      <td style="
        padding:13px 9px;
        border-bottom:1px solid #eee9df;
        color:#332f28;
      ">
        <strong>${escapeHtml(item.name)}</strong>

        ${
          item.unit
            ? `<div style="
                margin-top:4px;
                font-size:12px;
                color:#81786b;
              ">${escapeHtml(item.unit)}</div>`
            : ''
        }
      </td>

      <td
        align="center"
        style="
          padding:13px 7px;
          border-bottom:1px solid #eee9df;
        "
      >
        ${item.quantity}
      </td>

      <td
        align="right"
        style="
          padding:13px 7px;
          border-bottom:1px solid #eee9df;
          white-space:nowrap;
        "
      >
        ${formatCurrency(item.price)}
      </td>

      <td
        align="right"
        style="
          padding:13px 9px;
          border-bottom:1px solid #eee9df;
          font-weight:bold;
          white-space:nowrap;
        "
      >
        ${formatCurrency(item.amount)}
      </td>
    </tr>
  `).join('')

  // Pricing rows

  const pricingRows = `
    <tr>
      <td style="padding:8px 0;color:#766d60;">
        Subtotal
      </td>

      <td align="right" style="padding:8px 0;">
        ${formatCurrency(subtotal)}
      </td>
    </tr>

    <tr>
      <td style="padding:8px 0;color:#766d60;">
        Shipping
      </td>

      <td align="right" style="padding:8px 0;">
        ${shipping === 0 ? 'Free' : formatCurrency(shipping)}
      </td>
    </tr>

    ${
      tax > 0
        ? `
          <tr>
            <td style="padding:8px 0;color:#766d60;">
              Tax
            </td>

            <td align="right" style="padding:8px 0;">
              ${formatCurrency(tax)}
            </td>
          </tr>
        `
        : ''
    }

    <tr>
      <td style="
        padding:14px 0;
        border-top:1px solid #e8e1d5;
        font-size:16px;
        font-weight:bold;
      ">
        Grand Total
      </td>

      <td
        align="right"
        style="
          padding:14px 0;
          border-top:1px solid #e8e1d5;
          font-size:18px;
          font-weight:bold;
          color:#5b4934;
          white-space:nowrap;
        "
      >
        ${formatCurrency(total)}
      </td>
    </tr>
  `

  // Customer HTML email

  const html = createEmailShell(
    'Your Order Confirmation',
    `
      <div style="margin-bottom:22px;">

        <span style="
          display:inline-block;
          padding:7px 12px;
          border-radius:20px;
          background:#f0ede5;
          color:#5b4934;
          font-size:11px;
          font-weight:bold;
          letter-spacing:1px;
        ">
          ORDER RECEIVED
        </span>

        <h2 style="
          margin:15px 0 8px;
          font-size:21px;
          line-height:1.35;
          color:#332f28;
        ">
          Hello ${escapeHtml(customerName)},
        </h2>

        <p style="
          margin:0;
          color:#766d60;
          font-size:14px;
          line-height:1.7;
        ">
          Thank you for shopping with us.
          Your order has been received successfully,
          and our team will start processing it shortly.
        </p>

      </div>

      <table
        role="presentation"
        width="100%"
        cellpadding="0"
        cellspacing="0"
        style="
          margin:0 0 24px;
          background:#faf8f3;
          border:1px solid #eee9df;
          border-radius:10px;
        "
      >
        <tr>
          <td style="padding:15px 16px;">

            <div style="
              font-size:10px;
              letter-spacing:1.5px;
              text-transform:uppercase;
              color:#81786b;
            ">
              Order Number
            </div>

            <div style="
              margin-top:5px;
              font-size:20px;
              font-weight:bold;
              color:#5b4934;
            ">
              #${escapeHtml(orderId)}
            </div>

            ${
              orderDate
                ? `
                  <div style="
                    margin-top:6px;
                    font-size:12px;
                    color:#81786b;
                  ">
                    Placed on ${escapeHtml(orderDate)}
                  </div>
                `
                : ''
            }

          </td>
        </tr>
      </table>

      <h3 style="
        margin:0 0 12px;
        font-size:16px;
        color:#332f28;
      ">
        Order Summary
      </h3>

      <table
        role="presentation"
        cellpadding="0"
        cellspacing="0"
        width="100%"
        style="
          border-collapse:collapse;
          font-size:12px;
        "
      >
        <thead>
          <tr style="background:#f5f2eb;">

            <th align="left" style="padding:11px 9px;">
              Product
            </th>

            <th align="center" style="padding:11px 7px;">
              Qty
            </th>

            <th align="right" style="padding:11px 7px;">
              Price
            </th>

            <th align="right" style="padding:11px 9px;">
              Amount
            </th>

          </tr>
        </thead>

        <tbody>
          ${itemRows}
        </tbody>
      </table>

      <table
        role="presentation"
        width="100%"
        cellpadding="0"
        cellspacing="0"
        style="
          margin-top:15px;
          border-collapse:collapse;
          font-size:14px;
        "
      >
        ${pricingRows}
      </table>

      <div style="
        margin-top:25px;
        padding-top:20px;
        border-top:1px solid #eee9df;
      ">

        <h3 style="
          margin:0 0 10px;
          font-size:16px;
          color:#332f28;
        ">
          Delivery Address
        </h3>

        <p style="
          margin:0;
          color:#625b50;
          font-size:14px;
          line-height:1.8;
        ">
          ${addressHtml}
        </p>

      </div>

      <p style="
        margin:23px 0 0;
        color:#766d60;
        font-size:14px;
        line-height:1.7;
      ">
        We will keep you updated about your order.
        If you have any questions, you can reply to this email.
      </p>

      <p style="
        margin:14px 0 0;
        color:#332f28;
        font-size:14px;
        line-height:1.7;
        font-weight:bold;
      ">
        Warm regards,<br/>
        KS Wood Pressed Oil Team
      </p>
    `
  )

  // Customer plain-text email

  const text = `
KS WOOD PRESSED OIL
YOUR ORDER CONFIRMATION

Hello ${customerName},

Thank you for shopping with us.
Your order has been received successfully.

Order Number: ${orderId}
${orderDate ? `Order Date: ${orderDate}` : ''}

ORDER SUMMARY

${items.map((item) =>
  `${item.name}${item.unit ? ` (${item.unit})` : ''} | Qty: ${item.quantity} | Unit Price: ${formatCurrency(item.price)} | Amount: ${formatCurrency(item.amount)}`
).join('\n')}

Subtotal: ${formatCurrency(subtotal)}
Shipping: ${shipping === 0 ? 'Free' : formatCurrency(shipping)}
${tax > 0 ? `Tax: ${formatCurrency(tax)}\n` : ''}
Grand Total: ${formatCurrency(total)}

DELIVERY ADDRESS

${addressText}

Thank you for choosing KS Wood Pressed Oil.

KS Wood Pressed Oil Team
  `.trim()

  return {
    items,
    total,
    subtotal,
    shipping,
    tax,
    customerName,
    customerEmail,
    customerPhone,
    orderId,
    addressText,
    addressHtml,
    orderDate,
    html,
    text,
  }
}

// --------------------------------------------------
// SEND CUSTOMER AND OWNER EMAILS USING ZOHO
// --------------------------------------------------

async function sendOrderEmails(order: any) {
  const requiredEnv = [
    'ZOHO_EMAIL',
    'ZOHO_APP_PASSWORD',
    'ZOHO_SMTP_HOST',
    'ZOHO_SMTP_PORT',
  ]

  const missing = requiredEnv.filter(
    (key) => !process.env[key]?.trim()
  )

  if (missing.length > 0) {
    throw new Error(
      `Missing Zoho configuration: ${missing.join(', ')}`
    )
  }

  const email = process.env.ZOHO_EMAIL!

  const transporter = nodemailer.createTransport({
    host: process.env.ZOHO_SMTP_HOST,
    port: Number(process.env.ZOHO_SMTP_PORT),
    secure: Number(process.env.ZOHO_SMTP_PORT) === 465,
    auth: {
      user: email,
      pass: process.env.ZOHO_APP_PASSWORD,
    },
  })

  const details = createOrderEmail(order)

  // Owner email template

  const ownerHtml = createEmailShell(
    'New Order Alert',
    `
      <div style="margin-bottom:22px;">

        <span style="
          display:inline-block;
          padding:7px 12px;
          border-radius:20px;
          background:#f0ede5;
          color:#5b4934;
          font-size:11px;
          font-weight:bold;
          letter-spacing:1px;
        ">
          NEW ORDER
        </span>

        <h2 style="
          margin:15px 0 8px;
          font-size:21px;
          color:#332f28;
        ">
          A new order has been received!
        </h2>

        <p style="
          margin:0;
          color:#766d60;
          font-size:14px;
          line-height:1.7;
        ">
          A customer has successfully placed an order
          on your KS Wood Pressed Oil website.
        </p>

      </div>

      <table
        role="presentation"
        width="100%"
        cellpadding="0"
        cellspacing="0"
        style="
          margin-bottom:22px;
          background:#faf8f3;
          border:1px solid #eee9df;
          border-radius:10px;
        "
      >
        <tr>
          <td style="padding:15px 16px;">

            <div style="
              font-size:10px;
              letter-spacing:1.5px;
              text-transform:uppercase;
              color:#81786b;
            ">
              Order Number
            </div>

            <div style="
              margin-top:5px;
              font-size:20px;
              font-weight:bold;
              color:#5b4934;
            ">
              #${escapeHtml(details.orderId)}
            </div>

            ${
              details.orderDate
                ? `
                  <div style="
                    margin-top:6px;
                    font-size:12px;
                    color:#81786b;
                  ">
                    ${escapeHtml(details.orderDate)}
                  </div>
                `
                : ''
            }

          </td>
        </tr>
      </table>

      <h3 style="
        margin:0 0 12px;
        font-size:16px;
        color:#332f28;
      ">
        Customer Information
      </h3>

      <table
        role="presentation"
        width="100%"
        cellpadding="0"
        cellspacing="0"
        style="
          margin-bottom:24px;
          background:#faf8f3;
          border:1px solid #eee9df;
          border-radius:10px;
          font-size:13px;
        "
      >
        <tr>
          <td style="padding:10px 12px;color:#766d60;">
            Customer Name
          </td>

          <td align="right" style="padding:10px 12px;font-weight:bold;">
            ${escapeHtml(details.customerName)}
          </td>
        </tr>

        <tr>
          <td style="padding:10px 12px;color:#766d60;">
            Mobile Number
          </td>

          <td align="right" style="padding:10px 12px;">
            ${escapeHtml(details.customerPhone || 'Not provided')}
          </td>
        </tr>

        <tr>
          <td style="padding:10px 12px;color:#766d60;">
            Email Address
          </td>

          <td align="right" style="padding:10px 12px;">
            ${escapeHtml(details.customerEmail)}
          </td>
        </tr>
      </table>

      <h3 style="
        margin:0 0 12px;
        font-size:16px;
        color:#332f28;
      ">
        Ordered Products
      </h3>

      <table
        role="presentation"
        cellpadding="0"
        cellspacing="0"
        width="100%"
        style="
          border-collapse:collapse;
          font-size:12px;
        "
      >
        <thead>
          <tr style="background:#f5f2eb;">

            <th align="left" style="padding:11px 9px;">
              Product
            </th>

            <th align="center" style="padding:11px 7px;">
              Qty
            </th>

            <th align="right" style="padding:11px 7px;">
              Price
            </th>

            <th align="right" style="padding:11px 9px;">
              Amount
            </th>

          </tr>
        </thead>

        <tbody>
          ${details.items.map((item) => `
            <tr>

              <td style="
                padding:13px 9px;
                border-bottom:1px solid #eee9df;
              ">
                <strong>${escapeHtml(item.name)}</strong>

                ${
                  item.unit
                    ? `<div style="
                        margin-top:4px;
                        font-size:12px;
                        color:#81786b;
                      ">${escapeHtml(item.unit)}</div>`
                    : ''
                }
              </td>

              <td
                align="center"
                style="
                  padding:13px 7px;
                  border-bottom:1px solid #eee9df;
                "
              >
                ${item.quantity}
              </td>

              <td
                align="right"
                style="
                  padding:13px 7px;
                  border-bottom:1px solid #eee9df;
                  white-space:nowrap;
                "
              >
                ${formatCurrency(item.price)}
              </td>

              <td
                align="right"
                style="
                  padding:13px 9px;
                  border-bottom:1px solid #eee9df;
                  font-weight:bold;
                  white-space:nowrap;
                "
              >
                ${formatCurrency(item.amount)}
              </td>

            </tr>
          `).join('')}
        </tbody>
      </table>

      <table
        role="presentation"
        width="100%"
        cellpadding="0"
        cellspacing="0"
        style="
          margin-top:15px;
          border-collapse:collapse;
          font-size:14px;
        "
      >

        <tr>
          <td style="padding:8px 0;color:#766d60;">
            Subtotal
          </td>

          <td align="right" style="padding:8px 0;">
            ${formatCurrency(details.subtotal)}
          </td>
        </tr>

        <tr>
          <td style="padding:8px 0;color:#766d60;">
            Shipping
          </td>

          <td align="right" style="padding:8px 0;">
            ${details.shipping === 0 ? 'Free' : formatCurrency(details.shipping)}
          </td>
        </tr>

        ${
          details.tax > 0
            ? `
              <tr>
                <td style="padding:8px 0;color:#766d60;">
                  Tax
                </td>

                <td align="right" style="padding:8px 0;">
                  ${formatCurrency(details.tax)}
                </td>
              </tr>
            `
            : ''
        }

        <tr>
          <td style="
            padding:14px 0;
            border-top:1px solid #e8e1d5;
            font-size:16px;
            font-weight:bold;
          ">
            Grand Total
          </td>

          <td
            align="right"
            style="
              padding:14px 0;
              border-top:1px solid #e8e1d5;
              font-size:18px;
              font-weight:bold;
              color:#5b4934;
            "
          >
            ${formatCurrency(details.total)}
          </td>
        </tr>

      </table>

      <div style="
        margin-top:25px;
        padding-top:20px;
        border-top:1px solid #eee9df;
      ">

        <h3 style="
          margin:0 0 10px;
          font-size:16px;
          color:#332f28;
        ">
          Complete Delivery Address
        </h3>

        <p style="
          margin:0;
          color:#625b50;
          font-size:14px;
          line-height:1.8;
        ">
          ${details.addressHtml}
        </p>

      </div>

      <div style="
        margin-top:20px;
        padding:15px 16px;
        background:#faf8f3;
        border:1px solid #eee9df;
        border-radius:10px;
        font-size:13px;
        line-height:1.9;
      ">
        <strong>Shipping Method:</strong>
        ${escapeHtml(order.shippingMethod || 'Not specified')}
        <br/>

        <strong>Payment Method:</strong>
        ${escapeHtml(order.paymentMethod || 'Not specified')}
      </div>

      <p style="
        margin:22px 0 0;
        color:#766d60;
        font-size:13px;
        line-height:1.7;
      ">
        Please prepare and process this order.
      </p>
    `
  )

  // Owner plain-text email

  const ownerText = `
NEW ORDER RECEIVED - KS WOOD PRESSED OIL

Order Number: ${details.orderId}
${details.orderDate ? `Order Date: ${details.orderDate}` : ''}

CUSTOMER INFORMATION

Name: ${details.customerName}
Mobile Number: ${details.customerPhone || 'Not provided'}
Email Address: ${details.customerEmail}

ORDERED PRODUCTS

${details.items.map((item) =>
  `${item.name}${item.unit ? ` (${item.unit})` : ''} | Qty: ${item.quantity} | Unit Price: ${formatCurrency(item.price)} | Amount: ${formatCurrency(item.amount)}`
).join('\n')}

PAYMENT SUMMARY

Subtotal: ${formatCurrency(details.subtotal)}
Shipping: ${details.shipping === 0 ? 'Free' : formatCurrency(details.shipping)}
${details.tax > 0 ? `Tax: ${formatCurrency(details.tax)}\n` : ''}
Grand Total: ${formatCurrency(details.total)}

COMPLETE DELIVERY ADDRESS

${details.addressText}

Shipping Method: ${order.shippingMethod || 'Not specified'}
Payment Method: ${order.paymentMethod || 'Not specified'}

Please prepare and process this order.
  `.trim()

  // Send both emails

  const [customerResult, ownerResult] = await Promise.allSettled([
    transporter.sendMail({
      from: `"KS Wood Pressed Oil" <${email}>`,
      to: order.customer.email,
      subject: `Order Confirmation - ${order.id}`,
      text: details.text,
      html: details.html,
    }),

    transporter.sendMail({
      from: `"KS Wood Pressed Oil" <${email}>`,
      to: email,
      replyTo: order.customer.email,
      subject: `New Order Received - ${order.id}`,
      text: ownerText,
      html: ownerHtml,
    }),
  ])

  return {
    customer:
      customerResult.status === 'fulfilled'
        ? 'sent'
        : 'failed',

    owner:
      ownerResult.status === 'fulfilled'
        ? 'sent'
        : 'failed',

    errors: {
      customer:
        customerResult.status === 'rejected'
          ? String(customerResult.reason)
          : null,

      owner:
        ownerResult.status === 'rejected'
          ? String(ownerResult.reason)
          : null,
    },
  }
}

// --------------------------------------------------
// MAIN PLACE ORDER API
// --------------------------------------------------

export async function POST(req: Request) {
  try {
    const order = await req.json()

    // Validate order data

    if (
      !order ||
      typeof order.id !== 'string' ||
      typeof order.createdAt !== 'string' ||
      !order.customer ||
      typeof order.customer.name !== 'string' ||
      typeof order.customer.email !== 'string' ||
      typeof order.customer.phone !== 'string' ||
      !order.customer.phone.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(order.customer.email) ||
      !Array.isArray(order.items) ||
      order.items.length === 0 ||
      !order.pricing ||
      !Number.isFinite(Number(order.pricing.total)) ||
      !order.address
    ) {
      return NextResponse.json(
        {
          success: false,
          saved: false,
          message: 'Invalid order data.',
        },
        { status: 400 }
      )
    }

    // --------------------------------------------------
    // 1. SAVE ORDER IN MONGODB
    // --------------------------------------------------

    const client = await clientPromise

    const db = client.db(process.env.MONGODB_DB)

    const ordersCollection = db.collection('orders')

    await ordersCollection.createIndex(
      { id: 1 },
      { unique: true }
    )

    const existingOrder = await ordersCollection.findOne({
      id: order.id,
    })

    const isNewOrder = !existingOrder

    if (isNewOrder) {
      await ordersCollection.insertOne({
        ...order,
        savedAt: new Date(),
      })
    }

    console.log('Order saved in MongoDB:', order.id)

    // --------------------------------------------------
    // 2. SEND ZOHO EMAIL NOTIFICATIONS
    // --------------------------------------------------

    let emailStatus = {
      customer: 'skipped',
      owner: 'skipped',
      errors: {
        customer: null as string | null,
        owner: null as string | null,
      },
    }

    if (isNewOrder) {
      try {
        emailStatus = await sendOrderEmails(order)

        console.log(
          'Email notification status:',
          emailStatus
        )
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : 'Email notification failed'

        emailStatus = {
          customer: 'failed',
          owner: 'failed',
          errors: {
            customer: message,
            owner: message,
          },
        }

        console.error('Zoho email failed:', message)
      }
    }

    // --------------------------------------------------
    // 3. SEND TWILIO WHATSAPP NOTIFICATION TO OWNER
    // --------------------------------------------------

    let ownerStatus = 'skipped'

    let messageSid: string | null = null

    let notificationError: string | null = null

    if (isNewOrder) {
      try {
        const requiredEnv = [
          'TWILIO_ACCOUNT_SID',
          'TWILIO_AUTH_TOKEN',
          'TWILIO_WHATSAPP_FROM',
          'TWILIO_WHATSAPP_TO',
          'TWILIO_WHATSAPP_CONTENT_SID',
        ]

        const missing = requiredEnv.filter(
          (key) => !process.env[key]?.trim()
        )

        if (missing.length > 0) {
          throw new Error(
            `Missing Twilio configuration: ${missing.join(', ')}`
          )
        }

        const sender = validateWhatsAppNumber(
          process.env.TWILIO_WHATSAPP_FROM!,
          'Twilio sender'
        )

        const ownerPhone = validateWhatsAppNumber(
          process.env.TWILIO_WHATSAPP_TO!,
          'owner'
        )

        const accountSid = process.env.TWILIO_ACCOUNT_SID!

        const authToken = process.env.TWILIO_AUTH_TOKEN!

        const contentSid = process.env.TWILIO_WHATSAPP_CONTENT_SID!

        const params = new URLSearchParams({
          From: sender,
          To: ownerPhone,
          ContentSid: contentSid,
        })

        const response = await fetch(
          `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
          {
            method: 'POST',

            headers: {
              Authorization:
                `Basic ${Buffer.from(
                  `${accountSid}:${authToken}`
                ).toString('base64')}`,

              'Content-Type': 'application/x-www-form-urlencoded',
            },

            body: params.toString(),

            cache: 'no-store',
          }
        )

        const result = await response.json()

        if (!response.ok) {
          throw new Error(
            `Twilio error ${result.code}: ${result.message}`
          )
        }

        ownerStatus = 'sent'

        messageSid = result.sid

        console.log(
          'Owner WhatsApp notification accepted:',
          result.sid
        )

      } catch (error) {
        ownerStatus = 'failed'

        notificationError =
          error instanceof Error
            ? error.message
            : 'Notification failed'

        console.error(
          'WhatsApp notification failed:',
          notificationError
        )
      }
    }

    // --------------------------------------------------
    // 4. RETURN SUCCESS RESPONSE
    // --------------------------------------------------

    return NextResponse.json({
      success: true,

      saved: true,

      message: existingOrder
        ? 'Order already exists in MongoDB.'
        : 'Order saved successfully in MongoDB.',

      orderId: order.id,

      notifications: {
        customer: emailStatus.customer,
        owner: emailStatus.owner,
        whatsappOwner: ownerStatus,
      },

      notificationErrors: {
        email: emailStatus.errors,
        whatsapp: notificationError,
      },

      messageSids: {
        whatsappOwner: messageSid,
      },
    })

  } catch (error) {
    console.error('Order processing error:', error)

    return NextResponse.json(
      {
        success: false,
        saved: false,
        message: 'Unable to save order in MongoDB.',
      },
      { status: 500 }
    )
  }
}