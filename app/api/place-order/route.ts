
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

// // Validate a WhatsApp number in Twilio format.
// function validateWhatsAppNumber(phone: string, label: string): string {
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
//         { success: false, message: 'Invalid order data.' },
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

//     const missing = requiredEnv.filter((key) => !process.env[key])

//     if (missing.length > 0) {
//       console.error('Missing Twilio environment variables:', missing)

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

//     // Create Twilio client once.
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

//     // Send a normal message or a configured WhatsApp Content Template.
//     async function sendWhatsApp(
//       to: string,
//       body: string,
//       contentSid?: string,
//       contentVariables?: Record<string, string>
//     ) {
//       const messageOptions: {
//         from: string
//         to: string
//         body?: string
//         contentSid?: string
//         contentVariables?: string
//       } = {
//         from: sender,
//         to,
//       }

//       if (contentSid?.trim()) {
//         messageOptions.contentSid = contentSid.trim()
//         messageOptions.contentVariables = JSON.stringify(
//           contentVariables || {}
//         )
//       } else {
//         messageOptions.body = body
//       }

//       return client.messages.create(messageOptions)
//     }

//     // Send notification to the customer.
//     const sendCustomerNotification = async () => {
//       const customerPhone = normalizeCustomerPhone(
//         order.customer.phone
//       )

//       return sendWhatsApp(
//         customerPhone,
//         customerMessage,
//         process.env.TWILIO_CUSTOMER_CONTENT_SID,
//         {
//           '1': String(order.customer.name),
//           '2': String(order.id),
//           '3': String(order.pricing.total),
//           '4': String(order.paymentMethod || 'Not specified'),
//           '5': String(order.shippingMethod || 'Standard Delivery'),
//         }
//       )
//     }

//     // Send notification to the owner.
//     const sendOwnerNotification = async () => {
//       return sendWhatsApp(
//         ownerPhone,
//         adminMessage,
//         process.env.TWILIO_OWNER_CONTENT_SID,
//         {
//           '1': String(order.id),
//           '2': new Date(order.createdAt).toLocaleString('en-IN'),
//           '3': String(order.customer.name),
//           '4': String(order.customer.phone),
//           '5': String(order.customer.email),
//           '6': `${order.address.street}, ${order.address.city}, ${order.address.state}, ${order.address.pincode}`,
//           '7': orderItems,
//           '8': String(order.pricing.subtotal),
//           '9': String(order.pricing.shipping),
//           '10': String(order.pricing.total),
//           '11': String(order.paymentMethod || 'Not specified'),
//           '12': String(order.shippingMethod || 'Standard Delivery'),
//         }
//       )
//     }

//     // Attempt both notifications independently.
//     const [customerResult, ownerResult] = await Promise.allSettled([
//       sendCustomerNotification(),
//       sendOwnerNotification(),
//     ])

//     const notifications = {
//       customer:
//         customerResult.status === 'fulfilled' ? 'sent' : 'failed',
//       owner:
//         ownerResult.status === 'fulfilled' ? 'sent' : 'failed',
//     }

//     // Log failures separately.
//     if (customerResult.status === 'rejected') {
//       console.error(
//         'Customer WhatsApp notification failed:',
//         customerResult.reason
//       )
//     }

//     if (ownerResult.status === 'rejected') {
//       console.error(
//         'Owner WhatsApp notification failed:',
//         ownerResult.reason
//       )
//     }

//     return NextResponse.json({
//       success: true,
//       message: 'WhatsApp notification attempts completed.',
//       notifications,
//     })
//   } catch (error) {
//     console.error('WhatsApp notification route error:', error)

//     return NextResponse.json(
//       {
//         success: false,
//         message: 'Unable to process WhatsApp notifications.',
//       },
//       { status: 500 }
//     )
//   }
// }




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




import { NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'

export const runtime = 'nodejs'

function validateWhatsAppNumber(phone: string, label: string): string {
  const normalized = phone.trim()

  if (!/^whatsapp:\+\d{8,15}$/.test(normalized)) {
    throw new Error(`Invalid ${label} WhatsApp number.`)
  }

  return normalized
}

export async function POST(req: Request) {
  try {
    const order = await req.json()

    // Validate order data.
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
      !Number.isFinite(Number(order.pricing.total)) ||
      !order.address
    ) {
      return NextResponse.json(
        { success: false, saved: false, message: 'Invalid order data.' },
        { status: 400 }
      )
    }

    // 1. Save the order in MongoDB first.
    const client = await clientPromise
    const db = client.db(process.env.MONGODB_DB)
    const ordersCollection = db.collection('orders')

    // Prevent duplicate order IDs.
    await ordersCollection.createIndex({ id: 1 }, { unique: true })

    const existingOrder = await ordersCollection.findOne({
      id: order.id,
    })

    if (!existingOrder) {
      await ordersCollection.insertOne({
        ...order,
        savedAt: new Date(),
      })
    }

    console.log('Order saved in MongoDB:', order.id)

    // 2. Attempt WhatsApp notification separately.
    // A Twilio failure must not undo the database save.
    let ownerStatus = 'skipped'
    let messageSid: string | null = null
    let notificationError: string | null = null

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

      console.log('Owner WhatsApp notification accepted:', result.sid)
    } catch (error) {
      ownerStatus = 'failed'
      notificationError =
        error instanceof Error ? error.message : 'Notification failed'

      console.error('WhatsApp notification failed:', notificationError)
    }

    // 3. Return success because the order is safely stored.
    return NextResponse.json({
      success: true,
      saved: true,
      message: existingOrder
        ? 'Order already exists in MongoDB.'
        : 'Order saved successfully in MongoDB.',
      orderId: order.id,
      notifications: {
        customer: 'skipped',
        owner: ownerStatus,
      },
      messageSids: {
        customer: null,
        owner: messageSid,
      },
      notificationError,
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