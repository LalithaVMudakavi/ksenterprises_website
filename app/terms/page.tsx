// import Link from 'next/link'

// export default function TermsPage() {
//   return (
//     <div className="space-y-16 pb-12">
//       <section className="max-w-4xl mx-auto text-center py-4">
//         <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-3">
//           <span className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
//             Terms of Service
//           </span>
//         </div>
//         <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-3">
//           Terms of Service
//         </h1>
//         <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
//           Please read these Terms carefully before accessing or using our
//           website, products, and services.
//         </p>
//       </section>

//       <section className="-mt-10">
//         <div className="rounded-4xl border border-border bg-card/70 backdrop-blur-sm p-6 md:p-10 lg:p-12">
//           <div className="mb-10">
//             <p className="text-base md:text-lg leading-8 text-muted-foreground">
//               These Terms of Service (“Terms”) govern your access to and use
//               of the KS Enterprises website, products, and services. By
//               accessing or using our services, you agree to be bound by these
//               Terms.
//             </p>
//           </div>

//           <div className="space-y-10">
//             <section>
//               <h2 className="text-2xl font-bold text-foreground mb-1">
//                 1. Products and services
//               </h2>
//               <p className="text-muted-foreground leading-8">
//                 KS Enterprises offers food and consumable products through this
//                 website. Product descriptions and images are provided to help
//                 you make an informed purchase. Natural products may have
//                 variations in colour, aroma, texture, consistency, or taste
//                 between batches.
//               </p>
//             </section>

//             <section>
//               <h2 className="text-2xl font-bold text-foreground mb-1">
//                 2. Website use
//               </h2>
//               <p className="text-muted-foreground leading-8">
//                 You agree to provide accurate and complete information when
//                 placing an order or contacting us, and not to misuse the
//                 website or interfere with its operation. We do not guarantee
//                 uninterrupted website availability at all times.
//               </p>
//             </section>

//             <section>
//               <h2 className="text-2xl font-bold text-foreground mb-1">
//                 3. Orders and payments
//               </h2>
//               <p className="text-muted-foreground leading-8">
//                 By placing an order, you confirm that the billing, shipping,
//                 and payment information you provide is accurate and that you
//                 are authorized to use the selected payment method. An order
//                 confirmation acknowledges receipt of your order; KS Enterprises
//                 reserves the right to refuse or cancel an order for reasons
//                 including non-availability of stock, pricing or listing errors,
//                 or issues with the personal or financial details provided.
//               </p>
//             </section>

//             <section>
//               <h2 className="text-2xl font-bold text-foreground mb-1">
//                 4. Cancellations, shipping, returns, and refunds
//               </h2>
//               <p className="text-muted-foreground leading-8">
//                 Order cancellations, delivery issues, returns, and refunds are
//                 handled under the applicable policies. Please review our{' '}
//                 <Link href="/shipping" className="text-primary underline">
//                   Shipping Policy
//                 </Link>
//                 ,{' '}
//                 <Link href="/cancellation" className="text-primary underline">
//                   Cancellation Policy
//                 </Link>
//                 , and{' '}
//                 <Link href="/refund" className="text-primary underline">
//                   Refund Policy
//                 </Link>
//                 .
//               </p>
//             </section>

//             <section>
//               <h2 className="text-2xl font-bold text-foreground mb-1">
//                 5. Intellectual property
//               </h2>
//               <p className="text-muted-foreground leading-8">
//                 Website content, product information, trademarks, graphics,
//                 logos, and other materials are owned by KS Enterprises or its
//                 licensors. You may not copy, reproduce, distribute, modify, or
//                 use these materials without prior written consent.
//               </p>
//             </section>

//             <section>
//               <h2 className="text-2xl font-bold text-foreground mb-1">
//                 6. Limitation of liability
//               </h2>
//               <p className="text-muted-foreground leading-8">
//                 To the maximum extent permitted by applicable law, KS Enterprises
//                 is not liable for indirect, incidental, special, or
//                 consequential damages arising from your use of the website or
//                 products. Nothing in these Terms limits liability where such
//                 limitation is prohibited by law.
//               </p>
//             </section>

//             <section>
//               <h2 className="text-2xl font-bold text-foreground mb-1">
//                 7. Changes to these Terms
//               </h2>
//               <p className="text-muted-foreground leading-8">
//                 We may update these Terms from time to time. Changes take
//                 effect when posted on this page. Your continued use of the
//                 website after changes are posted means you accept the revised
//                 Terms.
//               </p>
//             </section>

