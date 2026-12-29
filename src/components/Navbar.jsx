import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Sprout } from 'lucide-react';
import { COMPANY_INFO } from '../data/products';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Why Choose Us', to: '/why-choose-us' },
  { label: 'Export Solutions', to: '/export-solutions' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const transparent = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        transparent
          ? 'bg-transparent border-b border-white/10'
          : 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100'
      }`}
    >
      <div className="section-container">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0 group">
            <div
              className={`rounded-xl transition-all duration-300 ${
                transparent
                  ? 'bg-white/95 px-2.5 py-1 shadow-md'
                  : 'bg-transparent px-0 py-0'
              }`}
            >
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt={COMPANY_INFO.name}
                className="h-11 w-auto object-contain sm:h-12 transition-transform group-hover:scale-[1.02]"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 text-sm font-medium transition-colors group ${
                    transparent
                      ? isActive
                        ? 'text-harvest'
                        : 'text-white/90 hover:text-white'
                      : isActive
                      ? 'text-forest font-semibold'
                      : 'text-charcoal/80 hover:text-forest'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    <span
                      className={`absolute bottom-0.5 left-3.5 right-3.5 h-[2px] origin-left rounded-full transition-transform duration-300 ${
                        transparent ? 'bg-harvest' : 'bg-forest'
                      } ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block shrink-0">
            <Link
              to="/contact#enquiry-form"
              className={transparent ? 'btn-gold py-2.5 px-5' : 'btn-primary py-2.5 px-5'}
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className={`inline-flex items-center justify-center rounded-lg p-2 lg:hidden transition-colors ${
              transparent ? 'text-white hover:bg-white/10' : 'text-forest hover:bg-cream'
            }`}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-gray-100 bg-white shadow-lg lg:hidden"
          >
            <nav className="flex flex-col space-y-1 px-4 pb-6 pt-3" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-cream text-forest font-semibold'
                        : 'text-charcoal hover:bg-cream hover:text-forest'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="pt-3">
                <Link to="/contact#enquiry-form" className="btn-primary w-full">
                  Get a Quote
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
