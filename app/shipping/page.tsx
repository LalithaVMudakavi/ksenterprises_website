// import { Mail, Phone } from 'lucide-react'

// export default function ShippingPage() {
//   return (
//     <div className="space-y-16 pb-12">
//       <section className="max-w-4xl mx-auto text-center py-4">
//         <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-3">
//           <span className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
//             Shipping
//           </span>
//         </div>
//         <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-3">
//           Shipping Policy
//         </h1>
//         <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
//           Information about delivery issues and how to reach our customer
//           support team.
//         </p>
//       </section>

//       <section className="-mt-10">
//         <div className="rounded-4xl border border-border bg-card/70 backdrop-blur-sm p-6 md:p-10 lg:p-12">
//           <div className="space-y-10 text-muted-foreground leading-8">
//             <section>
//               <h2 className="text-2xl font-bold text-foreground mb-4">
//                 Delivery issues
//               </h2>
//               <p>
//                 If your order is marked as <strong>delivered but you have not received it</strong>,
//                 please contact us within <strong>24 hours of receiving the delivery notification</strong>.
//                 We will investigate the matter with our logistics partner and
//                 work towards a resolution.
//               </p>
//               <p className="mt-4">
//                 If a delivery fails due to <strong>customer unavailability, an incorrect address,
//                 OTP non-verification, or refusal to accept the shipment without a genuine
//                 product-related concern</strong>, any request for a refund or reshipment will be
//                 reviewed once the shipment is returned to our warehouse.{' '}
//                 <strong>
//                   Applicable reverse-logistics charges may be deducted, wherever necessary.
//                 </strong>
//               </p>
//             </section>

//             <section>
//               <h2 className="text-2xl font-bold text-foreground mb-4">
//                 Customer support
//               </h2>
//               <p>
//                 We’re here to help! For any suggestions, feedback, or complaints,
//                 please reach out to our Customer Support team:
//               </p>
//               <div className="mt-5 space-y-3">
//                 <p className="flex flex-wrap items-center gap-2">
//                   <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
//                   <strong className="text-foreground">Email:</strong>
//                   <a
//                     href="mailto:support@ksenterprises.com"
//                     className="text-primary underline"
//                   >
//                    support@ksenterprises.com
//                   </a>
//                 </p>
//                 <p className="flex flex-wrap items-center gap-2">
//                   <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
//                   <strong className="text-foreground">WhatsApp/Phone:</strong>
//                   <a
//                     href="tel:+919220900257"
//                     className="text-primary underline"
//                   >
//                     +91 91410 62999
//                   </a>
//                 </p>
//                 <p>
//                   <strong className="text-foreground">Support Hours:</strong>{' '}
//                   10:00 AM – 7:00 PM, Monday to Sunday
//                 </p>
//               </div>
//               <p className="mt-5">
//                 We aim to acknowledge and respond to genuine concerns within
//                 <strong> 24–48 hours</strong>.
//               </p>
//             </section>
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }



'use client'

import { motion } from 'framer-motion'
import { Mail, Phone } from 'lucide-react'

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
    },
  },
}

export default function ShippingPage() {
  return (
    <div className="space-y-16 pb-12">

      {/* Page Heading */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-4xl mx-auto text-center py-4"
      >
        <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-3">
          <span className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
            Shipping
          </span>
        </div>

        <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-3">
          Shipping Policy
        </h1>

        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
          Information about delivery issues and how to reach our customer
          support team.
        </p>
      </motion.section>

      {/* Shipping Policy Content */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="-mt-10"
      >
        <div className="rounded-4xl border border-border bg-card/70 backdrop-blur-sm p-6 md:p-10 lg:p-12">
          <div className="space-y-10 text-muted-foreground leading-8">

            {/* Delivery Issues */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Delivery issues
              </h2>

              <p>
                If your order is marked as{' '}
                <strong>delivered but you have not received it</strong>,
                please contact us within{' '}
                <strong>24 hours of receiving the delivery notification</strong>.
                We will investigate the matter with our logistics partner and
                work towards a resolution.
              </p>

              <p className="mt-4">
                If a delivery fails due to{' '}
                <strong>
                  customer unavailability, an incorrect address,
                  OTP non-verification, or refusal to accept the shipment without a genuine
                  product-related concern
                </strong>
                , any request for a refund or reshipment will be
                reviewed once the shipment is returned to our warehouse.{' '}
                <strong>
                  Applicable reverse-logistics charges may be deducted, wherever necessary.
                </strong>
              </p>
            </section>

            {/* Customer Support */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Customer support
              </h2>

              <p>
                We’re here to help! For any suggestions, feedback, or complaints,
                please reach out to our Customer Support team:
              </p>

              <div className="mt-5 space-y-3">

                <p className="flex flex-wrap items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" aria-hidden="true" />

                  <strong className="text-foreground">Email:</strong>

                  <a
                    href="mailto:support@ksenterprises.com"
                    className="text-primary underline"
                  >
                    support@ksenterprises.com
                  </a>
                </p>

                <p className="flex flex-wrap items-center gap-2">
                  <Phone className="h-5 w-5 text-primary" aria-hidden="true" />

                  <strong className="text-foreground">WhatsApp/Phone:</strong>

                  <a
                    href="tel:+919220900257"
                    className="text-primary underline"
                  >
                    +91 91410 62999
                  </a>
                </p>

                <p>
                  <strong className="text-foreground">Support Hours:</strong>{' '}
                  10:00 AM – 7:00 PM, Monday to Sunday
                </p>

              </div>

              <p className="mt-5">
                We aim to acknowledge and respond to genuine concerns within
                <strong> 24–48 hours</strong>.
              </p>
            </section>

          </div>
        </div>
      </motion.section>

    </div>
  )
}
