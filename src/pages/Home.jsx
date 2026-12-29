import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  Handshake,
  HeartHandshake,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Package,
  Phone,
  Shield,
  ShieldCheck,
  Sprout,
  Target,
  Users,
} from 'lucide-react';
import Hero from '../components/Hero';
import BusinessCard from '../components/BusinessCard';
import ProductCard from '../components/ProductCard';
import EnquiryForm from '../components/EnquiryForm';
import SafeImage from '../components/SafeImage';
import SEO from '../components/SEO';
import {
  BUSINESS_FOCUS_ITEMS,
  COMPANY_INFO,
  INITIAL_PRODUCTS,
  PRODUCT_CATEGORIES,
} from '../data/products';

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Indian Agricultural Sourcing',
    desc: 'Direct coordination with reliable farming networks in Tamil Nadu, India.',
    icon: MapPin,
  },
  {
    title: 'Quality Focus',
    desc: 'Careful sorting, grading and post-harvest handling for every enquiry.',
    icon: ShieldCheck,
  },
  {
    title: 'Buyer-Oriented Approach',
    desc: 'Aligned with the needs of importers, wholesalers and food trading companies.',
    icon: Users,
  },
  {
    title: 'Reliable Communication',
    desc: 'Clear, transparent and responsive updates at every stage.',
    icon: MessageSquare,
  },
  {
    title: 'Customized Packaging',
    desc: 'Flexible packaging coordination tailored to buyer specifications.',
    icon: Package,
  },
  {
    title: 'Long-Term Partnerships',
    desc: 'Committed to building trust and lasting global supply relationships.',
    icon: Handshake,
  },
];

