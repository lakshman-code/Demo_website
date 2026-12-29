import { motion } from 'framer-motion';
import {
  MapPin,
  ShieldCheck,
  Users,
  MessageSquare,
  Package,
  Handshake,
} from 'lucide-react';
import CTASection from '../components/CTASection';
import SEO from '../components/SEO';

const FEATURES = [
  {
    title: 'Indian Agricultural Sourcing',
    description:
      'Direct coordination with reliable farming networks in Tamil Nadu, India for fresh vegetables, eggs and agricultural produce.',
    icon: MapPin,
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Quality Focus',
    description:
      'Careful attention to sorting, grading and post-harvest handling aligned with international buyer expectations.',
    icon: ShieldCheck,
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Buyer-Oriented Approach',
    description:
      'Every enquiry is evaluated against the specific needs of importers, wholesalers, distributors and food trading companies.',
    icon: Users,
    image:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Reliable Communication',
    description:
      'Clear, transparent and prompt updates from initial enquiry and specification alignment through packaging coordination.',
    icon: MessageSquare,
    image:
      'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Customized Packaging',
    description:
      'Flexible packaging coordination designed to match product nature, destination requirements and buyer preferences.',
    icon: Package,
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Long-Term Partnerships',
    description:
      'Focused on building trust, consistency and mutually rewarding supply relationships with global trade partners.',
    icon: Handshake,
    image:
      'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80',
  },
];

export default function WhyChooseUs() {
  return (
    <>
      <SEO
        title="Why Choose Us"
        description="Discover why international buyers partner with Dakshesh Agrosciences: Indian agricultural sourcing, quality focus, customized packaging and long-term partnerships."
      />

      <section className="bg-forest py-9 sm:py-11 text-white">
        <div className="section-container">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-harvest">
            Our Strengths
          </span>
          <h1 className="mt-1.5 font-heading text-2xl font-bold sm:text-4xl">Why Choose Us</h1>
          <p className="mt-2 max-w-2xl text-sm text-white/85 sm:text-base">
            Quality Products. Reliable Supply. Trusted Partnerships.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-cream">
        <div className="section-container">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ title, description, icon: Icon, image }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/60 to-transparent" />
                  <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-harvest text-forest-dark shadow">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="font-heading text-lg font-bold text-forest">{title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-body/85">{description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-forest px-8 py-10 text-center text-white shadow-card">
            <p className="font-heading text-2xl font-bold text-harvest sm:text-3xl">
              &ldquo;Quality Products. Reliable Supply. Trusted Partnerships.&rdquo;
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
