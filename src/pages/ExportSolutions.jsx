import { motion } from 'framer-motion';
import {
  Sprout,
  Egg,
  Wheat,
  SearchCheck,
  PackageCheck,
  Headset,
  ArrowRight,
  Info,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import SEO from '../components/SEO';

const SOLUTIONS = [
  {
    title: 'Fresh Vegetable Sourcing and Supply',
    description:
      'Coordinated farm-level sourcing of onions, tomatoes, green chillies, drumsticks, okra, gourds, moringa leaves and related produce.',
    icon: Sprout,
  },
  {
    title: 'Poultry and Egg Product Sourcing',
    description:
      'Supply support for farm fresh eggs and developing opportunities in native country chicken eggs with grading and handling care.',
    icon: Egg,
  },
  {
    title: 'Agricultural Commodity Sourcing',
    description:
      'Exploring sourcing and supply of additional Indian agricultural commodities driven by international buyer demand.',
    icon: Wheat,
  },
  {
    title: 'Buyer-Specific Product Sourcing',
    description:
      'Dedicated sourcing aligned to importer specifications, seasonal availability and destination market standards.',
    icon: SearchCheck,
  },
  {
    title: 'Customized Packaging Coordination',
    description:
      'Packaging planning coordinated around product integrity, shelf-life needs and buyer labeling preferences.',
    icon: PackageCheck,
  },
  {
    title: 'International Buyer Enquiry Support',
    description:
      'Responsive B2B communication to review trade enquiries, destination port details and applicable export feasibility.',
    icon: Headset,
  },
];

export default function ExportSolutions() {
  return (
    <>
      <SEO
        title="Export Solutions"
        description="Connecting Indian agriculture to global markets with fresh vegetable sourcing, poultry and egg sourcing, customized packaging coordination and B2B buyer support."
      />

      <section className="bg-forest py-9 sm:py-11 text-white">
        <div className="section-container">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-harvest">
            Global Trade Support
          </span>
          <h1 className="mt-1.5 font-heading text-2xl font-bold sm:text-4xl">
            Connecting Indian Agriculture to Global Markets.
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-white/85 sm:text-base">
            Structured sourcing, buyer-specific coordination and reliable communication for
            international agricultural trade enquiries.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="section-container">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map(({ title, description, icon: Icon }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="rounded-2xl border border-gray-100 bg-cream/60 p-7 transition hover:bg-white hover:shadow-card"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-harvest mb-5">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="font-heading text-lg font-bold text-forest">{title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-body/85">{description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex items-start gap-3 rounded-xl border border-harvest/40 bg-cream p-5 text-sm text-body">
            <Info className="h-5 w-5 shrink-0 text-harvest-dark mt-0.5" />
            <p>
              All export feasibility, packaging options, product availability and logistics
              arrangements are evaluated on a per-enquiry basis in accordance with buyer
              requirements and applicable import/export regulations.
            </p>
          </div>
        </div>
      </section>

      {/* Logistics Visual Section */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="section-container grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl shadow-card">
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80"
              alt="Agricultural export logistics and packaging coordination"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div>
            <span className="section-eyebrow">Enquiry-to-Supply Process</span>
            <h2 className="section-title">How We Work With International Buyers</h2>
            <ol className="mt-6 space-y-4">
              {[
                {
                  step: '01',
                  title: 'Share Your Requirement',
                  desc: 'Submit products, quantity, packaging preference and destination port via our enquiry form.',
                },
                {
                  step: '02',
                  title: 'Sourcing & Feasibility Review',
                  desc: 'We assess seasonal availability, grading needs and applicable regulatory requirements.',
                },
                {
                  step: '03',
                  title: 'Packaging & Coordination',
                  desc: 'Align on buyer-specific packaging specifications and transparent communication.',
                },
              ].map((item) => (
                <li key={item.step} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest font-heading text-sm font-bold text-harvest">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold text-forest">{item.title}</h3>
                    <p className="mt-1 text-sm text-body/85">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <Link to="/contact#enquiry-form" className="btn-primary">
                Start an Export Enquiry
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
