

// import Link from 'next/link'
// import { CATEGORIES } from '@/lib/products'

// const categoryEmojis: Record<string, string> = {
//   oils: '🍯',
//   ghee: '🫙',
//   honey: '🐝',
//   'healthy-foods': '🌾',
//   butter: '🧈',
//   medicines: '🌿',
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
//   <section
//   id="categories"
//   className="py-14 sm:py-16 scroll-mt-34 md:scroll-mt-22"
// >

//       {/* Heading */}
//       <div className="text-center mb-8">

//         <span className="
//           inline-flex
//           items-center
//           rounded-full
//           bg-[#f3df9b]/20
//           px-4 py-2
//           text-xs
//           font-semibold
//           text-[#173d31]
//           mb-2
//         ">
//           🌿 Organic Categories
//         </span>

//         <h2 className="
//           text-3xl
//           sm:text-4xl
//           font-black
//           text-[#173d31]
//         ">
//           Shop by Category
//         </h2>

//         <p className="
//           mt-1
//           text-gray-600
//           text-sm
//           sm:text-base
//           max-w-2xl
//           mx-auto
//         ">
//           Explore our curated collection of organic health products
//         </p>

//       </div>

//       {/* Categories Grid */}
//       <div className="
//         grid
//         grid-cols-1
//         sm:grid-cols-2
//         lg:grid-cols-3
//         gap-5
//       ">

//         {Object.entries(CATEGORIES).map(([key, label]) => (

//           <Link
//             key={key}
//             href={`/products?category=${key}`}
//             className="group"
//           >

//             <div className="
//               bg-white
//               border border-[#e7ece8]
//               rounded-3xl
//               p-7
//               h-full
//               flex
//               flex-col
//               items-center
//               justify-center
//               text-center
//               transition-all
//               duration-300
//               hover:shadow-xl
//               hover:-translate-y-1
//             ">

//               {/* Icon */}
//               <div className="
//                 w-12
//                 h-12
//                 rounded-2xl
//                 bg-[#173d31]/10
//                 flex
//                 items-center
//                 justify-center
//                 text-2xl
//                 mb-5
//                 group-hover:scale-105
//                 transition-all
//                 duration-300
//               ">
//                 {categoryEmojis[key] || '✨'}
//               </div>

//               {/* Title */}
//               <h3 className="
//                 text-xl
//                 font-bold
//                 text-[#173d31]
                
//               ">
//                 {label}
//               </h3>

//               {/* Description */}
//               <p className="
//                 text-sm
//                 text-gray-600
//                 leading-6
//                 max-w-xs
//               ">
//                 {categoryDescriptions[key]}
//               </p>

//               {/* Explore */}
//               <div className="
//                 mt-3
//                 flex
//                 items-center
//                 gap-2
//                text-primary
//                 font-semibold
//                 text-sm
//               ">

//                 <span>
//                   Explore
//                 </span>

//                 <span className="
//                   group-hover:translate-x-1
//                   transition-all
//                   duration-300
//                 ">
//                   →
//                 </span>

//               </div>

//             </div>

//           </Link>

//         ))}

//       </div>
//     </section>
//   )
// }






// import Link from 'next/link'
// import { CATEGORIES, products } from '@/lib/products'
// import { ArrowUpRight } from 'lucide-react'
// import Image from 'next/image'


// const categoryEmojis: Record<string, string> = {
//   oils: '🍯',
//   ghee: '🫙',
//   honey: '🐝',
//   'healthy-foods': '🌾',
//   butter: '🧈',
//   medicines: '🌿',
//   'dry-fruits': '🥜',
// }

// const categoryDescriptions: Record<string, string> = {
//   oils: 'Wood-pressed, cold-extracted oils rich in nutrients',
//   ghee: 'Pure A2 cow ghee for digestive and gut health',
//   honey: 'Raw, unfiltered forest honey with natural enzymes',
//   'healthy-foods': 'Nutritious dry fruits, paaks, and superfoods',
//   butter: 'Pure butter for digestive and gut health',
//   medicines: 'Traditional Ayurvedic medicine and remedies',
//   'dry-fruits': 'Premium almonds, cashews, pistachios, raisins, and more',
// }

// export function CategoriesSection() {
//   return (
//   <section
//   id="categories"
//   className="scroll-mt-24 py-12 sm:py-16"
// >

//       {/* Heading */}
//       <div className="mb-7 text-center sm:mb-9">

//         <span className="
//           inline-flex
//           items-center
//           rounded-full
//           bg-secondary
//           px-3.5 py-1.5
//           text-xs
//           font-semibold
//           text-[#173d31]
//           mb-3
//         ">
//           🌿 Organic Categories
//         </span>

//         <h2 className="
//           text-2xl
//           sm:text-4xl
//           font-black
//           tracking-tight
//           text-foreground
//         ">
//           Shop by Category
//         </h2>

//         <p className="
//           mt-2
//           text-muted-foreground
//           text-sm
//           sm:text-base
//           max-w-2xl
//           mx-auto
//         ">
//           Explore our curated collection of organic health products
//         </p>

//       </div>

//       {/* Categories Grid */}
//       <div className="
//         grid
//         grid-cols-2
//         gap-3
//         sm:gap-5
//         lg:grid-cols-3
//       ">

