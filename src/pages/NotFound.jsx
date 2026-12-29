import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" description="The requested page could not be found." />
      <section className="flex min-h-[65vh] items-center justify-center bg-cream py-20 px-4">
        <div className="max-w-md text-center">
          <p className="font-heading text-7xl font-extrabold text-forest">404</p>
          <h1 className="mt-4 font-heading text-2xl font-bold text-forest">Page Not Found</h1>
          <p className="mt-3 text-sm text-body/85">
            The page you are looking for might have been moved or does not exist.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn-primary">
              <Home className="h-4 w-4" />
              Back to Home
            </Link>
            <Link to="/products" className="btn-secondary">
              <ArrowLeft className="h-4 w-4" />
              View Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
