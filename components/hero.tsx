

// 'use client'

// import Link from 'next/link'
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

// export function Hero() {
//   return (
//     <motion.section
//       variants={fadeUp}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, amount: 0.2 }}
//       className="
//         relative
//         overflow-hidden
//         rounded-[24px]
//         sm:rounded-[30px]
//         lg:rounded-[40px]
//         mb-10
//         w-full
//         lg:w-[calc(100%+130px)]
//         ml-0
//         lg:ml-[-60px]
//         min-h-[650px]
//         sm:min-h-[620px]
//         lg:min-h-[560px]
//       "
//     >

//       {/* Background Image */}
//       <div
//         className="absolute inset-0 bg-cover bg-center"
//         style={{
//           backgroundImage: `url('/images/hero-image.png')`,
//         }}
//       />

//       {/* Overlay */}
//       <div className="
//         absolute inset-0
//         bg-linear-to-r
//         from-[#173d31]/95
//         via-[#173d31]/80
//         to-[#173d31]/20
//       " />

//       {/* Content */}
//       <div className="
//         relative z-10
//         w-full h-full
//         flex items-center
//       ">
//         <div className="
//           w-full
//           px-6
//           sm:px-10
//           lg:px-16
//           py-12
//           lg:py-10
//         ">
//           <div className="max-w-xl lg:max-w-2xl">

//             {/* Badge */}
//             <div className="
//               inline-flex
//               items-center
//               rounded-full
//               bg-[#f3df9b]
//               px-4 py-2
//               mb-4
//               shadow-lg
//             ">
//               <span className="
//                 text-[#214d3c]
//                 font-bold
//                 tracking-wide
//                 text-xs sm:text-sm
//               ">
//                 🌿 ORGANIC & NATURAL
//               </span>
//             </div>

//             {/* Heading */}
//             <h1 className="
//               text-3xl
//               sm:text-3xl
//               md:text-5xl
//               lg:text-6xl
//               font-black
//               leading-[1.05]
//               text-white
//               drop-shadow-xl
//             ">
//               Pure Organic

//               <span className="
//                 block
//                 text-[#f3df9b]
//                 mt-1
//               ">
//                 Health Products
//               </span>
//             </h1>

//             {/* Description */}
//             <p className="
//               mt-5
//               text-sm
//               sm:text-sm
//               md:text-lg
//               text-gray-100
//               leading-7
//               max-w-xl
//             ">
//               Wood-pressed oils, pure ghee, raw honey,
//               and Ayurvedic wellness products.
//               100% organic, chemical-free,
//               and traditionally crafted.
//             </p>

//             {/* Buttons */}
//             <div className="
//               flex
//               flex-row
//               gap-3
//               mt-7
//               w-full
//               sm:w-auto
//             ">
//               <Link
//                 href="/products"
//                 className="
//                   flex-1
//                   sm:flex-none
//                   px-4 sm:px-7
//                   py-3
//                   bg-[#f3df9b]
//                   text-[#173d31]
//                   rounded-2xl
//                   font-bold
//                   text-sm sm:text-base
//                   hover:scale-105
//                   hover:shadow-2xl
//                   transition-all duration-300
//                   text-center
//                 "
//               >
//                 Shop Now
//               </Link>

//               <Link
//                 href="#categories"
//                 className="
//                   flex-1
//                   sm:flex-none
//                   px-4 sm:px-7
//                   py-3
//                   border-2 border-white/80
//                   text-white
//                   rounded-2xl
//                   font-bold
//                   text-sm sm:text-base
//                   hover:bg-white/10
//                   transition-all duration-300
//                   text-center
//                   backdrop-blur-sm
//                 "
//               >
//                 Explore Categories
//               </Link>
//             </div>

//             {/* Trust Cards */}
//             <div className="
//               grid
//               grid-cols-1
//               md:grid-cols-3
//               gap-4
//               mt-8
//               max-w-2xl
//             ">

