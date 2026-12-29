import { useSearchParams } from 'react-router-dom';
import { MapPin, Mail, Phone, Globe, MessageCircle, Download } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';
import SEO from '../components/SEO';
import { COMPANY_INFO } from '../data/products';
import { api } from '../lib/api';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialProduct = searchParams.get('product') || '';

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Dakshesh Agrosciences, I would like to enquire about ${initialProduct || 'your agricultural products'}.`
  )}`;

  return (
    <>
      <SEO
        title="Contact Us"
        description="Contact Dakshesh Agrosciences in Tamil Nadu, India for agricultural export enquiries, quotations and B2B supply partnerships."
      />

      <section className="bg-forest py-9 sm:py-11 text-white">
        <div className="section-container">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-harvest">
            Get In Touch
          </span>
          <h1 className="mt-1.5 font-heading text-2xl font-bold sm:text-4xl">Contact Us</h1>
          <p className="mt-2 max-w-2xl text-sm text-white/85 sm:text-base">
            Connect with Dakshesh Agrosciences for agricultural sourcing, product quotations and
            international trade enquiries.
          </p>
        </div>
      </section>

      <section className="bg-cream py-14 sm:py-20">
        <div className="section-container grid gap-10 lg:grid-cols-12">
          {/* Contact Information Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
              <h2 className="font-heading text-xl font-bold text-forest">{COMPANY_INFO.name}</h2>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-leaf">
                {COMPANY_INFO.tagline}
              </p>

              <ul className="mt-6 space-y-4 text-sm text-body">
                <li className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cream text-forest">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-forest">Location</p>
                    <p className="text-body/80">{COMPANY_INFO.location}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cream text-forest">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-forest">Email</p>
                    <p className="break-all text-body/80">{COMPANY_INFO.email}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cream text-forest">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-forest">WhatsApp</p>
                    <p className="text-body/80">{COMPANY_INFO.whatsappDisplay}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cream text-forest">
                    <Globe className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-forest">Website</p>
                    <p className="text-body/80">{COMPANY_INFO.website}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1ebe5d]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Contact
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="btn-secondary w-full py-2.5 text-sm"
                >
                  <Mail className="h-4 w-4" />
                  Email Us
                </a>
                <a
                  href={api.getCompanyProfileUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-cream px-4 py-2.5 text-sm font-semibold text-forest transition hover:bg-gray-100"
                >
                  <Download className="h-4 w-4" />
                  Company Profile (PDF)
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card">
              <div className="p-4 border-b border-gray-100">
                <h3 className="font-heading text-sm font-bold text-forest">
                  Sourcing Region: Tamil Nadu, India
                </h3>
              </div>
              <iframe
                title="Tamil Nadu, India Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=76.0%2C8.0%2C80.5%2C13.6&layer=mapnik"
                className="h-56 w-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Enquiry Form Column */}
          <div className="lg:col-span-8">
            <EnquiryForm initialProduct={initialProduct} />
          </div>
        </div>
      </section>
    </>
  );
}
