import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Send, ChevronDown, Leaf } from 'lucide-react';

const HEADLINE_WORDS = 'Bringing the Best of Indian Agriculture to the World.'.split(' ');

export default function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-forest-deep">
      {/* Cinematic Background */}
      <motion.div
        initial={prefersReduced ? false : { scale: 1.08, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=85"
          alt="Wide cinematic Indian agricultural farmland at morning sunrise"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/90 via-forest-deep/72 to-forest-deep/35" />
      </motion.div>

      {/* Subtle decorative leaf motion */}
      {!prefersReduced && (
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-12 top-32 hidden text-harvest/20 lg:block"
          aria-hidden="true"
        >
          <Leaf className="h-28 w-28" />
        </motion.div>
      )}

      <div className="section-container relative z-10 py-28 sm:py-36">
        <div className="max-w-3xl">
          <motion.span
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-harvest/40 bg-forest-deep/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-harvest"
          >
            Science in Farming. Excellence in Harvest.
          </motion.span>

          <h1
            className="font-heading font-bold leading-[1.1] tracking-tight text-white"
            style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.2rem)' }}
          >
            {HEADLINE_WORDS.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReduced ? 0 : 0.25 + idx * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mr-[0.26em] inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: prefersReduced ? 0 : 0.7 }}
            className="mt-5 font-heading text-lg font-medium text-harvest-light sm:text-xl"
          >
            Your Trusted Partner in Agricultural Products and Global Agro Exports.
          </motion.p>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: prefersReduced ? 0 : 0.85 }}
            className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            We are committed to delivering quality agricultural products sourced from reliable
            farming networks in Tamil Nadu, India.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: prefersReduced ? 0 : 1.0 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link to="/products" className="btn-gold">
              Explore Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#enquiry-form" className="btn-outline-white">
              <Send className="h-4 w-4" />
              Send Business Enquiry
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#company-intro"
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.25, duration: 0.5 }}
        aria-label="Scroll to company introduction"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/75 hover:text-harvest transition-colors"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em]">Scroll</span>
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.a>
    </section>
  );
}
