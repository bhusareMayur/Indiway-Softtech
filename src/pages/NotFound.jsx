import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-surface-pearl px-4 pt-24 text-center">
      <p className="bg-gradient-to-r from-brand-coral via-brand-steel to-brand-green bg-clip-text text-7xl font-bold text-transparent">
        404
      </p>
      <h1 className="mt-4 text-2xl font-bold text-surface-charcoal sm:text-3xl">Page not found</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-surface-charcoal/75">
        The page you’re looking for doesn’t exist or has been moved. Let’s get you back on track.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-coral px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-coral-hover"
        >
          <Home className="h-4 w-4" />
          Back to Home
        </Link>
        <button
          type="button"
          onClick={() => window.history.back()}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-surface-border bg-surface-white px-6 py-3 text-sm font-semibold text-surface-charcoal transition-colors hover:border-brand-steel hover:text-brand-steel"
        >
          <ArrowLeft className="h-4 w-4" />
          Go Back
        </button>
      </div>
    </section>
  );
}
