import SEO from '../components/SEO';
import { COMPANY_INFO } from '../data/products';

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms and Conditions"
        description="Terms and Conditions for using the Dakshesh Agrosciences website and submitting agricultural export enquiries."
      />

      <section className="bg-forest py-14 text-white">
        <div className="section-container">
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">Terms and Conditions</h1>
          <p className="mt-2 text-sm text-white/80">Last updated: December 2026</p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="section-container max-w-4xl space-y-6 text-sm leading-relaxed text-body">
          <p>
            Welcome to the website of {COMPANY_INFO.name}. By accessing this website or submitting
            a business enquiry, you agree to the following terms and conditions.
          </p>

          <div>
            <h2 className="font-heading text-lg font-bold text-forest mb-2">
              1. Informational Purpose
            </h2>
            <p>
              Content on this website is provided for general B2B informational purposes only. No
              content constitutes a binding offer, fixed price list or guarantee of stock
              availability.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-forest mb-2">
              2. Product Availability &amp; Compliance
            </h2>
            <p>
              All product availability, specifications, grading, packaging and export feasibility
              are subject to buyer requirements, seasonal conditions and applicable domestic and
              international trade regulations.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-forest mb-2">
              3. Business Enquiries
            </h2>
            <p>
              Submitting an enquiry does not create a contractual obligation. Formal terms of
              supply, pricing, packaging and logistics are confirmed exclusively through written
              commercial agreements.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-forest mb-2">
              4. Intellectual Property
            </h2>
            <p>
              All brand elements, text, graphics and layout on this website belong to{' '}
              {COMPANY_INFO.name} unless otherwise stated.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
