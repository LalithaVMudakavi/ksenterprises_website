import {
  Truck,
  RotateCcw,
  ShieldCheck,
  Mail,
  Phone,
} from 'lucide-react'

export default function ShippingPage() {
  return (
    <div className="space-y-16 pb-12">

     <section className="max-w-4xl mx-auto text-center py-4">

     <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-3">
    <span className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
     Shipping & Returns
    </span>
  </div>

   <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-3">
          Shipping, Returns & Quality Guarantee
  </h1>

    <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
           Learn about our shipping process, return policy, delivery timelines,
          and product quality commitment.
    </p>
</section>

      {/* Cards */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 -mt-10">

        {/* Shipping */}
        <div className="rounded-3xl border border-border bg-card/70 backdrop-blur-sm p-7 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">

          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
            <Truck className="text-primary" size={26} />
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-5">
            Shipping Policy
          </h2>

          <ul className="space-y-4">
            {[
              'Orders are processed within 24-48 hours',
              'Standard delivery takes 5-7 business days',
              'Free shipping on orders above ₹1,000',
              'Flat shipping charge of ₹100 below ₹1,000',
            ].map((item, index) => (
              <li
                key={index}
                className="flex gap-3 text-muted-foreground leading-7"
              >
                <span className="text-primary mt-1">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Returns */}
        <div className="rounded-3xl border border-border bg-card/70 backdrop-blur-sm p-7 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">

          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
            <RotateCcw className="text-primary" size={26} />
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-5">
            Return Policy
          </h2>

          <ul className="space-y-4">
            {[
              '30-day hassle-free returns',
              'Full refund for unopened products',
              'Case-by-case evaluation for opened products',
              'Free return shipping available',
            ].map((item, index) => (
              <li
                key={index}
                className="flex gap-3 text-muted-foreground leading-7"
              >
                <span className="text-primary mt-1">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Guarantee */}
        <div className="rounded-3xl border border-border bg-card/70 backdrop-blur-sm p-7 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">

          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
            <ShieldCheck className="text-primary" size={26} />
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-5">
            Quality Guarantee
          </h2>

          <ul className="space-y-4">
            {[
              '100% organic & chemical-free',
              'Properly tested for purity',
              'Freshly sourced products',
              'Authentic certified ingredients',
            ].map((item, index) => (
              <li
                key={index}
                className="flex gap-3 text-muted-foreground leading-7"
              >
                <span className="text-primary mt-1">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Support Section */}
      <section className="relative overflow-hidden rounded-4xl border border-border bg-linear-to-br from-primary/5 via-background to-primary/10 p-8 md:p-12">

        <div className="max-w-4xl mx-auto text-center">

          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-4xl mx-auto mb-4">
            📦
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-1">
            Need Help With Your Order?
          </h2>

          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto mb-8">
            Our support team is here to help you with shipping, returns,
            refunds, tracking, and delivery questions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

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
                support@organichealth.com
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
                +91 (123) 456-7890
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}