//         {Object.entries(CATEGORIES).map(([key, label]) => {
//           const categoryProduct = products.find((product) => product.category === key)

//           return (
//             <Link
//               key={key}
//               href={`/products?category=${key}`}
//               className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 motion-reduce:transition-none"
//             >
//             <div className="flex h-full flex-col">
//               <div className="relative aspect-[1.2] overflow-hidden bg-white p-3 sm:aspect-[1.45] sm:p-5">
//                 {categoryProduct ? (
//                   <Image
//                     src={categoryProduct.image}
//                     alt=""
//                     fill
//                     sizes="(max-width: 640px) 45vw, (max-width: 1024px) 40vw, 30vw"
//                     className="object-contain p-3 transition-transform duration-500 group-hover:scale-105 sm:p-5 motion-reduce:transition-none"
//                   />
//                 ) : (
//                   <span aria-hidden="true" className="flex h-full items-center justify-center text-5xl">
//                     {categoryEmojis[key] || '✨'}
//                   </span>
//                 )}
//               </div>
//               <div className="flex flex-1 items-center justify-between gap-2 p-3 sm:p-5">
//                 <div className="min-w-0">
//                   <h3 className="truncate text-sm font-bold text-foreground sm:text-lg">
//                     {label}
//                   </h3>
//                   <p className="mt-1 hidden text-sm leading-5 text-muted-foreground sm:block">
//                     {categoryDescriptions[key]}
//                   </p>
//                 </div>
//                 <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/8 text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground">
//                   <ArrowUpRight aria-hidden="true" className="size-4" />
//                 </span>
//               </div>
//             </div>
//             </Link>
//           )
//         })}

//       </div>
//     </section>
//   )
// }


                  //   <Image
                  //      src={categoryImages[key]}
                  //   alt=""
                  //   fill
                  //   sizes="(max-width: 640px) 45vw, (max-width: 1024px) 40vw, 30vw"
                  //   className="object-contain p-3 transition-transform duration-500 group-hover:scale-105 sm:p-5 motion-reduce:transition-none"
                  // />



import Link from 'next/link'
import { CATEGORIES } from '@/lib/products'
import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'

const categoryImages: Record<string, string> = {
  oils: '/images/categories/wood-pressed-oils.png',
  ghee: '/images/categories/ghee.png',
  honey: '/images/categories/honey.png',
  'healthy-foods': '/images/categories/healthy-foods.png',
  butter: '/images/categories/butter.png',
  'dry-fruits': '/images/categories/dry-fruits.png',
}

const categoryDescriptions: Record<string, string> = {
  oils: 'Wood-pressed, cold-extracted oils rich in nutrients',
  ghee: 'Pure ghee for everyday cooking and traditional recipes',
  honey: 'Natural honey for everyday use',
  'healthy-foods': 'Nutritious foods, jaggery, seeds, and superfoods',
  butter: 'Quality butter for everyday use',
  'dry-fruits': 'Almonds, cashews, pistachios, walnuts, and raisins',
}

export function CategoriesSection() {
  return (
  
<section
  id="categories"
  className="
    scroll-mt-28
sm:scroll-mt-43
lg:scroll-mt-20
    py-12
    sm:py-16
  "
>

      <div className="mb-7 text-center sm:mb-9">
        <span className="mb-3 inline-flex items-center rounded-full bg-secondary px-3.5 py-1.5 text-xs font-semibold text-[#173d31]">
          🌿 Organic Categories
        </span>

        <h2 className="text-2xl font-black tracking-tight text-foreground sm:text-4xl">
          Shop by Category
        </h2>

        <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Explore our curated collection of organic health products
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {Object.entries(CATEGORIES).map(([key, label]) => (
          <Link
            key={key}
            href={`/products?category=${key}`}
            className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            <div className="flex h-full flex-col">
             <div className="relative aspect-[1.45] w-full overflow-hidden bg-white">
  {categoryImages[key] && (
    <Image
      src={categoryImages[key]}
      alt={label}
      fill
      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 30vw"
      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
    />
  )}
</div>

              

              {/* <div className="flex flex-1 items-center justify-between gap-2 p-3 sm:p-5">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-foreground sm:text-lg">
                    {label}
                  </h3>

                  <p className="mt-1 hidden text-sm leading-5 text-muted-foreground sm:block">
                    {categoryDescriptions[key]}
                  </p>
                </div>

                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/8 text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4"
                  />
                </span>
              </div> */}

              <div className="flex flex-1 items-center justify-between gap-2 p-3 sm:p-5">
  <div className="min-w-0 flex-1">

    {/* Category Name */}
    <h3 className="text-sm font-bold leading-tight text-foreground sm:text-lg">
      {label}
    </h3>

    {/* Category Description - Visible on All Devices */}
    <p className="
      mt-1
      text-[10px]
      leading-4
      text-muted-foreground
      line-clamp-2
      sm:text-sm
      sm:leading-5
    ">
      {categoryDescriptions[key]}
    </p>

  </div>

  {/* Arrow Icon */}
  <span className="
    flex size-8 shrink-0
    items-center justify-center
    rounded-full
    bg-primary/8
    text-primary
    transition-all
    group-hover:bg-primary
    group-hover:text-primary-foreground
  ">
    <ArrowUpRight
      aria-hidden="true"
      className="size-4"
    />
  </span>
</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
