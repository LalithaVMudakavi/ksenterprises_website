import { Hero } from '@/components/hero'
import { CategoriesSection } from '@/components/categories-section'
import { FeaturedProducts } from '@/components/featured-products'

export default function Home() {
  return (
    <div className="space-y-16 ">
      <Hero />
      <CategoriesSection />
      <FeaturedProducts />

{/* Why Choose Us Section */}
<section className="py-14 sm:py-16 -mt-16">

  {/* Heading */}
  <div className="max-w-3xl mx-auto text-center mb-12">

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
      🌿 Why Customers Trust Us
    </span>

    <h2 className="
      text-3xl
      sm:text-4xl
      font-black
      text-[#173d31]
      mb-1
    ">
      Why Choose Organic Health?
    </h2>

    <p className="
      text-gray-600
      text-sm
      sm:text-base
      leading-7
    ">
      We bring you authentic organic products made using traditional methods,
      ensuring purity, nutrition, and freshness in every order.
    </p>

  </div>

  {/* Cards */}
  <div className="
    grid
    grid-cols-1
    sm:grid-cols-2
    lg:grid-cols-4
    gap-6
  ">

    {[
      {
        icon: '🌾',
        title: '100% Organic',
        desc: 'Certified organic products free from harmful chemicals and synthetic pesticides.',
      },
      {
        icon: '⚙️',
        title: 'Traditional Methods',
        desc: 'Wood-pressed and cold-pressed processing preserves nutrients naturally.',
      },
      {
        icon: '✓',
        title: 'Quality Assured',
        desc: 'Every product undergoes rigorous quality checks for premium standards.',
      },
      {
        icon: '🚚',
        title: 'Fresh & Fast',
        desc: 'Fresh products delivered directly to your doorstep with quick shipping.',
      },
    ].map((item, index) => (

      <div
        key={index}
        className="
          group
          bg-white
          border border-[#e7ece8]
          rounded-3xl
          p-6
          text-center
          transition-all
          duration-300
          hover:shadow-xl
          hover:-translate-y-1
        "
      >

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
          mx-auto
          mb-5
          group-hover:scale-105
          transition-all
          duration-300
        ">
          {item.icon}
        </div>

        {/* Title */}
        <h3 className="
          text-lg
          font-bold
          text-[#173d31]
          mb-3
        ">
          {item.title}
        </h3>

        {/* Description */}
        <p className="
          text-sm
          leading-6
          text-gray-600
        ">
          {item.desc}
        </p>

      </div>

    ))}

  </div>

</section>



{/* Testimonials Section */}
<section className="py-14 sm:py-16 -mt-16">

  {/* Heading */}
  <div className="max-w-3xl mx-auto text-center mb-12">

    <span className="
      inline-flex
      items-center
      rounded-full
      bg-[#f3df9b]/20
      px-4 py-2
      text-sm
      font-semibold
      text-[#173d31]
      mb-4
    ">
      💚 Testimonials
    </span>

    <h2 className="
      text-3xl
      sm:text-4xl
      font-black
      text-[#173d31]
      mb-4
    ">
      What Our Customers Say
    </h2>

    <p className="
      text-gray-600
      text-base
      sm:text-lg
      leading-7
    ">
      Thousands of happy customers trust our organic products for healthier living.
    </p>

  </div>

  {/* Testimonials Grid */}
  <div className="
    grid
    grid-cols-1
    md:grid-cols-3
    gap-6
  ">

    {[
      {
        name: 'Priya M.',
        text: 'The quality of these oils is exceptional. My whole family has switched to these products!',
      },
      {
        name: 'Raj Kumar',
        text: 'The A2 ghee has genuinely improved my digestion. Highly recommended to everyone.',
      },
      {
        name: 'Anjali S.',
        text: 'Fast delivery, authentic products, and excellent customer service. Best online organic store!',
      },
    ].map((testimonial, index) => (

      <div
        key={index}
        className="
          group
          relative
          bg-white
          border border-[#e7ece8]
          rounded-3xl
          p-7
          transition-all
          duration-300
          hover:shadow-xl
          hover:-translate-y-1
        "
      >

        {/* Quote */}
        <div className="
          absolute
          top-5
          right-5
          text-5xl
          text-[#173d31]/10
          font-bold
        ">
          ”
        </div>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-5">

          {[...Array(5)].map((_, i) => (

            <span
              key={i}
              className="text-yellow-400 text-lg"
            >
              ★
            </span>

          ))}

        </div>

        {/* Text */}
        <p className="
          text-gray-600
          leading-7
          text-[15px]
          mb-6
          relative
          z-10
        ">
          "{testimonial.text}"
        </p>

        {/* User */}
        <div className="
          flex
          items-center
          gap-4
        ">

          {/* Avatar */}
          <div className="
            w-12
            h-12
            rounded-full
            bg-[#173d31]/10
            flex
            items-center
            justify-center
            font-bold
            text-[#173d31]
            text-lg
          ">
            {testimonial.name.charAt(0)}
          </div>

          {/* User Info */}
          <div>

            <h4 className="
              font-bold
              text-[#173d31]
            ">
              {testimonial.name}
            </h4>

            <p className="
              text-sm
              text-gray-500
            ">
              Verified Customer
            </p>

          </div>

        </div>

      </div>

    ))}

  </div>

</section>
    </div>
  )
}
