import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import SafeImage from '../components/SafeImage';
import { services, projects, processSteps, testimonials, metrics, images } from '../data/siteData';
import Icon from '../components/Icon';
import SectionHeading from '../components/SectionHeading';

function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      {/* Ambient brand glows */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-32">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Trusted Software Partner Since 2018
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            We Build Software That <span className="bg-gradient-to-r from-orange-500 to-emerald-400 bg-clip-text text-transparent">Moves Business Forward</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            Indiway Softtech designs and engineers web platforms, mobile apps, ERP systems and cloud solutions for
            companies that measure technology by the growth it delivers.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-200 hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-500/40"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-emerald-500/50 hover:bg-slate-900 hover:text-emerald-400"
            >
              View Our Work
            </Link>
          </div>
        </div>

        <div className="relative">
          <SafeImage
            src={images.hero}
            alt="Indiway Softtech team collaborating on a software project"
            className="aspect-[4/3] w-full rounded-3xl shadow-2xl shadow-black/40 ring-1 ring-white/10"
            fallbackLabel="Team collaboration"
          />
          {/* Floating delivery metric card */}
          <div className="absolute -bottom-6 -left-4 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-black/20 sm:left-6 lg:-left-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-emerald-500 text-white">
              <Star className="h-5 w-5 fill-current" />
            </span>
            <div>
              <p className="text-xl font-bold text-slate-900">150+ Projects</p>
              <p className="text-xs font-medium text-slate-500">Delivered on time, every sprint</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricsStrip() {
  return (
    <section className="border-b border-slate-100 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        {metrics.map((m) => (
          <div key={m.label} className="flex flex-col items-center gap-1 px-4 py-4 text-center">
            <span className="bg-gradient-to-r from-orange-500 to-emerald-500 bg-clip-text text-4xl font-bold text-transparent">
              {m.value}
            </span>
            <span className="text-sm font-medium text-slate-600">{m.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesOverview() {
  return (
    <section className="bg-slate-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="What We Do"
          title="Full-Cycle Software Services Under One Roof"
          description="Six specialized practices that cover everything from first wireframe to production cloud operations."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              to="/services"
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-500/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/10 to-emerald-500/10 text-orange-500 transition-colors duration-300 group-hover:from-orange-500 group-hover:to-emerald-500 group-hover:text-white">
                <Icon name={s.icon} />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{s.short}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600">
                Learn more
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedPortfolio() {
  const featured = projects.slice(0, 3);
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Featured Work"
          title="Projects That Moved the Needle"
          description="Real products, real metrics. A snapshot of recent engagements across our practices."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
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
        <div className="mt-12 text-center">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-7 py-3 text-sm font-semibold text-slate-900 transition-all duration-200 hover:border-orange-500 hover:text-orange-600"
          >
            View All Projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function DeliveryProcess() {
  return (
    <section className="bg-slate-950 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="How We Work"
          title="A Delivery Process Built on Transparency"
          description="Four proven phases take your idea from first conversation to a production system we stand behind."
          dark
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <div
              key={step.number}
              className="relative rounded-2xl border border-slate-800 bg-slate-900/60 p-7 transition-colors duration-300 hover:border-orange-500/40"
            >
              <span className="bg-gradient-to-r from-orange-500 to-emerald-400 bg-clip-text text-4xl font-bold text-transparent">
                {step.number}
              </span>
              <h3 className="mt-4 text-base font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
              {i < processSteps.length - 1 && (
                <ArrowRight className="absolute -right-4 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-slate-700 lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-slate-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Client Voices"
          title="Trusted by Teams Who Count on Us"
          description="98% of our clients return for a second project. Here is why."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                <SafeImage src={t.avatar} alt={t.name} className="h-11 w-11 rounded-full ring-2 ring-orange-100" fallbackLabel={t.name} />
                <div>
                  <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">
                    {t.role}, {t.company}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function BottomCTA() {
  return (
    <section className="bg-slate-50 pb-20 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 to-emerald-500 px-8 py-16 text-center shadow-2xl shadow-orange-500/20 sm:px-16">
          <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <h2 className="relative text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Have an Idea? Let’s Engineer It Together.
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90">
            Book a free 30-minute consultation. We’ll review your goals, suggest the right approach and give you a
            transparent estimate — no obligation.
          </p>
          <Link
            to="/contact"
            className="relative mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-orange-600 shadow-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-xl"
          >
            Get a Free Quote
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <MetricsStrip />
      <ServicesOverview />
      <FeaturedPortfolio />
      <DeliveryProcess />
      <Testimonials />
      <BottomCTA />
    </>
  );
}
