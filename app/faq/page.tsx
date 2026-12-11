// 'use client'

// import { useState } from 'react'
// import { ChevronDown, Mail, Phone, Clock, Search, MessageCircle } from 'lucide-react'

// const faqs = [
//   {
//     question: 'Are your products 100% organic?',
//     answer:
//       'Yes! All our products are 100% organic and certified by recognized organic certification bodies. We maintain complete transparency in our sourcing and production processes.',
//   },
//   {
//     question: 'What does "cold-pressed" or "wood-pressed" mean?',
//     answer:
//       'Cold-pressing and wood-pressing are traditional methods that extract oils without using heat or chemical solvents. This preserves all the natural nutrients, enzymes, and beneficial compounds in the oil.',
//   },
//   {
//     question: 'Is A2 ghee better than regular ghee?',
//     answer:
//       'A2 ghee comes from A2 cows and contains A2 milk proteins, which are easier to digest. Many people find A2 ghee more beneficial for digestive health and gut wellness compared to regular ghee.',
//   },
//   {
//     question: 'Do you offer free shipping?',
//     answer:
//       'Yes! We offer free shipping on all orders above ₹1,000. Orders below ₹1,000 have a flat shipping charge of ₹100.',
//   },
//   {
//     question: 'How long does delivery take?',
//     answer:
//       'Delivery typically takes 5-7 business days across major Indian cities. We work with reliable courier partners to ensure safe and timely delivery of your products.',
//   },
//   {
//     question: 'What is your return policy?',
//     answer:
//       'We offer a 30-day money-back guarantee. If you&apos;re not satisfied with any product, you can return it for a full refund.',
//   },
//   {
//     question: 'How should I store these products?',
//     answer:
//       'Cold-pressed oils should be stored in a cool, dark place away from direct sunlight. Ghee can be kept at room temperature or refrigerated.',
//   },
//   {
//     question: 'Are these products suitable for all ages?',
//     answer:
//       'Most of our products are suitable for all ages. However, raw honey should not be given to babies under 12 months.',
//   },
// ]

// function FAQItem({
//   question,
//   answer,
//   isOpen,
//   onToggle,
// }: {
//   question: string
//   answer: string
//   isOpen: boolean
//   onToggle: () => void
// }) {
//   return (
//     <div className="group rounded-2xl border border-border bg-card/70 backdrop-blur-sm overflow-hidden hover:shadow-xl transition-all duration-300">
      
//       <button
//         onClick={onToggle}
//         className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
//       >
//         <h3 className="text-base md:text-lg font-semibold text-foreground leading-7">
//           {question}
//         </h3>

//         <div
//           className={`w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 transition-all duration-300 ${
//             isOpen ? 'rotate-180 bg-primary text-primary-foreground' : ''
//           }`}
//         >
//           <ChevronDown size={18} />
//         </div>
//       </button>

//       <div
//         className={`grid transition-all duration-300 ease-in-out ${
//           isOpen
//             ? 'grid-rows-[1fr] opacity-100'
//             : 'grid-rows-[0fr] opacity-0'
//         }`}
//       >
//         <div className="overflow-hidden">
//           <div className="px-6 pb-6 pt-1 border-t border-border/50">
//             <p className="text-muted-foreground leading-8 text-[15px]">
//               {answer}
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default function FAQPage() {
//   const [openIndex, setOpenIndex] = useState<number | null>(0)

//   return (
//     <div className="space-y-16 pb-12">

//       <section className="max-w-4xl mx-auto text-center py-4">

//         <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-3">
//          <span className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
//            FAQ & Support
//          </span>
//        </div>

//         <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-3">
//           Frequently Asked Questions
//         </h1>

//          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
//          Find quick answers about our products, shipping, orders, returns and organic
//          ingredients.
//          </p>

//       </section>

  
//     <section className="max-w-6xl -mt-10">

//       <div className="space-y-4">

//         {faqs.map((faq, index) => (
//           <FAQItem
//             key={index}
//             question={faq.question}
//             answer={faq.answer}
//             isOpen={openIndex === index}
//             onToggle={() =>
//               setOpenIndex(openIndex === index ? null : index)
//             }
//           />
//         ))}
//       </div>
//     </section>

//     {/* Support Section */}
//     <section className="relative overflow-hidden rounded-4xl border border-border bg-linear-to-br from-primary/5 via-background to-primary/10 p-8 md:p-12">

//       <div className="max-w-7xl mx-auto text-center">

//         <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-4xl mx-auto mb-4">
//           <MessageCircle className="h-8 w-8 text-primary"/>
//         </div>

//         <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-1">
//           Still Have Questions?
//         </h2>

//         <p className="text-base text-gray-600 mb-10 max-w-2xl mx-auto">
//           Our customer support team is always ready to help you with product
//           information, orders, delivery, and more.
//         </p>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

//           {/* Email */}
//           <div className="rounded-3xl bg-background/70 backdrop-blur-sm border border-border p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">

//             <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
//               <Mail className="text-primary" size={24} />
//             </div>

//             <h3 className="text-lg font-bold text-foreground mb-2">
//               Email Support
//             </h3>

//             <p className="text-sm text-muted-foreground mb-3">
//               Reach us anytime via email
//             </p>

//             <p className="font-medium text-foreground break-all">
//               support@organichealth.com
//             </p>
//           </div>

//           {/* Phone */}
//           <div className="rounded-3xl bg-background/70 backdrop-blur-sm border border-border p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">

//             <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
//               <Phone className="text-primary" size={24} />
//             </div>

//             <h3 className="text-lg font-bold text-foreground mb-2">
//               Phone Support
//             </h3>

//             <p className="text-sm text-muted-foreground mb-3">
//               Talk to our support team
//             </p>

//             <p className="font-medium text-foreground">
//               +91 (123) 456-7890
//             </p>
//           </div>

//           {/* Hours */}
//           <div className="rounded-3xl bg-background/70 backdrop-blur-sm border border-border p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">

//             <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
//               <Clock className="text-primary" size={24} />
//             </div>

//             <h3 className="text-lg font-bold text-foreground mb-2">
//               Working Hours
//             </h3>

//             <p className="text-sm text-muted-foreground mb-3">
//               Customer support timings
//             </p>

//             <p className="font-medium text-foreground">
//               Mon - Fri • 9AM - 6PM
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   </div>
// )
// }


'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ChevronDown,
  Mail,
  Phone,
  Clock,
  MessageCircle,
} from 'lucide-react'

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