//               {/* Organic */}
//               <div className="
//                 bg-white/10
//                 backdrop-blur-md
//                 border border-white/20
//                 rounded-2xl
//                 p-3 sm:p-3.5
//                 flex items-center gap-3
//               ">
//                 <div className="
//                   w-10 h-10
//                   sm:w-11 sm:h-11
//                   rounded-xl
//                   bg-white/10
//                   flex items-center justify-center
//                   text-xl
//                 ">
//                   🌿
//                 </div>

//                 <div>
//                   <p className="font-bold text-white text-sm">
//                     100% Organic
//                   </p>
//                   <p className="text-xs text-gray-200">
//                     Pure & Natural
//                   </p>
//                 </div>
//               </div>

//               {/* Chemical Free */}
//               <div className="
//                 bg-white/10
//                 backdrop-blur-md
//                 border border-white/20
//                 rounded-2xl
//                 p-3.5
//                 flex items-center gap-3
//               ">
//                 <div className="
//                   w-11 h-11
//                   rounded-xl
//                   bg-white/10
//                   flex items-center justify-center
//                   text-xl
//                 ">
//                   🔬
//                 </div>

//                 <div>
//                   <p className="font-bold text-white text-sm">
//                     Chemical-Free
//                   </p>
//                   <p className="text-xs text-gray-200">
//                     Safe & Healthy
//                   </p>
//                 </div>
//               </div>

//               {/* Quality */}
//               <div className="
//                 bg-white/10
//                 backdrop-blur-md
//                 border border-white/20
//                 rounded-2xl
//                 p-3.5
//                 flex items-center gap-3
//               ">
//                 <div className="
//                   w-11 h-11
//                   rounded-xl
//                   bg-white/10
//                   flex items-center justify-center
//                   text-xl
//                 ">
//                   🏆
//                 </div>

//                 <div>
//                   <p className="font-bold text-white text-sm">
//                     Certified Grade
//                   </p>
//                   <p className="text-xs text-gray-200">
//                     Premium Quality
//                   </p>
//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>
//       </div>
//     </motion.section>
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

