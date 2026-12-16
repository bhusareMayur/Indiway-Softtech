import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SafeImage from '../components/SafeImage';
import SectionHeading from '../components/SectionHeading';
import { projects, projectCategories } from '../data/siteData';

export default function Work() {
  const [active, setActive] = useState('all');
  const filtered = active === 'all' ? projects : projects.filter((p) => p.categoryKey === active);

  return (
    <>
      <section className="bg-[#0F172A] pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our Portfolio"
            title="Work We’re Proud to Put Our Name On"
            description="Every project below shipped to production and carries a measurable business result. Filter by practice to explore."
            dark
          />
        </div>
      </section>

      <section className="bg-surface-pearl py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {projectCategories.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setActive(c.key)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                  active === c.key
                    ? 'bg-brand-coral text-white shadow-md shadow-brand-coral/30'
                    : 'border border-surface-border bg-surface-white text-surface-charcoal/80 hover:border-brand-coral/50 hover:text-brand-coral'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <Link
                key={p.slug}
                to={`/work/${p.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-coral/35 hover:shadow-xl"
              >
                <div className="relative">
                  <SafeImage src={p.cover} alt={p.title} className="aspect-[16/10] w-full" fallbackLabel={p.title} />
                  <span className="absolute left-4 top-4 rounded-full bg-brand-green px-3 py-1 text-xs font-semibold text-white shadow-md">
                    {p.outcome}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="inline-flex w-fit rounded-md bg-brand-steel-light px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-steel">
                    {p.category}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-surface-charcoal transition-colors group-hover:text-brand-coral">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-surface-charcoal/75">{p.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-steel group-hover:text-brand-steel-hover">
                    Read case study
                    <ArrowRight className="h-4 w-4 text-brand-green transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-12 text-center text-sm text-surface-charcoal/60">No projects in this category yet.</p>
          )}
        </div>
      </section>
    </>
  );
}