const CORE_VALUES = [
  { label: 'Quality', icon: Award },
  { label: 'Integrity', icon: Shield },
  { label: 'Reliability', icon: Handshake },
  { label: 'Sustainability', icon: Sprout },
  { label: 'Customer Satisfaction', icon: HeartHandshake },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState('');

  const filteredProducts =
    activeCategory === 'All'
      ? INITIAL_PRODUCTS.slice(0, 8)
      : INITIAL_PRODUCTS.filter((p) => p.category === activeCategory);

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Dakshesh Agrosciences, I would like to discuss an agricultural export enquiry.'
  )}`;

  return (
    <>
      <SEO
        title="Bringing the Best of Indian Agriculture to the World"
        description="Dakshesh Agrosciences is an agricultural sourcing, supply and export business in Tamil Nadu, India specializing in fresh vegetables, farm fresh eggs, country chicken eggs and customized agro export solutions."
      />

      {/* 1. Navigation is fixed globally | 2. Cinematic Hero */}
      <Hero />

      {/* 3. Company Introduction (Editorial Split + Secondary Collage) */}
      <section id="company-intro" className="bg-white py-20 sm:py-28">
        <div className="section-container">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            {/* Left Image Collage */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="relative"
            >
              <div className="overflow-hidden rounded-2xl shadow-card">
                <SafeImage
                  src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1000&q=80"
                  alt="Indian farmers inspecting fresh green crops in Tamil Nadu"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-xl shadow-sm">
                  <SafeImage
                    src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80"
                    alt="Fresh vegetable harvest"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xl shadow-sm">
                  <SafeImage
                    src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=700&q=80"
                    alt="Green agricultural farmland"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            {/* Right Editorial Content */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
            >
              <span className="section-eyebrow">
                <Leaf className="h-4 w-4" />
                About Dakshesh Agrosciences
              </span>
              <h2
                className="font-heading font-bold tracking-tight text-forest leading-tight"
                style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.7rem)' }}
              >
                Growing Trust Through Quality Agriculture.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-charcoal/90">
                Dakshesh Agrosciences is an emerging agricultural business based in Tamil Nadu,
                India, focused on agricultural production, sourcing, supply and international trade.
              </p>
              <p className="mt-4 text-base leading-relaxed text-charcoal/85">
                Our vision is to connect Indian farmers and agricultural producers with global
                markets by delivering quality products that meet international buyer expectations.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {['Quality', 'Freshness', 'Consistency', 'Transparency', 'Long-Term Partnerships'].map(
                  (pillar) => (
                    <span
                      key={pillar}
                      className="inline-flex items-center gap-1.5 rounded-full border border-leaf/25 bg-cream px-3.5 py-1.5 text-xs font-semibold text-forest"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-leaf" />
                      {pillar}
                    </span>
                  )
                )}
              </div>

              <div className="mt-8">
                <Link to="/about" className="btn-secondary">
                  Read Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Business Focus Cards */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="section-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">What We Supply</span>
            <h2 className="section-title">Our Business Focus</h2>
            <p className="mt-3 text-base text-charcoal/80">
              Dedicated to connecting global buyers with reliable Indian agricultural produce and
              customized sourcing solutions.
            </p>
          </div>
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {BUSINESS_FOCUS_ITEMS.map((item, idx) => (
              <BusinessCard key={item.title} {...item} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Product Showcase */}
      <section className="bg-white py-20 sm:py-24">
        <div className="section-container">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="section-eyebrow">Interactive Catalogue</span>
              <h2 className="section-title">Featured Product Showcase</h2>
            </div>
            <Link to="/products" className="btn-secondary py-2.5 px-5">
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {PRODUCT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                    active
                      ? 'bg-forest text-white shadow-sm'
                      : 'border border-gray-200 bg-cream/60 text-forest hover:border-leaf'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <motion.div
            layout
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setSelectedProduct(product.name)}
                >
                  <ProductCard product={product} index={idx} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="section-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Our Advantage</span>
            <h2 className="section-title">Why Choose Us</h2>
            <p className="mt-3 text-base text-charcoal/80">
              Quality Products. Reliable Supply. Trusted Partnerships.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map(({ title, desc, icon: Icon }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl border border-gray-100 bg-white p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest/10 text-forest mb-5">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-lg font-bold text-forest">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/80">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Vision, Mission & Core Values */}
      <section className="bg-white py-20 sm:py-24">
        <div className="section-container">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-gray-100 bg-cream/70 p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-harvest mb-4">
                <Eye className="h-5 w-5" />
              </div>
              <h2 className="font-heading text-2xl font-bold text-forest">Our Vision</h2>
              <p className="mt-3 text-base leading-relaxed text-charcoal/85">
                &ldquo;To become a recognized global agricultural supplier by delivering quality
                Indian agricultural products to international markets.&rdquo;
              </p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-cream/70 p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-leaf text-white mb-4">
                <Target className="h-5 w-5" />
              </div>
              <h2 className="font-heading text-2xl font-bold text-forest">Our Mission</h2>
              <p className="mt-3 text-base leading-relaxed text-charcoal/85">
                Promote Indian agricultural products globally, maintain quality-focused sourcing
                practices, build reliable international relationships and support sustainable
                agricultural development.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-5 py-4 shadow-sm"
              >
                <Icon className="h-5 w-5 shrink-0 text-harvest-dark" />
                <span className="font-heading text-sm font-semibold text-forest">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Agricultural Sourcing & Quality Section */}
      <section className="bg-forest-deep py-20 text-white">
        <div className="section-container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-harvest">
              Sourcing &amp; Handling
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
              Focused on Freshness, Grading &amp; Care
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Every product enquiry is reviewed carefully for sorting, grading, packaging and
              destination requirements. All availability and export feasibility are subject to
              buyer requirements and applicable trade regulations.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                'Farm-level sourcing networks',
                'Careful vegetable sorting & grading',
                'Hygienic egg handling coordination',
                'Customized packaging options',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm text-white/90">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-harvest" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <SafeImage
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80"
              alt="Agricultural sorting, packaging and export logistics"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 9. International Export Partnership CTA */}
      <section className="relative overflow-hidden bg-forest py-20 text-white">
        <div className="absolute inset-0 opacity-20">
          <SafeImage
            src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1600&q=70"
            alt=""
            className="h-full w-full object-cover"
            aria-hidden="true"
          />
        </div>
        <div className="section-container relative text-center">
          <span className="inline-block rounded-full border border-harvest/40 bg-harvest/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-harvest mb-4">
            Global Trade Enquiries
          </span>
          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-bold sm:text-4xl">
            Let&apos;s Build a Global Partnership.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            Are you an importer, wholesaler, distributor or food trading company looking for
            agricultural products from India? Dakshesh Agrosciences welcomes business enquiries
            from international buyers.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#enquiry-form" className="btn-gold">
              Start a Business Enquiry
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline-white"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 10. Buyer Enquiry Form & 11. Contact Section */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="section-container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-6">
            <div>
              <span className="section-eyebrow">Direct Contact</span>
              <h2 className="font-heading text-2xl font-bold text-forest sm:text-3xl">
                Connect With Us
              </h2>
              <p className="mt-2 text-sm text-charcoal/80">
                Share your sourcing requirements and our team will respond promptly.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-forest mt-0.5" />
                <div>
                  <p className="font-semibold text-forest">Location</p>
                  <p className="text-charcoal/80">{COMPANY_INFO.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 shrink-0 text-forest mt-0.5" />
                <div>
                  <p className="font-semibold text-forest">Email</p>
                  <p className="break-all text-charcoal/80">{COMPANY_INFO.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 shrink-0 text-forest mt-0.5" />
                <div>
                  <p className="font-semibold text-forest">WhatsApp</p>
                  <p className="text-charcoal/80">{COMPANY_INFO.whatsappDisplay}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <EnquiryForm initialProduct={selectedProduct} />
          </div>
        </div>
      </section>
    </>
  );
}
