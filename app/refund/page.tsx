// export default function RefundPage() {
//   return (
//     <div className="space-y-16 pb-12">
//       <section className="max-w-4xl mx-auto text-center py-4">
//         <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-3">
//           <span className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
//             Returns &amp; Refunds
//           </span>
//         </div>
//         <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-3">
//           Refund Policy
//         </h1>
//         <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
//           Learn how to report a product concern and what to expect when a
//           replacement or refund is approved.
//         </p>
//       </section>

//       <section className="-mt-10">
//         <div className="rounded-4xl border border-border bg-card/70 backdrop-blur-sm p-6 md:p-10 lg:p-12">
//           <div className="space-y-10 text-muted-foreground leading-8">
//             <section>
//               <h2 className="text-2xl font-bold text-foreground mb-4">
//                 Returns
//               </h2>
//               <p>
//                 As KS Enterprises deals in food and consumable products, returns are
//                 generally not accepted due to <strong>hygiene and food-safety considerations</strong>.
//                 However, you may raise a concern if the product you received is{' '}
//                 <strong>
//                   damaged, leaking, missing, incorrect, expired, or affected by
//                   a manufacturing or packaging defect
//                 </strong>
//                 . Each concern is reviewed individually and resolved on its
//                 merits.
//               </p>
//               <p className="mt-4">
//                 Please report any concern within <strong>48 hours of delivery</strong>,
//                 along with the following details:
//               </p>
//               <ul className="list-disc pl-6 mt-3 space-y-2">
//                 <li>Order ID</li>
//                 <li>Product name(s)</li>
//                 <li>A brief description of the issue</li>
//                 <li>Photographs of the product, shipping box, and shipping label</li>
//                 <li>
//                   A complete, unedited unboxing video{' '}
//                   <strong>
//                     (mandatory for damaged, missing, leaking, or incorrect-product claims)
//                   </strong>
//                 </li>
//               </ul>
//               <p className="mt-4">
//                 Claims raised after <strong>48 hours</strong> may not be eligible
//                 for review.
//               </p>
//               <p className="mt-4">
//                 Once a claim is verified, we may offer a <strong>replacement of the
//                 affected product, a refund to the original payment method, or
//                 store credit/gift card</strong>, where applicable. In a multi-item
//                 order, only the affected product(s) will be considered for
//                 replacement or refund.
//               </p>
//             </section>

//             <section>
//               <h2 className="text-2xl font-bold text-foreground mb-4">
//                 Refunds
//               </h2>
//               <p>
//                 Refunds are approved for orders cancelled before dispatch, and
//                 for products that are <strong>damaged, incorrect, missing after verification,
//                 expired, or found to have a genuine manufacturing or packaging defect</strong>.
//               </p>
//               <ul className="list-disc pl-6 mt-3 space-y-2">
//                 <li>
//                   Prepaid orders are refunded to the original payment source
//                   within <strong>5–7 business days</strong>.
//                 </li>
//                 <li>
//                   Cash on Delivery orders are refunded as a <strong>gift card</strong>.
//                 </li>
//                 <li>
//                   Approved replacements are generally delivered within{' '}
//                   <strong>3–7 business days</strong> after verification, subject to
//                   product availability and serviceability.
//                 </li>
//               </ul>
//               <p className="mt-4">A request may not be approved if it is:</p>
//               <ul className="list-disc pl-6 mt-3 space-y-2">
//                 <li>Reported after 48 hours</li>
//                 <li>Missing the required proof</li>
//                 <li>For a product that has been significantly consumed or intentionally damaged</li>
//                 <li>Related only to personal taste or preference</li>
//                 <li>
//                   Based on natural variation in colour, aroma, texture,
//                   consistency, or taste
//                 </li>
//               </ul>
//               <p className="mt-4">
//                 Because our products are made from natural ingredients, some{' '}
//                 <strong>
//                   batch-to-batch variation is expected and is not considered a defect
//                 </strong>
//                 .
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

export default function RefundPage() {
  return (
    <div className="space-y-16 pb-12">

      {/* Page Heading */}
      <motion.section
        variants={fadeUp}
       initial="hidden"
animate="visible"
        className="max-w-4xl mx-auto text-center py-4"
      >
        <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-3">
          <span className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
            Returns &amp; Refunds
          </span>
        </div>

        <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-3">
          Refund Policy
        </h1>

        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
          Learn how to report a product concern and what to expect when a
          replacement or refund is approved.
        </p>
      </motion.section>

      {/* Refund Policy Content */}
      {/* <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="-mt-10"
      > */}
      <motion.section
  variants={fadeUp}
  initial="hidden"
  animate="visible"
  className="-mt-10"
>
        <div className="rounded-4xl border border-border bg-card/70 backdrop-blur-sm p-6 md:p-10 lg:p-12">
          <div className="space-y-10 text-muted-foreground leading-8">

            {/* Returns */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Returns
              </h2>

              <p>
                As KS Enterprises deals in food and consumable products, returns are
                generally not accepted due to{' '}
                <strong>hygiene and food-safety considerations</strong>.
                However, you may raise a concern if the product you received is{' '}
                <strong>
                  damaged, leaking, missing, incorrect, expired, or affected by
                  a manufacturing or packaging defect
                </strong>
                . Each concern is reviewed individually and resolved on its
                merits.
              </p>

              <p className="mt-4">
                Please report any concern within{' '}
                <strong>48 hours of delivery</strong>, along with the following details:
              </p>

              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Order ID</li>
                <li>Product name(s)</li>
                <li>A brief description of the issue</li>
                <li>Photographs of the product, shipping box, and shipping label</li>
                <li>
                  A complete, unedited unboxing video{' '}
                  <strong>
                    (mandatory for damaged, missing, leaking, or incorrect-product claims)
                  </strong>
                </li>
              </ul>

              <p className="mt-4">
                Claims raised after <strong>48 hours</strong> may not be eligible
                for review.
              </p>

              <p className="mt-4">
                Once a claim is verified, we may offer a{' '}
                <strong>
                  replacement of the affected product, a refund to the original payment method, or
                  store credit/gift card
                </strong>
                , where applicable. In a multi-item order, only the affected
                product(s) will be considered for replacement or refund.
              </p>
            </section>

            {/* Refunds */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Refunds
              </h2>

              <p>
                Refunds are approved for orders cancelled before dispatch, and
                for products that are{' '}
                <strong>
                  damaged, incorrect, missing after verification, expired, or found to have a genuine manufacturing or packaging defect
                </strong>
                .
              </p>

              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>
                  Prepaid orders are refunded to the original payment source
                  within <strong>5–7 business days</strong>.
                </li>
                <li>
                  Cash on Delivery orders are refunded as a <strong>gift card</strong>.
                </li>
                <li>
                  Approved replacements are generally delivered within{' '}
                  <strong>3–7 business days</strong> after verification, subject to
                  product availability and serviceability.
                </li>
              </ul>

              <p className="mt-4">A request may not be approved if it is:</p>

              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Reported after 48 hours</li>
                <li>Missing the required proof</li>
                <li>For a product that has been significantly consumed or intentionally damaged</li>
                <li>Related only to personal taste or preference</li>
                <li>
                  Based on natural variation in colour, aroma, texture,
                  consistency, or taste
                </li>
              </ul>

              <p className="mt-4">
                Because our products are made from natural ingredients, some{' '}
                <strong>
                  batch-to-batch variation is expected and is not considered a defect
                </strong>
                .
              </p>
            </section>

          </div>
        </div>
      </motion.section>

    </div>
  )
}
