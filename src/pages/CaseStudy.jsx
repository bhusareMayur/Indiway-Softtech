import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Target, Wrench, BarChart3, UserRound, Layers } from 'lucide-react';
import SafeImage from '../components/SafeImage';
import { projects } from '../data/siteData';

function CaseStudy({ project }) {
  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <section className="bg-slate-950 pb-14 pt-32 lg:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-orange-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all projects
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-orange-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-400">
              {project.category}
            </span>
            <span className="rounded-full bg-emerald-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              {project.outcome}
            </span>
          </div>
          <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">{project.summary}</p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SafeImage
            src={project.cover}
            alt={project.title}
            className="aspect-[21/9] w-full rounded-3xl shadow-xl"
            fallbackLabel={project.title}
          />

          {/* Key metrics */}
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {project.keyMetrics.map((m) => (
              <div
                key={m.label}
                className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm"
              >
                <BarChart3 className="h-5 w-5 text-emerald-500" />
                <span className="mt-3 bg-gradient-to-r from-orange-500 to-emerald-500 bg-clip-text text-3xl font-bold text-transparent">
                  {m.value}
                </span>
                <span className="mt-1 text-sm font-medium text-slate-600">{m.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-3">
            <div className="flex flex-col gap-8 lg:col-span-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:p-10">
                <h2 className="flex items-center gap-3 text-xl font-bold text-slate-900">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500">
                    <UserRound className="h-5 w-5" />
                  </span>
                  Client Overview
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">{project.clientOverview}</p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:p-10">
                <h2 className="flex items-center gap-3 text-xl font-bold text-slate-900">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
                    <Target className="h-5 w-5" />
                  </span>
                  The Challenge
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">{project.challenge}</p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:p-10">
                <h2 className="flex items-center gap-3 text-xl font-bold text-slate-900">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                    <Wrench className="h-5 w-5" />
                  </span>
                  The Solution
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">{project.solution}</p>
              </div>
            </div>

            <aside className="flex flex-col gap-8">
              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <h2 className="flex items-center gap-3 text-lg font-bold text-slate-900">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                    <Layers className="h-5 w-5" />
                  </span>
                  Tech Stack
                </h2>
                <ul className="mt-5 space-y-3">
                  {project.techStack.map((t) => (
                    <li key={t} className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl bg-gradient-to-br from-orange-500 to-emerald-500 p-8 text-white shadow-lg">
                <h2 className="text-xl font-bold">Have a similar project?</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/90">
                  Tell us about your goals and we’ll share a roadmap and transparent estimate within 48 hours.
                </p>
                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-orange-600 shadow-md transition-transform duration-200 hover:scale-[1.02]"
                >
                  Start Your Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>

          {/* Prev / Next navigation */}
          <nav className="mt-16 grid gap-4 sm:grid-cols-2" aria-label="Project navigation">
            <Link
              to={`/work/${prev.slug}`}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:border-orange-300 hover:shadow-md"
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                Previous Project
              </span>
              <span className="mt-2 font-semibold text-slate-900 group-hover:text-orange-600">{prev.title}</span>
            </Link>
            <Link
              to={`/work/${next.slug}`}
              className="group flex flex-col items-end rounded-2xl border border-slate-200 bg-white p-6 text-right shadow-sm transition-all duration-200 hover:border-emerald-300 hover:shadow-md"
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Next Project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="mt-2 font-semibold text-slate-900 group-hover:text-emerald-600">{next.title}</span>
            </Link>
          </nav>
        </div>
      </section>
    </>
  );
}

export default function CaseStudyPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center bg-slate-50 px-4 pt-24 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Case study not found</h1>
        <p className="mt-3 max-w-md text-sm text-slate-600">
          The project you’re looking for doesn’t exist or may have been renamed.
        </p>
        <Link
          to="/work"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Browse all projects
        </Link>
      </section>
    );
  }

  return <CaseStudy key={project.slug} project={project} />;
}
