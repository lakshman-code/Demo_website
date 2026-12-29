import SEO from '../components/SEO';
import { COMPANY_INFO } from '../data/products';

export default function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Privacy Policy for Dakshesh Agrosciences covering business enquiry data collection, usage and protection."
      />

      <section className="bg-forest py-14 text-white">
        <div className="section-container">
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">Privacy Policy</h1>
          <p className="mt-2 text-sm text-white/80">Last updated: December 2026</p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="section-container max-w-4xl space-y-6 text-sm leading-relaxed text-body">
          <p>
            {COMPANY_INFO.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) respects
            your privacy and is committed to protecting the business contact information you share
            through our website.
          </p>

          <div>
            <h2 className="font-heading text-lg font-bold text-forest mb-2">
              1. Information We Collect
            </h2>
            <p>
              When you submit a business enquiry, we collect your company name, contact person
              name, country, business email address, WhatsApp number, requested products, quantity,
              packaging specifications, destination port and expected purchase frequency.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-forest mb-2">
              2. How We Use Your Information
            </h2>
            <p>
              We use the information strictly to respond to your B2B enquiry, evaluate product
              sourcing and export feasibility, prepare quotations and maintain business
              communication. We do not sell or rent your data to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-forest mb-2">3. Data Security</h2>
            <p>
              Submitted enquiries are transmitted over secure connections and stored in our
              protected backend database with restricted administrative access.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-forest mb-2">4. Contact</h2>
            <p>
              For questions regarding this Privacy Policy or to request deletion of your enquiry
              data, please contact us at <strong>{COMPANY_INFO.email}</strong>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
