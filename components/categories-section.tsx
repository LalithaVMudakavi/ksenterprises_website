// import Link from 'next/link'
// import { CATEGORIES } from '@/lib/products'

// const categoryEmojis: Record<string, string> = {
//   oils: '🍯',
//   ghee: '🫙',
//   honey: '🐝',
//   'healthy-foods': '🌾',
//   butter: '🧈',
// }

// const categoryDescriptions: Record<string, string> = {
//   oils: 'Wood-pressed, cold-extracted oils rich in nutrients',
//   ghee: 'Pure A2 cow ghee for digestive and gut health',
//   honey: 'Raw, unfiltered forest honey with natural enzymes',
//   'healthy-foods': 'Nutritious dry fruits, paaks, and superfoods',
//   butter: 'Pure butter for digestive and gut health',
//   medicines: 'Traditional Ayurvedic medicine and remedies',
// }

// export function CategoriesSection() {
//   return (
//     <section id="categories" className="mb-16 scroll-mt-28">
//       <div className="text-center mb-12">
//         <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
//           Shop by Category
//         </h2>
//         <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//           Explore our curated collection of organic health products
//         </p>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {Object.entries(CATEGORIES).map(([key, label]) => (
//           <Link
//             key={key}
//             href={`/products?category=${key}`}
//             className="group"
//           >
//             <div className="bg-card border border-border rounded-lg p-8 text-center hover:shadow-lg hover:border-primary/50 transition-all duration-300 h-full flex flex-col items-center justify-center gap-4 cursor-pointer">
//            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
//   {categoryEmojis[key] || '✨'}
// </div>
//               <div>
//                 <h3 className="text-xl font-bold text-foreground mb-2">
//                   {label}
//                 </h3>
//                 <p className="text-sm text-muted-foreground">
//                   {categoryDescriptions[key]}
//                 </p>
//               </div>
//               <div className="text-sm text-primary font-semibold group-hover:translate-x-2 transition-transform duration-300">
//                 Explore →
//               </div>
//             </div>
//           </Link>
//         ))}
//       </div>
//     </section>
//   )
// }



import Link from 'next/link'
import { CATEGORIES } from '@/lib/products'

const categoryEmojis: Record<string, string> = {
  oils: '🍯',
  ghee: '🫙',
  honey: '🐝',
  'healthy-foods': '🌾',
  butter: '🧈',
  medicines: '🌿',
}

const categoryDescriptions: Record<string, string> = {
  oils: 'Wood-pressed, cold-extracted oils rich in nutrients',
  ghee: 'Pure A2 cow ghee for digestive and gut health',
  honey: 'Raw, unfiltered forest honey with natural enzymes',
  'healthy-foods': 'Nutritious dry fruits, paaks, and superfoods',
  butter: 'Pure butter for digestive and gut health',
  medicines: 'Traditional Ayurvedic medicine and remedies',
}

export function CategoriesSection() {
  return (
  <section
  id="categories"
  className="py-14 sm:py-16 scroll-mt-34 md:scroll-mt-22"
>

      {/* Heading */}
      <div className="text-center mb-8">

        <span className="
          inline-flex
          items-center
          rounded-full
          bg-[#f3df9b]/20
          px-4 py-2
          text-xs
          font-semibold
          text-[#173d31]
          mb-2
        ">
          🌿 Organic Categories
        </span>

        <h2 className="
          text-3xl
          sm:text-4xl
          font-black
          text-[#173d31]
        ">
          Shop by Category
        </h2>

        <p className="
          mt-1
          text-gray-600
          text-sm
          sm:text-base
          max-w-2xl
          mx-auto
        ">
          Explore our curated collection of organic health products
        </p>

      </div>

      {/* Categories Grid */}
      <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-5
      ">

        {Object.entries(CATEGORIES).map(([key, label]) => (

          <Link
            key={key}
            href={`/products?category=${key}`}
            className="group"
          >

            <div className="
              bg-white
              border border-[#e7ece8]
              rounded-3xl
              p-7
              h-full
              flex
              flex-col
              items-center
              justify-center
              text-center
              transition-all
              duration-300
              hover:shadow-xl
              hover:-translate-y-1
            ">

              {/* Icon */}
              <div className="
                w-12
                h-12
                rounded-2xl
                bg-[#173d31]/10
                flex
                items-center
                justify-center
                text-2xl
                mb-5
                group-hover:scale-105
                transition-all
                duration-300
              ">
                {categoryEmojis[key] || '✨'}
              </div>

              {/* Title */}
              <h3 className="
                text-xl
                font-bold
                text-[#173d31]
                
              ">
                {label}
              </h3>

              {/* Description */}
              <p className="
                text-sm
                text-gray-600
                leading-6
                max-w-xs
              ">
                {categoryDescriptions[key]}
              </p>

              {/* Explore */}
              <div className="
                mt-3
                flex
                items-center
                gap-2
               text-primary
                font-semibold
                text-sm
              ">

                <span>
                  Explore
                </span>

                <span className="
                  group-hover:translate-x-1
                  transition-all
                  duration-300
                ">
                  →
                </span>

              </div>

            </div>

          </Link>

        ))}

      </div>
    </section>
  )
}