//             <section>
//               <h2 className="text-2xl font-bold text-foreground mb-1">
//                 8. Contact us
//               </h2>
//               <p className="text-muted-foreground leading-8">
//                 If you have any questions regarding these Terms of Service,
//                 please contact our Customer Support team at{' '}
//                 <a
//                   href="mailto: support@ksenterprises.com"
//                   className="text-primary underline"
//                 >
//                  support@ksenterprises.com
//                 </a>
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

import Link from 'next/link'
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

export default function TermsPage() {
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
            Terms of Service
          </span>
        </div>

        <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-3">
          Terms of Service
        </h1>

        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
          Please read these Terms carefully before accessing or using our
          website, products, and services.
        </p>
      </motion.section>

      {/* Terms Content */}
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

          <div className="mb-10">
            <p className="text-base md:text-lg leading-8 text-muted-foreground">
              These Terms of Service (“Terms”) govern your access to and use
              of the KS Enterprises website, products, and services. By
              accessing or using our services, you agree to be bound by these
              Terms.
            </p>
          </div>

          <div className="space-y-10">

            {/* 1. Products and Services */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                1. Products and services
              </h2>

              <p className="text-muted-foreground leading-8">
                KS Enterprises offers food and consumable products through this
                website. Product descriptions and images are provided to help
                you make an informed purchase. Natural products may have
                variations in colour, aroma, texture, consistency, or taste
                between batches.
              </p>
            </section>


            <section>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                2. Website use
              </h2>

              <p className="text-muted-foreground leading-8">
                You agree to provide accurate and complete information when
                placing an order or contacting us, and not to misuse the
                website or interfere with its operation. We do not guarantee
                uninterrupted website availability at all times.
              </p>
            </section>

            {/* 3. Orders and Payments */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                3. Orders and payments
              </h2>

              <p className="text-muted-foreground leading-8">
                By placing an order, you confirm that the billing, shipping,
                and payment information you provide is accurate and that you
                are authorized to use the selected payment method. An order
                confirmation acknowledges receipt of your order; KS Enterprises
                reserves the right to refuse or cancel an order for reasons
                including non-availability of stock, pricing or listing errors,
                or issues with the personal or financial details provided.
              </p>
            </section>

            {/* 4. Cancellations, Shipping and Refunds */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                4. Cancellations, shipping, returns, and refunds
              </h2>

              <p className="text-muted-foreground leading-8">
                Order cancellations, delivery issues, returns, and refunds are
                handled under the applicable policies. Please review our{' '}
                <Link href="/shipping" className="text-primary underline">
                  Shipping Policy
                </Link>
                ,{' '}
                <Link href="/cancellation" className="text-primary underline">
                  Cancellation Policy
                </Link>
                , and{' '}
                <Link href="/refund" className="text-primary underline">
                  Refund Policy
                </Link>
                .
              </p>
            </section>

            {/* 5. Intellectual Property */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                5. Intellectual property
              </h2>

              <p className="text-muted-foreground leading-8">
                Website content, product information, trademarks, graphics,
                logos, and other materials are owned by KS Enterprises or its
                licensors. You may not copy, reproduce, distribute, modify, or
                use these materials without prior written consent.
              </p>
            </section>

            {/* 6. Limitation of Liability */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                6. Limitation of liability
              </h2>

              <p className="text-muted-foreground leading-8">
                To the maximum extent permitted by applicable law, KS Enterprises
                Farm is not liable for indirect, incidental, special, or
                consequential damages arising from your use of the website or
                products. Nothing in these Terms limits liability where such
                limitation is prohibited by law.
              </p>
            </section>

            {/* 7. Changes to Terms */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                7. Changes to these Terms
              </h2>

              <p className="text-muted-foreground leading-8">
                We may update these Terms from time to time. Changes take
                effect when posted on this page. Your continued use of the
                website after changes are posted means you accept the revised
                Terms.
              </p>
            </section>

            {/* 8. Contact Us */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                8. Contact us
              </h2>

              <p className="text-muted-foreground leading-8">
                If you have any questions regarding these Terms of Service,
                please contact our Customer Support team at{' '}
                <a
                  href="mailto: support@ksenterprises.com"
                  className="text-primary underline"
                >
                  support@ksenterprises.com
                </a>
                .
              </p>
            </section>

          </div>
        </div>
      </motion.section>

    </div>
  )
}