const faqs = [
  {
    question: 'Are your products 100% organic?',
    answer:
      'Yes! All our products are 100% organic and certified by recognized organic certification bodies. We maintain complete transparency in our sourcing and production processes.',
  },
  {
    question: 'What does "cold-pressed" or "wood-pressed" mean?',
    answer:
      'Cold-pressing and wood-pressing are traditional methods that extract oils without using heat or chemical solvents. This preserves all the natural nutrients, enzymes, and beneficial compounds in the oil.',
  },
  {
    question: 'Is A2 ghee better than regular ghee?',
    answer:
      'A2 ghee comes from A2 cows and contains A2 milk proteins, which are easier to digest. Many people find A2 ghee more beneficial for digestive health and gut wellness compared to regular ghee.',
  },
  {
    question: 'Do you offer free shipping?',
    answer:
      'Yes! We offer free shipping on all orders above ₹1,000. Orders below ₹1,000 have a flat shipping charge of ₹100.',
  },
  {
    question: 'How long does delivery take?',
    answer:
      'Delivery typically takes 5-7 business days across major Indian cities. We work with reliable courier partners to ensure safe and timely delivery of your products.',
  },
  {
    question: 'What is your return policy?',
    answer:
      "We offer a  48 hours money-back guarantee. If you're not satisfied with any product, you can return it for a full refund.",
  },
  {
    question: 'How should I store these products?',
    answer:
      'Cold-pressed oils should be stored in a cool, dark place away from direct sunlight. Ghee can be kept at room temperature or refrigerated.',
  },
  {
    question: 'Are these products suitable for all ages?',
    answer:
      'Most of our products are suitable for all ages. However, raw honey should not be given to babies under 12 months.',
  },
]

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="group rounded-2xl border border-border bg-card/70 backdrop-blur-sm overflow-hidden hover:shadow-xl transition-all duration-300">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <h3 className="text-base md:text-lg font-semibold text-foreground leading-7">
          {question}
        </h3>

        <div
          className={`w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 transition-all duration-300 ${
            isOpen ? 'rotate-180 bg-primary text-primary-foreground' : ''
          }`}
        >
          <ChevronDown size={18} />
        </div>
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen
            ? 'grid-rows-[1fr] opacity-100'
            : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-6 pt-1 border-t border-border/50">
            <p className="text-muted-foreground leading-8 text-[15px]">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="space-y-16 pb-12">

      {/* FAQ Heading */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-4xl mx-auto text-center py-4"
      >
        <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-3">
          <span className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
            FAQ & Support
          </span>
        </div>

        <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-3">
          Frequently Asked Questions
        </h1>

        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
          Find quick answers about our products, shipping, orders, returns and organic
          ingredients.
        </p>
      </motion.section>

      {/* FAQ List */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-6xl -mt-10"
      >
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            />
          ))}
        </div>
      </motion.section>

      {/* Support Section */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative overflow-hidden rounded-4xl border border-border bg-linear-to-br from-primary/5 via-background to-primary/10 p-8 md:p-12"
      >
        <div className="max-w-7xl mx-auto text-center">

          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-4xl mx-auto mb-4">
            <MessageCircle className="h-8 w-8 text-primary" />
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-1">
            Still Have Questions?
          </h2>

          <p className="text-base text-gray-600 mb-10 max-w-2xl mx-auto">
            Our customer support team is always ready to help you with product
            information, orders, delivery, and more.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Email */}
            <div className="rounded-3xl bg-background/70 backdrop-blur-sm border border-border p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <Mail className="text-primary" size={24} />
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2">
                Email Support
              </h3>

              <p className="text-sm text-muted-foreground mb-3">
                Reach us anytime via email
              </p>

              <p className="font-medium text-foreground break-all">
               support@kswoodpressedoil.com
              </p>
            </div>

            {/* Phone */}
            <div className="rounded-3xl bg-background/70 backdrop-blur-sm border border-border p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <Phone className="text-primary" size={24} />
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2">
                Phone Support
              </h3>

              <p className="text-sm text-muted-foreground mb-3">
                Talk to our support team
              </p>

              <p className="font-medium text-foreground">
                +91 9141062999
              </p>
            </div>

            {/* Working Hours */}
            <div className="rounded-3xl bg-background/70 backdrop-blur-sm border border-border p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <Clock className="text-primary" size={24} />
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2">
                Working Hours
              </h3>

              <p className="text-sm text-muted-foreground mb-3">
                Customer support timings
              </p>

              <p className="font-medium text-foreground">
                Monday - Sunday • 10AM - 7PM
              </p>
            </div>

          </div>
        </div>
      </motion.section>

    </div>
  )
}
