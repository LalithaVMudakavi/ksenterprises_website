export default function AboutPage() {
  return (
    <div className="space-y-16 pb-12">

     <section className="max-w-4xl mx-auto text-center py-4">

    <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-2">
    <span className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
      About Organic Health
    </span>
  </div>

   <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-1">
      Pure Organic Products For A Healthier Lifestyle
  </h1>

    <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
            We are committed to delivering authentic organic products made using
            traditional methods that preserve purity, nutrition, and natural wellness.
    </p>
</section>

      {/* Mission + Why Choose */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch -mt-8">

        {/* Mission */}
        <div className="bg-white border border-[#e7ece8] rounded-4xl shadow-sm p-8 md:p-10">
          <div className="w-14 h-14 rounded-[1.2rem] bg-[#173d31]/10 flex items-center justify-center text-3xl mb-6">
            🌿
          </div>

          <h2 className="text-3xl font-bold text-foreground mb-6">
            Our Mission
          </h2>

          <div className="space-y-5">
            <p className="text-muted-foreground leading-8 text-[16px]">
              At Organic Health, our mission is to provide 100% organic,
              chemical-free health products that support natural wellness and
              traditional healing practices.
            </p>

            <p className="text-muted-foreground leading-8 text-[16px]">
              We believe in the power of nature and Ayurveda. Every product is
              sourced directly from trusted organic farmers and artisans who
              follow traditional chemical-free methods.
            </p>

            <p className="text-muted-foreground leading-8 text-[16px]">
              Our focus is on purity, transparency, sustainability, and bringing
              healthier choices to every home.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-linear-to-br from-[#173d31]/5 to-[#f3df9b]/10 border border-[#e7ece8] rounded-3xl p-8 md:p-10">

          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-[1.2rem] bg-[#173d31]/10 flex items-center justify-center text-3xl">
              ✨
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground">
                Why Choose Us?
              </h2>

              <p className="text-muted-foreground mt-1">
                Trusted by thousands of happy customers
              </p>
            </div>
          </div>

          <div className="space-y-5">

            {[
              {
                icon: '🌱',
                title: '100% Organic',
                desc: 'Free from harmful chemicals, pesticides, and synthetic additives.',
              },
              {
                icon: '⚙️',
                title: 'Traditional Methods',
                desc: 'Cold-pressed and wood-pressed techniques preserve nutrients naturally.',
              },
              {
                icon: '✓',
                title: 'Quality Certified',
                desc: 'All products undergo strict quality checks and certifications.',
              },
              {
                icon: '🚚',
                title: 'Fresh Delivery',
                desc: 'Fresh products delivered directly from producers to your doorstep.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex gap-4 rounded-2xl bg-[#f8faf8] border border-[#edf1ed] p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-[#173d31]/10 flex items-center justify-center text-2xl shrink-0">
                  {item.icon}
                </div>

                <div>
                  <h3 className="font-bold text-foreground mb-1">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-6 text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section>

        <div className="text-center max-w-3xl mx-auto mb-6">
         <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-2">
    <span className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
            Our Products
          </span>
          </div>

         <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-1">
            Pure & Traditional Organic Products
          </h1>

           <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
            We carefully curate products made using traditional methods that
            retain natural nutrients and authentic taste.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Oils */}
          <div className="group rounded-3xl border border-[#e7ece8] bg-white p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

            <div className="w-14 h-14 rounded-[1.2rem] bg-[#173d31]/10 flex items-center justify-center text-3xl mb-6">
              🛢️
            </div>

            <h3 className="text-2xl font-bold text-foreground mb-5">
              Cold-Pressed Oils
            </h3>

            <p className="text-muted-foreground leading-7 mb-6">
              Extracted using traditional wood pressing and cold pressing
              methods without heat or chemicals, preserving purity and nutrients.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {[
                'Groundnut Oil',
                'Mustard Oil',
                'Sunflower Oil',
                'Coconut Oil',
                'Sesame Oil',
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 rounded-xl bg-[#f8faf8] px-4 py-3 text-sm font-medium"
                >
                  <span className="text-[#173d31]">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Dairy */}
          <div className="group rounded-3xl border border-border bg-card p-8 hover:shadow-2xl transition-all duration-300">

            <div className="w-14 h-14 rounded-[1.2rem] bg-[#173d31]/10 flex items-center justify-center text-3xl mb-6">
              🥛
            </div>

            <h3 className="text-2xl font-bold text-foreground mb-5">
              Ghee & Dairy
            </h3>

            <p className="text-muted-foreground leading-7 mb-6">
              Pure A2 cow ghee and natural dairy products sourced from
              grass-fed organic cows for superior nutrition and digestion.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {[
                'A2 Cow Ghee',
                'Premium Ghee',
                'Raw Forest Honey',
                'Wildflower Honey',
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 rounded-xl bg-[#f8faf8] px-4 py-3 text-sm font-medium"
                >
                  <span className="text-[#173d31]">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="relative overflow-hidden rounded-4xl bg-linear-to-br from-[#173d31]/5 via-white to-[#f3df9b]/10 border border-[#e7ece8] p-8 md:p-12">

        <div className="text-center max-w-3xl mx-auto mb-6">
         <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-2">
    <span className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
            Our Commitment
          </span>
          </div>

            <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-1">
            Built On Trust & Sustainability
          </h1>

         <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
            We are committed to ethical sourcing, sustainability, transparency,
            and long-term relationships with both customers and farmers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {[
            {
              icon: '🌍',
              title: 'Sustainability',
              desc: 'Supporting environmentally friendly and sustainable farming practices.',
            },
            {
              icon: '🤝',
              title: 'Fair Trade',
              desc: 'Ensuring fair prices and ethical partnerships with producers.',
            },
            {
              icon: '🔍',
              title: 'Transparency',
              desc: 'Complete transparency in sourcing, production, and certifications.',
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm border border-border rounded-3xl p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-[1.2rem] bg-[#173d31]/10 flex items-center justify-center text-3xl mb-6">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-foreground mb-3">
                {item.title}
              </h3>

              <p className="text-muted-foreground leading-7">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}