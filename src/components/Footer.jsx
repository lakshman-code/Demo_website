import { Link } from 'react-router-dom';
import { Sprout, MapPin, Mail, Phone, Globe, Download, ArrowUpRight, ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from '../data/products';
import { api } from '../lib/api';

export default function Footer() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Dakshesh Agrosciences, I would like to make an agricultural export enquiry.'
  )}`;

  return (
    <footer className="bg-forest-dark text-white">
      <div className="section-container py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-4 rounded-xl bg-white px-3 py-2 shadow-sm">
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt={COMPANY_INFO.name}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/75 mb-5">
              {COMPANY_INFO.brandStatement} Sourcing, supply and international agricultural export
              solutions from Tamil Nadu, India.
            </p>
            <a
              href={api.getCompanyProfileUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-harvest/40 bg-harvest/10 px-4 py-2 text-xs font-semibold text-harvest transition hover:bg-harvest hover:text-forest-dark"
            >
              <Download className="h-3.5 w-3.5" />
              Download Company Profile (PDF)
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-harvest mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Products Catalogue', to: '/products' },
                { label: 'Why Choose Us', to: '/why-choose-us' },
                { label: 'Export Solutions', to: '/export-solutions' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1 transition hover:text-harvest"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-harvest mb-4">
              Product Focus
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {[
                { label: 'Fresh Vegetables', to: '/products?category=Fresh+Vegetables' },
                { label: 'Farm Fresh Eggs', to: '/products?category=Farm+Fresh+Eggs' },
                { label: 'Country Chicken Eggs', to: '/products?category=Country+Chicken+Eggs' },
                { label: 'Agricultural Products', to: '/products?category=Agricultural+Products' },
                { label: 'Send Business Enquiry', to: '/contact#enquiry-form' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="transition hover:text-harvest">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-harvest mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-harvest" />
                <span>{COMPANY_INFO.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 shrink-0 mt-0.5 text-harvest" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="break-all transition hover:text-harvest"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 shrink-0 mt-0.5 text-harvest" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-harvest"
                >
                  {COMPANY_INFO.whatsappDisplay}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="h-4 w-4 shrink-0 mt-0.5 text-harvest" />
                <span>{COMPANY_INFO.website}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/65">
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.{' '}
            <span className="text-harvest/90">Connecting Indian Agriculture to Global Markets.</span>
          </p>
          <div className="flex flex-wrap items-center gap-5 text-xs text-white/70">
            <Link to="/privacy-policy" className="hover:text-harvest transition">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-harvest transition">
              Terms &amp; Conditions
            </Link>
            <Link to="/admin" className="hover:text-harvest transition">
              Admin Portal
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 text-white/80 transition hover:border-harvest hover:text-harvest"
              aria-label="Back to top"
            >
              <ArrowUp className="h-3 w-3" />
              Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
