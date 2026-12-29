import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/products';

export default function CTASection({
  title = 'Ready to Partner for Reliable Agricultural Sourcing?',
  subtitle = 'Share your product requirements, target destination port and packaging preferences. Our team responds promptly to international B2B enquiries.',
}) {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Dakshesh Agrosciences, I would like to discuss agricultural product sourcing.'
  )}`;

  return (
    <section className="relative overflow-hidden bg-forest py-16 sm:py-20">
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1600&q=70"
          alt=""
          className="h-full w-full object-cover"
          aria-hidden="true"
        />
      </div>
      <div className="section-container relative text-center">
        <span className="inline-block rounded-full border border-harvest/40 bg-harvest/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-harvest mb-4">
          Global B2B Enquiries
        </span>
        <h2 className="mx-auto max-w-3xl font-heading text-3xl font-bold text-white sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">
          {subtitle}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link to="/contact#enquiry-form" className="btn-gold">
            Submit Business Enquiry
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-outline-white"
          >
            <MessageCircle className="h-4 w-4" />
            Contact on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
