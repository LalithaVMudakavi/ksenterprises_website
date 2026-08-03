



"use client";

import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, CircleCheck, CookingPot, Droplets, Handshake, Leaf, Milk, ShieldCheck, Sprout, Trees, Truck, Wheat } from "lucide-react";
import { useRouter } from "next/navigation";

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
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};


export default function AboutPage() {
   const router = useRouter()

  const features = [
  {
    icon: Leaf,
    title: "100% Organic",
    desc: "No chemicals or artificial preservatives.",
  },
  {
    icon: Droplets,
    title: "Traditional Processing",
    desc: "Cold & wood pressed methods.",
  },
  {
    icon: BadgeCheck,
    title: "Premium Quality",
    desc: "Every batch is quality checked.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Fresh products delivered quickly.",
  },
];

const products = [
  {
    title: "Wood-Pressed Oils",
    icon: Droplets,
    description:
      "Traditionally extracted oils using wooden ghani methods that preserve nutrients, aroma and natural taste.",
    color: "bg-green-50",
    items: [
      "Groundnut Oil",
      "Coconut Oil",
      "Sesame Oil",
      "Sunflower Oil",
      "Mustard Oil",
      "Safflower Oil",
    ],
  },

  {
    title: "Healthy Foods",
    icon: Wheat,
    description:
      "Nutritious foods made using traditional methods without preservatives or artificial ingredients.",
    color: "bg-yellow-50",
    items: [
      "Jaggary",
      "Natural Jaggery Powder",
      "Malnad Semi-Solid Jaggery",
      "Dry Fruits",
      "Groundnut",
      "Coconut",
      "Turmeric Powder",
      "Pink Rock Salt"
    ],
  },

  {
    title: "Pure Ghee",
    icon: CookingPot,
    description:
      "Premium quality traditional ghee prepared with authentic methods for rich taste and nutrition.",
    color: "bg-orange-50",
    items: [
      "Cow Ghee",
      "Buffalo Ghee",
    ],
  },

  {
    title: "Natural Honey",
    icon: Milk,
    description:
      "Raw honey collected naturally without additives, retaining enzymes and natural sweetness.",
    color: "bg-amber-50",
    items: [
      "Natural Honey",
    ],
  },

  {
    title: "Butter",
    icon: Milk,
    description:
      "Fresh butter prepared from high-quality milk using traditional churning methods.",
    color: "bg-sky-50",
    items: [
      "Cow Butter",
      "Farm Butter",
      "Fresh Butter",
    ],
  },
];
  
const commitments = [
  {
    icon: Leaf,
    title: "Organic & Natural",
    description:
      "We carefully select products that are naturally grown without harmful chemicals or preservatives.",
  },
  {
    icon: Handshake,
    title: "Trusted Farmers",
    description:
      "Working directly with experienced farmers to ensure authenticity and fair trade practices.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "Every product undergoes strict quality checks before reaching your family.",
  },
  {
    icon: Trees,
    title: "Sustainable Farming",
    description:
      "Supporting environmentally friendly farming methods for a healthier future.",
  },
];

  return (
    <div className="space-y-16 pb-12">

     <motion.section
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}
   className="max-w-4xl mx-auto text-center py-4">

    <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-3">
    <span className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
      About Organic Health
    </span>
  </div>

   <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-3">
      Pure Organic Products For A Healthier Lifestyle
  </h1>

    <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
            We are committed to delivering authentic organic products made using
            traditional methods that preserve purity, nutrition, and natural wellness.
    </p>
</motion.section>

     
{/* =========================
  Mission & Why Choose Us
========================= */}

<motion.section
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}
   className="-mt-6">

 <motion.div
  variants={stagger}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }} 
  className="grid grid-cols-1 lg:grid-cols-5 gap-8">

    {/* ================= LEFT ================= */}

    <div className="lg:col-span-3">

      <div className="rounded-[32px] border border-[#e8ece9] bg-white p-6 sm:p-8 lg:p-10 shadow-sm hover:shadow-xl transition-all duration-500">

        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#173d31]/10">

          <Sprout className="h-8 w-8 text-[#173d31]" />

        </div>

        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-[#173d31]">

          Our Mission

        </p>

        <h2 className="mt-3 text-3xl font-black text-[#173d31] leading-tight lg:text-4xl">

          Bringing Nature's Goodness
          To Every Home

        </h2>

        <p className="mt-6 text-gray-600 leading-8">

          At <span className="font-semibold text-[#173d31]">KS Enterprises</span>,
          we are committed to providing authentic organic products that
          preserve traditional food values while promoting healthier lifestyles.

        </p>

        <p className="mt-5 text-gray-600 leading-8">

          Every product is sourced from trusted farmers and processed using
          traditional techniques without harmful chemicals or artificial additives,
          ensuring purity, nutrition and natural taste.

        </p>

        {/* Cards */}

        <div className="mt-10 grid gap-5 sm:grid-cols-2">

          {[
            {
              title: "Natural Ingredients",
              desc: "Only pure and carefully selected ingredients.",
              icon: Leaf,
            },
            {
              title: "Traditional Processing",
              desc: "Wood pressed & naturally processed.",
              icon: Droplets,
            },
            {
              title: "Healthy Lifestyle",
              desc: "Supporting better nutrition every day.",
              icon: BadgeCheck,
            },
            {
              title: "Trusted Farmers",
              desc: "Directly sourced from reliable farms.",
              icon: Truck,
            },
          ].map((item, index) => {

            const Icon = item.icon;

            return (

              <div
                key={index}
                className="rounded-2xl border border-[#edf2ee] p-5 hover:border-[#173d31] hover:shadow-lg transition-all duration-300"
              >

                <div className="flex items-start gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#173d31]/10">

                    <Icon className="h-6 w-6 text-[#173d31]" />

                  </div>

                  <div>

                    <h3 className="font-bold text-[#173d31]">

                      {item.title}

                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-600">

                      {item.desc}

                    </p>

                  </div>

                </div>

              </div>

            );

          })}

        </div>

      </div>

    </div>

    {/* ================= RIGHT ================= */}

    <div className="lg:col-span-2">

      <div className="rounded-[32px] bg-gradient-to-br from-[#173d31] via-[#245443] to-[#2d6b51] p-8 text-white h-full">

        <p className="text-sm uppercase tracking-[0.25em] text-[#f3df9b] font-semibold">

          Why Choose Us

        </p>

        <h2 className="mt-4 text-3xl font-black">

          Trusted By
          Thousands
          Of Families

        </h2>

        <p className="mt-6 text-white/80 leading-7">

          We combine traditional processing methods with
          uncompromised quality standards to deliver products
          that families can trust every single day.

        </p>

        <div className="mt-10 space-y-4">

          {features.map((item, index) => {

            const Icon = item.icon;

            return (

              <div
                key={index}
                className="group rounded-2xl bg-white/10 backdrop-blur-md p-4 transition-all duration-300 hover:bg-white/20 hover:translate-x-2"
              >

                <div className="flex gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">

                    <Icon className="h-6 w-6 text-[#f3df9b]" />

                  </div>

                  <div>

                    <h3 className="font-bold">

                      {item.title}

                    </h3>

                    <p className="mt-1 text-sm text-white/80 leading-6">

                      {item.desc}

                    </p>

                  </div>

                </div>

              </div>

            );

          })}

        </div>

      </div>

    </div>

  </motion.div>

</motion.section>

{/* <section className="mt-2">

  <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

    {[
      {
        number: "100%",
        label: "Organic Products",
      },
      {
        number: "500+",
        label: "Happy Customers",
      },
      {
        number: "50+",
        label: "Farm Partners",
      },
      {
        number: "10+",
        label: "Product Categories",
      },
    ].map((item, index) => (

      <div
        key={index}
        className="rounded-3xl border border-[#e7ece8] bg-white p-6 text-center shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
      >

        <h3 className="text-3xl font-black text-[#173d31]">

          {item.number}

        </h3>

        <p className="mt-2 text-sm text-gray-600">

          {item.label}

        </p>

      </div>

    ))}

  </div>

</section> */}


      {/* Products Section */}
  {/* ==========================================
                OUR PRODUCTS
========================================== */}

{/* <section className="py-20">

  <div className="max-w-3xl mx-auto text-center">

    <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-2">

      <Leaf className="mr-2 h-4 w-4 text-primary" />

      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">

        Our Products

      </span>

    </div>

    <h2 className="mt-6 text-3xl font-black text-[#173d31] md:text-4xl lg:text-5xl">

      Naturally Crafted For
      Everyday Wellness

    </h2>

    <p className="mt-5 text-gray-600 leading-8">

      Explore our wide range of traditional organic products
      carefully sourced and processed to preserve purity,
      nutrition and authentic taste.

    </p>

  </div>

  <div className="mt-14 grid gap-7 sm:grid-cols-2 xl:grid-cols-3">

    {products.map((product, index) => {

      const Icon = product.icon;

      return (

        <div
          key={index}
          className="group rounded-[30px] border border-[#e8ece9] bg-white overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
        > */}

          {/* Header */}

          {/* <div className={`${product.color} p-8`}>

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">

              <Icon className="h-8 w-8 text-[#173d31]" />

            </div>

            <h3 className="mt-6 text-2xl font-bold text-[#173d31]">

              {product.title}

            </h3>

            <p className="mt-3 text-gray-600 leading-7">

              {product.description}

            </p>

          </div> */}

          {/* Products */}

          {/* <div className="p-7">

            <div className="space-y-3">

              {product.items.map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-3 transition-all duration-300 hover:bg-green-50"
                >

                  <CircleCheck className="h-5 w-5 text-green-600 shrink-0" />

                  <span className="text-sm font-medium text-gray-700">

                    {item}

                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      );

    })}

  </div>

</section> */}

      {/* Commitment Section */}
    {/* ==========================================
            OUR COMMITMENT
========================================== */}

<motion.section
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}
   className="py-20">

  <div className="max-w-3xl mx-auto text-center">

    <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-2">

      <Leaf className="mr-2 h-4 w-4 text-primary" />

      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">

        Our Commitment

      </span>

    </div>

    <h2 className="mt-6 text-3xl md:text-4xl lg:text-5xl font-black text-[#173d31]">

      Built On Trust,
      Quality &
      Sustainability

    </h2>

    <p className="mt-5 text-gray-600 leading-8">

      Everything we do is guided by our commitment to purity,
      transparency and delivering healthy products that families
      can trust.

    </p>

  </div>

  <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-4">

    {commitments.map((item) => {

      const Icon = item.icon;

      return (

        <div
          key={item.title}
          className="group rounded-[30px] border border-[#e8ece9] bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
        >

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#173d31]/10 group-hover:bg-[#173d31] transition">

            <Icon className="h-8 w-8 text-[#173d31] group-hover:text-white transition" />

          </div>

          <h3 className="mt-6 text-2xl font-bold text-[#173d31]">

            {item.title}

          </h3>

          <p className="mt-4 text-gray-600 leading-7">

            {item.description}

          </p>

        </div>

      );

    })}

  </div>

</motion.section>

{/* ==========================================
                  CTA
========================================== */}

<motion.section
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}
  className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#173d31] via-[#245443] to-[#2e6d53] py-16 px-8 lg:px-16 text-center text-white">

  <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#f3df9b]/10 blur-3xl" />

  <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

  <div className="relative max-w-4xl mx-auto">

    <h2 className="text-3xl md:text-5xl font-black leading-tight">

      Experience The Goodness
      Of Pure Organic Living

    </h2>

    <p className="mt-6 text-white/80 text-lg leading-8">

      Discover premium wood-pressed oils, healthy foods,
      pure ghee, natural honey and farm fresh butter,
      crafted with traditional methods for your family.

    </p>

    <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">

      <button   onClick={() => router.push('/products')}
       className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f3df9b] px-7 py-4 font-semibold text-[#173d31] transition hover:scale-105 cursor-pointer">

        Explore Products

        <ArrowRight className="h-5 w-5" />

      </button>
      
    </div>

  </div>

</motion.section>
    </div>
  )
}

