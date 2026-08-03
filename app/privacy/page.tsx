import {
  Shield,
  Database,
  Lock,
  Mail,
  Eye,
} from 'lucide-react'

export default function PrivacyPage() {
  return (
       <div className="space-y-16 pb-12">

     <section className="max-w-4xl mx-auto text-center py-4">

         <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-3">
           <span className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
             Privacy & Security
           </span>
         </div>

        <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#173d31] leading-tight mb-3">
          Privacy Policy
        </h1>

        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
          Learn how we collect, use, protect, and safeguard your personal
          information while providing a secure shopping experience.
        </p>
      </section>

      {/* Policy Cards */}
 {/* Privacy Content */}
<section className="-mt-10">

  <div className="rounded-4xl border border-border bg-card/70 backdrop-blur-sm p-6 md:p-10 lg:p-12">

    {/* Intro */}
    <div className="mb-10">
      <p className="text-base md:text-lg leading-8 text-muted-foreground">
        This Privacy Policy explains how Organic Health collects, uses,
        stores, and protects personal information obtained through this
        website and any other digital platforms operated by Organic Health.
        This includes information provided when you contact us, request
        information, use our services, or engage with us through our website
        or business activities.
      </p>
    </div>

    {/* Sections */}
    <div className="space-y-10">

      {/* 1 */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">
          1. Information About Us
        </h2>

        <p className="text-muted-foreground leading-8">
          Organic Health is responsible for determining how and why your
          personal data is processed. We operate as an organic wellness and
          health products company, providing natural, chemical-free products
          to customers across multiple regions.
        </p>
      </div>

      {/* 2 */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">
          2. What Is Personal Data?
        </h2>

        <p className="text-muted-foreground leading-8">
          Personal data refers to any information that can identify an
          individual directly or indirectly. This may include your name,
          email address, phone number, delivery address, payment details,
          IP address, or other online identifiers.
        </p>
      </div>

      {/* 3 */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">
          3. Whose Personal Data We Process
        </h2>

        <p className="text-muted-foreground leading-8">
          We primarily process personal data relating to customers,
          suppliers, partners, service providers, and individuals who
          interact with us through our website, products, or business
          activities.
        </p>
      </div>

      {/* 4 */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-5">
          4. How We Collect Personal Information
        </h2>

        <ul className="space-y-4">
          {[
            'When you submit enquiries or contact requests',
            'When you purchase or use our products and services',
            'When you create an account on our platform',
            'When you subscribe to newsletters or promotional updates',
            'When you attend events or participate in surveys',
            'When we receive information from trusted partners',
          ].map((item, index) => (
            <li
              key={index}
              className="flex gap-4 text-muted-foreground leading-7"
            >
              <span className="text-primary font-semibold">
                {index + 1}.
              </span>

              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 5 */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">
          5. Tracking and Online Activity
        </h2>

        <p className="text-muted-foreground leading-8">
          Our website may use cookies and similar technologies to understand
          how visitors interact with our content and improve user experience.
          You may manage cookie preferences through your browser settings.
        </p>
      </div>

      {/* 6 */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-5">
          6. How We Use Personal Information
        </h2>

        <ul className="space-y-4">
          {[
            'To process and deliver orders',
            'To provide customer support and respond to enquiries',
            'To improve our website and shopping experience',
            'To send updates, offers, and newsletters',
            'To maintain security and prevent fraud',
            'To comply with legal and regulatory obligations',
          ].map((item, index) => (
            <li
              key={index}
              className="flex gap-4 text-muted-foreground leading-7"
            >
              <span className="text-primary font-semibold">
                {index + 1}.
              </span>

              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 7 */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">
          7. Disclosure of Personal Data
        </h2>

        <p className="text-muted-foreground leading-8">
          We may share personal information with trusted service providers,
          delivery partners, payment gateways, and technology providers where
          necessary to operate our business or deliver services. Information
          may also be disclosed where required by law.
        </p>
      </div>

      {/* 8 */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">
          8. Your Rights
        </h2>

        <p className="text-muted-foreground leading-8">
          Depending on applicable data protection laws, you may have rights
          including access to your personal data, correction of inaccurate
          information, deletion of data, restriction of processing, or
          withdrawal of consent.
        </p>
      </div>

      {/* 9 */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">
          9. Contact Us
        </h2>

        <p className="text-muted-foreground leading-8">
          If you have questions about this Privacy Policy or how we handle
          personal data, please contact us at{' '}
          <span className="text-foreground font-medium">
            privacy@organichealth.com
          </span>
          .
        </p>
      </div>
    </div>
  </div>
</section>

    </div>
  )
}