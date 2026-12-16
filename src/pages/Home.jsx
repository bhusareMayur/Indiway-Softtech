import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import SafeImage from '../components/SafeImage';
import { services, projects, processSteps, testimonials, metrics, images } from '../data/siteData';
import Icon from '../components/Icon';
import SectionHeading from '../components/SectionHeading';

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0F172A]">
      {/* Ambient brand glows */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-coral/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-brand-green/15 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-steel/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-32">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-green/40 bg-brand-green/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#6EE7A8]">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-coral" />
            Specialist in Customized Software
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            We Build Software That{' '}
            <span className="bg-gradient-to-r from-[#F07D6B] via-brand-coral to-[#5DC48A] bg-clip-text text-transparent">
              Moves Business Forward
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            indiWAY (The Software Company) designs and engineers customized software, corporate websites, and web &amp;
            mobile applications built around your exact business growth goals.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-coral px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-coral/30 transition-all duration-200 hover:bg-brand-coral-hover hover:shadow-xl hover:shadow-brand-coral/40"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-steel/50 bg-slate-900/70 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-brand-steel hover:bg-brand-steel/20 hover:text-[#A3C7E4]"
            >
              View Our Work
            </Link>
          </div>
        </div>

        <div className="relative">
          <SafeImage
            src={images.hero}
            alt="indiWAY team collaborating on a customized software project"
            className="aspect-[4/3] w-full rounded-3xl shadow-2xl shadow-black/40 ring-1 ring-white/10"
            fallbackLabel="Team collaboration"
          />
          {/* Floating delivery metric card */}
          <div className="absolute -bottom-6 -left-4 flex items-center gap-4 rounded-2xl border border-surface-border bg-surface-white p-4 shadow-xl shadow-black/20 sm:left-6 lg:-left-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-coral to-brand-green text-white">
              <Star className="h-5 w-5 fill-current" />
            </span>
            <div>
              <p className="text-xl font-bold text-brand-green">150+ Projects</p>
              <p className="text-xs font-medium text-surface-charcoal/70">Delivered on time, every sprint</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricsStrip() {
  return (
    <section className="border-b border-surface-border bg-surface-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        {metrics.map((m) => (
          <div key={m.label} className="flex flex-col items-center gap-1 px-4 py-4 text-center">
            <span className="text-4xl font-bold text-brand-green">{m.value}</span>
            <span className="text-sm font-medium text-surface-charcoal/80">{m.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesOverview() {
  return (
    <section className="bg-surface-pearl py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="What We Do"
          title="Core Software Services Under One Roof"
          description="Five specialized practices covering software development, website development, web & mobile apps, and customized software."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, index) => {
            const isSpecialist = index === services.length - 1;
            return (
              <Link
                key={s.slug}
                to="/services"
                className={`group flex flex-col rounded-2xl border bg-surface-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-coral/40 hover:shadow-xl hover:shadow-brand-coral/10 ${
                  isSpecialist
                    ? 'border-brand-green/30 bg-gradient-to-br from-surface-white via-surface-white to-brand-green-light/60 sm:col-span-2 lg:col-span-2'
                    : 'border-surface-border'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${
                      isSpecialist
                        ? 'bg-brand-green-light text-brand-green group-hover:bg-brand-green group-hover:text-white'
                        : 'bg-brand-steel-light text-brand-steel group-hover:bg-brand-coral group-hover:text-white'
                    }`}
                  >
                    <Icon name={s.icon} />
                  </span>
                  {isSpecialist && (
                    <span className="rounded-full border border-brand-green/25 bg-brand-green-light px-3 py-1 text-xs font-semibold text-brand-green">
                      Core Specialty
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-surface-charcoal">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-surface-charcoal/75">{s.short}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-steel transition-colors group-hover:text-brand-coral">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeaturedPortfolio() {
  const featured = projects.slice(0, 3);
  return (
    <section className="bg-surface-white py-20 lg:py-24">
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
        <div className="mt-12 text-center">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 rounded-xl border border-surface-border bg-surface-white px-7 py-3 text-sm font-semibold text-surface-charcoal transition-all duration-200 hover:border-brand-coral hover:bg-brand-coral-light hover:text-brand-coral"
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
    <section className="bg-[#0F172A] py-20 lg:py-24">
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
              className="relative rounded-2xl border border-slate-800 bg-slate-900/70 p-7 transition-colors duration-300 hover:border-brand-coral/50"
            >
              <span className="bg-gradient-to-r from-[#F07D6B] to-[#5DC48A] bg-clip-text text-4xl font-bold text-transparent">
                {step.number}
              </span>
              <h3 className="mt-4 text-base font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
              {i < processSteps.length - 1 && (
                <ArrowRight className="absolute -right-4 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-brand-steel lg:block" />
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
    <section className="bg-surface-pearl py-20 lg:py-24">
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
              className="flex flex-col rounded-2xl border border-surface-border bg-surface-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-brand-coral text-brand-coral" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-surface-charcoal/80">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-surface-border pt-5">
                <SafeImage
                  src={t.avatar}
                  alt={t.name}
                  className="h-11 w-11 rounded-full ring-2 ring-brand-green/20"
                  fallbackLabel={t.name}
                />
                <div>
                  <p className="text-sm font-semibold text-surface-charcoal">{t.name}</p>
                  <p className="text-xs text-brand-steel">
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
    <section className="bg-surface-pearl pb-20 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-coral via-[#B44A3D] to-brand-green px-8 py-16 text-center shadow-2xl shadow-brand-coral/20 sm:px-16">
          <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <h2 className="relative text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Have an Idea? Let’s Engineer It Together.
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90">
            Book a free 30-minute consultation. We’ll review your goals, suggest the right customized software approach
            and give you a transparent estimate — no obligation.
          </p>
          <Link
            to="/contact"
            className="relative mt-8 inline-flex items-center gap-2 rounded-xl bg-surface-white px-8 py-3.5 text-sm font-semibold text-brand-coral shadow-lg transition-all duration-200 hover:scale-[1.02] hover:bg-brand-coral-light hover:shadow-xl"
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