export function Hero() {
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="
        relative
        overflow-hidden
        rounded-[24px]
        sm:rounded-[30px]
        lg:rounded-[40px]
        mb-10
        w-full
        lg:w-[calc(100%+130px)]
        ml-0
        lg:ml-[-60px]
        min-h-0
        lg:min-h-[560px]
      "
    >

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('/images/hero-image.png')`,
        }}
      />

      {/* Overlay */}
      <div className="
        absolute inset-0
        bg-gradient-to-r
        from-[#173d31]/95
        via-[#173d31]/80
        to-[#173d31]/20
      " />

      {/* Content */}
      <div className="
        relative z-10
        w-full
        flex items-center
      ">
        <div className="
          w-full
          px-5
          py-9
          sm:px-10
          sm:py-12
          lg:px-16
          lg:py-10
        ">
          <div className="max-w-xl lg:max-w-2xl">

            {/* Badge */}
            <div className="
              inline-flex
              items-center
              rounded-full
              bg-[#f3df9b]
              px-3
              sm:px-4
              py-2
              mb-4
              shadow-lg
            ">
              <span className="
                text-[#214d3c]
                font-bold
                tracking-wide
                text-[11px]
                sm:text-sm
              ">
                🌿 ORGANIC & NATURAL
              </span>
            </div>

            {/* Heading */}
            <h1 className="
              text-[32px]
              sm:text-3xl
              md:text-5xl
              lg:text-6xl
              font-black
              leading-[1.08]
              text-white
              drop-shadow-xl
            ">
              Pure Organic

              <span className="
                block
                text-[#f3df9b]
                mt-1
              ">
                Health Products
              </span>
            </h1>

            {/* Description */}
            <p className="
              mt-4
              sm:mt-5
              text-sm
              sm:text-sm
              md:text-lg
              text-gray-100
              leading-7
              max-w-xl
            ">
              Wood-pressed oils, pure ghee, raw honey,
              and Ayurvedic wellness products.
              100% organic, chemical-free,
              and traditionally crafted.
            </p>

            {/* BUTTONS */}
            <div className="
              grid
              grid-cols-2
              gap-3
              mt-6
              sm:mt-7
              w-full
              sm:flex
            ">

              {/* Shop Now */}
              <Link
                href="/products"
                className="
                  flex
                  items-center
                  justify-center
                  min-h-[54px]
                  sm:min-h-0
                  px-3
                  sm:px-7
                  py-3
                  bg-[#f3df9b]
                  text-[#173d31]
                  rounded-xl
                  sm:rounded-2xl
                  font-bold
                  text-sm
                  sm:text-base
                  whitespace-nowrap
                  hover:scale-105
                  hover:shadow-2xl
                  transition-all duration-300
                  text-center
                  sm:flex-none
                "
              >
                Shop Now
              </Link>

              {/* Explore Categories */}
              <Link
                href="#categories"
                className="
                  flex
                  items-center
                  justify-center
                  min-h-[54px]
                  sm:min-h-0
                  px-3
                  sm:px-7
                  py-3
                  border-2
                  border-white/80
                  text-white
                  rounded-xl
                  sm:rounded-2xl
                  font-bold
                  text-sm
                  sm:text-base
                  hover:bg-white/10
                  transition-all duration-300
                  text-center
                  backdrop-blur-sm
                  sm:flex-none
                "
              >
                Explore Categories
              </Link>

            </div>

            {/* TRUST CARDS */}
            <div className="
              grid
              grid-cols-2
              md:grid-cols-3
              gap-3
              sm:gap-4
              mt-6
              sm:mt-8
              max-w-2xl
            ">

              {/* Organic */}
              <div className="
                bg-white/10
                backdrop-blur-md
                border border-white/20
                rounded-xl
                sm:rounded-2xl
                p-3
                sm:p-3.5
                flex
                items-center
                gap-2
                sm:gap-3
              ">
                <div className="
                  w-9 h-9
                  sm:w-11 sm:h-11
                  shrink-0
                  rounded-xl
                  bg-white/10
                  flex items-center justify-center
                  text-lg
                  sm:text-xl
                ">
                  🌿
                </div>

                <div className="min-w-0">
                  <p className="font-bold text-white text-xs sm:text-sm">
                    100% Organic
                  </p>
                  <p className="text-[10px] sm:text-xs text-gray-200">
                    Pure & Natural
                  </p>
                </div>
              </div>

              {/* Chemical Free */}
              <div className="
                bg-white/10
                backdrop-blur-md
                border border-white/20
                rounded-xl
                sm:rounded-2xl
                p-3
                sm:p-3.5
                flex
                items-center
                gap-2
                sm:gap-3
              ">
                <div className="
                  w-9 h-9
                  sm:w-11 sm:h-11
                  shrink-0
                  rounded-xl
                  bg-white/10
                  flex items-center justify-center
                  text-lg
                  sm:text-xl
                ">
                  🔬
                </div>

                <div className="min-w-0">
                  <p className="font-bold text-white text-xs sm:text-sm">
                    Chemical-Free
                  </p>
                  <p className="text-[10px] sm:text-xs text-gray-200">
                    Safe & Healthy
                  </p>
                </div>
              </div>

              {/* Quality */}
              <div className="
                bg-white/10
                backdrop-blur-md
                border border-white/20
                rounded-xl
                sm:rounded-2xl
                p-3
                sm:p-3.5
                flex
                items-center
                gap-2
                sm:gap-3
                col-span-2
                md:col-span-1
              ">
                <div className="
                  w-9 h-9
                  sm:w-11 sm:h-11
                  shrink-0
                  rounded-xl
                  bg-white/10
                  flex items-center justify-center
                  text-lg
                  sm:text-xl
                ">
                  🏆
                </div>

                <div className="min-w-0">
                  <p className="font-bold text-white text-xs sm:text-sm">
                    Certified Grade
                  </p>
                  <p className="text-[10px] sm:text-xs text-gray-200">
                    Premium Quality
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
