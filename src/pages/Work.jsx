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
      <section className="bg-slate-950 pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our Portfolio"
            title="Work We’re Proud to Put Our Name On"
            description="Every project below shipped to production and carries a measurable business result. Filter by practice to explore."
            dark
          />
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {projectCategories.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setActive(c.key)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                  active === c.key
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-orange-300 hover:text-orange-600'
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
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative">
                  <SafeImage src={p.cover} alt={p.title} className="aspect-[16/10] w-full" fallbackLabel={p.title} />
                  <span className="absolute left-4 top-4 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white shadow-md">
                    {p.outcome}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-orange-600">{p.category}</span>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900 transition-colors group-hover:text-orange-600">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{p.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                    Read case study
                    <ArrowRight className="h-4 w-4 text-emerald-500 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-12 text-center text-sm text-slate-500">No projects in this category yet.</p>
          )}
        </div>
      </section>
    </>
  );
}
