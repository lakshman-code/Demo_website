import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function BusinessCard({ title, description, image, category, index = 0 }) {
  const target =
    category && category !== 'All'
      ? `/contact?product=${encodeURIComponent(title)}#enquiry-form`
      : '/contact#enquiry-form';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-cream">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-lg font-bold text-forest">{title}</h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-body/85">{description}</p>
        <div className="mt-5 pt-4 border-t border-gray-100">
          <Link
            to={target}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest transition-colors hover:text-leaf"
          >
            Send Enquiry
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
