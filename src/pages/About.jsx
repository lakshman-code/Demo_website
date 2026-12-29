import { motion } from 'framer-motion';
import { Eye, Target, Award, Shield, Handshake, Sprout, HeartHandshake } from 'lucide-react';
import CTASection from '../components/CTASection';
import SEO from '../components/SEO';

const MISSION_POINTS = [
  'Promote Indian agricultural products globally.',
  'Maintain quality-focused sourcing practices.',
  'Build reliable international business relationships.',
  'Develop efficient supply chain solutions.',
  'Support sustainable agricultural development.',
];

const CORE_VALUES = [
  { label: 'Quality', icon: Award, desc: 'Uncompromising focus on freshness, grading and care.' },
  { label: 'Integrity', icon: Shield, desc: 'Transparent, honest and ethical trade practices.' },
  { label: 'Reliability', icon: Handshake, desc: 'Consistent communication and buyer-focused execution.' },
  { label: 'Sustainability', icon: Sprout, desc: 'Supporting responsible farming communities.' },
  {
    label: 'Customer Satisfaction',
    icon: HeartHandshake,
    desc: 'Building lasting trust with every international buyer.',
  },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Dakshesh Agrosciences, an emerging agricultural enterprise in Tamil Nadu, India focused on sourcing, supply and international export opportunities."
      />

      {/* Page Banner */}
      <section className="flex items-center bg-forest px-[4%] py-12 text-white sm:py-16 lg:min-h-[330px] lg:py-[80px]">
        <div className="mx-auto w-full max-w-7xl text-left">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-harvest"
          >
            WHO WE ARE
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="mt-3 font-heading text-[34px] font-bold leading-[1.15] tracking-tight sm:text-[40px] lg:text-[clamp(36px,4vw,64px)]"
          >
            About Dakshesh Agrosciences
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 max-w-[750px] text-[15px] leading-relaxed text-white/85 sm:text-[17px] lg:text-[19px]"
          >
            Science in Farming. Excellence in Harvest. Connecting Tamil Nadu&apos;s agricultural
            strength with global markets.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="section-container">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="section-eyebrow">Our Story</span>
              <h2 className="section-title">
                Connecting India&apos;s Agricultural Resources with the World
              </h2>
              <p className="mt-5 text-base leading-relaxed text-body/90">
                Dakshesh Agrosciences is an emerging agricultural enterprise based in Tamil Nadu,
                India, focused on agricultural production, sourcing, supply and international
                export opportunities.
              </p>
              <p className="mt-4 text-base leading-relaxed text-body/90">
                We aim to connect India&apos;s agricultural resources with international markets by
                providing quality agricultural products and reliable sourcing solutions.
              </p>

              <div className="mt-7 rounded-xl border-l-4 border-harvest bg-cream p-5">
                <h3 className="font-heading text-base font-bold text-forest">Business Approach</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-body/90">
                  Our business approach is built around quality, transparency, customer satisfaction
                  and long-term partnerships.
                </p>
              </div>
            </motion.div>

            <div className="overflow-hidden rounded-2xl shadow-card">
              <img
                src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80"
                alt="Green agricultural fields in Tamil Nadu, India"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="section-container grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl bg-white p-8 shadow-card border border-gray-100">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-harvest mb-5">
              <Eye className="h-6 w-6" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-forest">Our Vision</h2>
            <p className="mt-4 text-base leading-relaxed text-body/90">
              &ldquo;To become a recognized global agricultural supplier by delivering quality
              Indian agricultural products to international markets.&rdquo;
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-card border border-gray-100">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-leaf text-white mb-5">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-forest">Our Mission</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-body/90">
              {MISSION_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-harvest" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-16 sm:py-24">
        <div className="section-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">What Guides Us</span>
            <h2 className="section-title">Our Core Values</h2>
            <p className="mt-3 text-sm font-semibold tracking-wider text-harvest-dark uppercase">
              Quality &nbsp;|&nbsp; Integrity &nbsp;|&nbsp; Reliability &nbsp;|&nbsp; Sustainability
              &nbsp;|&nbsp; Customer Satisfaction
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map(({ label, icon: Icon, desc }) => (
              <div
                key={label}
                className="flex flex-col items-center rounded-2xl border border-gray-100 bg-cream/60 p-6 text-center transition hover:shadow-card"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-harvest mb-4">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-base font-bold text-forest">{label}</h3>
                <p className="mt-2 text-xs leading-relaxed text-body/80">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
