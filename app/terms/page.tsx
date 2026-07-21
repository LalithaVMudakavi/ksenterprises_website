export default function TermsPage() {
  return (
    <div className="space-y-16 pb-12">

     <section className="max-w-4xl mx-auto text-center py-4">

          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-2">
          
          <span className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
            Terms & Conditions
          </span>
        </div>

       <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-1">
          Terms of Service
        </h1>

        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
          Please read these Terms carefully before accessing or using our
          website, products, and services.
        </p>
      </section>

      {/* Terms Content */}
      <section className="-mt-10">

        <div className="rounded-4xl border border-border bg-card/70 backdrop-blur-sm p-6 md:p-10 lg:p-12">

          {/* Intro */}
          <div className="mb-10">
            <p className="text-base md:text-lg leading-8 text-muted-foreground">
              These Terms of Service (“Terms”) govern your access to and use
              of the Organic Health website, platforms, products, and services.
              By accessing or using our services, you agree to be bound by
              these Terms.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-10">

            {/* 1 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                1. Products and Services
              </h2>

              <p className="text-muted-foreground leading-8">
                Organic Health provides organic wellness products, natural
                health items, and related services. Any support, assistance,
                or order-related communication is provided in accordance with
                applicable service policies. We do not guarantee uninterrupted
                website availability at all times.
              </p>
            </div>

            {/* 2 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                2. Limitation of Liability
              </h2>

              <p className="text-muted-foreground leading-8">
                To the maximum extent permitted by law, Organic Health shall
                not be liable for any indirect, incidental, special, or
                consequential damages, including loss of profits, data,
                business opportunities, or service interruptions arising from
                the use of our products or services.
              </p>
            </div>

            {/* 3 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                3. Intellectual Property Rights
              </h2>

              <p className="text-muted-foreground leading-8">
                All website content, designs, product information, trademarks,
                graphics, logos, and materials remain the property of Organic
                Health or its licensors. You may not copy, reproduce,
                distribute, modify, or use any materials without prior written
                consent.
              </p>
            </div>

            {/* 4 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                4. Orders and Payments
              </h2>

              <p className="text-muted-foreground leading-8">
                By placing an order, you agree to provide accurate billing,
                shipping, and payment information. Organic Health reserves the
                right to refuse or cancel orders suspected of fraud,
                unauthorized activity, or pricing errors.
              </p>
            </div>

            {/* 5 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                5. Compliance with Laws
              </h2>

              <p className="text-muted-foreground leading-8">
                You agree to comply with all applicable laws, regulations,
                and industry standards in connection with your use of our
                services and products.
              </p>
            </div>

            {/* 6 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                6. Confidential Information
              </h2>

              <p className="text-muted-foreground leading-8">
                Any confidential information shared between you and Organic
                Health shall be protected and used solely for the intended
                business or service purpose.
              </p>
            </div>

            {/* 7 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                7. Shipping and Returns
              </h2>

              <p className="text-muted-foreground leading-8">
                Shipping timelines, delivery estimates, returns, and refunds
                are governed by our Shipping & Returns Policy. Delivery times
                may vary depending on region, availability, and external
                courier services.
              </p>
            </div>

            {/* 8 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                8. Modifications to Services
              </h2>

              <p className="text-muted-foreground leading-8">
                Organic Health reserves the right to modify, update, suspend,
                or discontinue any aspect of the website, products, or
                services at any time without prior notice.
              </p>
            </div>

            {/* 9 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                9. Miscellaneous
              </h2>

              <p className="text-muted-foreground leading-8">
                These Terms constitute the complete agreement between you and
                Organic Health regarding the use of our website and services.
                If any provision is found unenforceable, the remaining
                provisions shall continue in full force and effect.
              </p>
            </div>

            {/* Contact */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-1">
                Contact Us
              </h2>

              <p className="text-muted-foreground leading-8">
                If you have any questions regarding these Terms &
                Conditions, please contact us at{' '}
                <span className="text-foreground font-medium">
                  support@organichealth.com
                </span>
                .
              </p>
            </div>

            {/* Version */}
            <div className="pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Version: 1.0.0
              </p>

              <p className="text-sm text-muted-foreground mt-1">
                Last Updated: 03/31/2026
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}