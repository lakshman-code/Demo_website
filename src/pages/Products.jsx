import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Info } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import CTASection from '../components/CTASection';
import SEO from '../components/SEO';
import { INITIAL_PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import { api } from '../lib/api';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const [activeCategory, setActiveCategory] = useState(
    PRODUCT_CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );
  const [products, setProducts] = useState(INITIAL_PRODUCTS);

  useEffect(() => {
    let mounted = true;
    api
      .getProducts()
      .then((data) => {
        if (mounted && Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      })
      .catch(() => {
        // Fallback smoothly to INITIAL_PRODUCTS when backend is offline
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredProducts =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <>
      <SEO
        title="Products Catalogue"
        description="Explore fresh Indian vegetables, farm fresh eggs, country chicken eggs and agricultural products sourced from Tamil Nadu by Dakshesh Agrosciences."
      />

      {/* Header */}
      <section className="bg-forest py-9 sm:py-11 text-white">
        <div className="section-container">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-harvest">
            Our Catalogue
          </span>
          <h1 className="mt-1.5 font-heading text-2xl font-bold sm:text-4xl">
            Agricultural Products
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-white/85 sm:text-base">
            Explore our range of fresh vegetables, farm fresh eggs, country chicken eggs and
            custom-sourced agricultural products from Tamil Nadu, India.
          </p>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-14 sm:py-20 bg-cream">
        <div className="section-container">
          {/* Disclaimer Banner */}
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-harvest/40 bg-white p-4 text-sm text-body shadow-sm">
            <Info className="h-5 w-5 shrink-0 text-harvest-dark mt-0.5" />
            <p>
              <strong>Note:</strong> Product availability, specifications, packaging and export
              feasibility are subject to buyer requirements and applicable regulations. Request a
              tailored quotation for your target market.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="mb-10 flex flex-wrap gap-2.5">
            {PRODUCT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                    active
                      ? 'bg-forest text-white shadow-sm'
                      : 'border border-gray-200 bg-white text-forest hover:border-leaf hover:bg-cream'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Looking for a Specific Agricultural Product?"
        subtitle="Tell us your required product, quantity and destination port. We coordinate buyer-specific sourcing from Tamil Nadu farming networks."
      />
    </>
  );
}
