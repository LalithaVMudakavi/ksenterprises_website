// 'use client'

// import { motion } from 'framer-motion'

// const fadeUp = {
//   hidden: {
//     opacity: 0,
//     y: 40,
//   },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.7,
//     },
//   },
// }


// export default function CancellationPage() {
//   return (
//     <div className="space-y-16 pb-12">
//       <section className="max-w-4xl mx-auto text-center py-4">
//         <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-3">
//           <span className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
//             Orders
//           </span>
//         </div>
//         <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-3">
//           Cancellation Policy
//         </h1>
//         <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
//           Find out when an order can be cancelled and how refunds for cancelled
//           orders are handled.
//         </p>
//       </section>

//       <section className="-mt-10">
//         <div className="rounded-4xl border border-border bg-card/70 backdrop-blur-sm p-6 md:p-10 lg:p-12">
//           <div className="space-y-8 text-muted-foreground leading-8">
//             <p>
//               Customers can cancel an order any time before it is dispatched.
//               Once cancelled, the amount is refunded to the original payment
//               mode within 5–7 business days, subject to your bank or payment
//               partner&apos;s timelines.
//             </p>
//             <p>
//               Once an order has been dispatched, it can no longer be cancelled.
//               If a prepaid order is cancelled after dispatch, a cancellation
//               charge applies based on order value:
//             </p>
//             <ul className="list-disc pl-6 space-y-2">
//               <li>₹49 for orders up to ₹499</li>
//               <li>₹79 for orders between ₹500 and ₹999</li>
//               <li>₹99 for orders above ₹999</li>
//             </ul>
//             <p>
//               KS Enterprises reserves the right to cancel or refuse any order for
//               reasons including, but not limited to, non-availability of stock,
//               pricing or listing errors, or issues identified with the personal
//               or financial details provided by the customer.
//             </p>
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

export default function CancellationPage() {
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
            Orders
          </span>
        </div>

        <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-3">
          Cancellation Policy
        </h1>

        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
          Find out when an order can be cancelled and how refunds for cancelled
          orders are handled.
        </p>
      </motion.section>

      {/* Cancellation Policy Content */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="-mt-10"
      >
        <div className="rounded-4xl border border-border bg-card/70 backdrop-blur-sm p-6 md:p-10 lg:p-12">
          <div className="space-y-8 text-muted-foreground leading-8">
            <p>
              Customers can cancel an order any time before it is dispatched.
              Once cancelled, the amount is refunded to the original payment
              mode within 5–7 business days, subject to your bank or payment
              partner&apos;s timelines.
            </p>

            <p>
              Once an order has been dispatched, it can no longer be cancelled.
              If a prepaid order is cancelled after dispatch, a cancellation
              charge applies based on order value:
            </p>

            <ul className="list-disc pl-6 space-y-2">
              <li>₹49 for orders up to ₹499</li>
              <li>₹79 for orders between ₹500 and ₹999</li>
              <li>₹99 for orders above ₹999</li>
            </ul>

            <p>
              KS Enterprises reserves the right to cancel or refuse any order for
              reasons including, but not limited to, non-availability of stock,
              pricing or listing errors, or issues identified with the personal
              or financial details provided by the customer.
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  )
}
