import { Link } from 'react-router-dom';
import { Linkedin, ArrowRight, Target, Eye } from 'lucide-react';
import SafeImage from '../components/SafeImage';
import SectionHeading from '../components/SectionHeading';
import Icon from '../components/Icon';
import { about, team, images, metrics } from '../data/siteData';

export default function About() {
  return (
    <>
      {/* Story header with office image */}
      <section className="bg-[#0F172A] pb-20 pt-32 lg:pt-40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-green/40 bg-brand-green/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#6EE7A8]">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-coral" />
              About indiWAY
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              A Team Obsessed With{' '}
              <span className="bg-gradient-to-r from-[#F07D6B] via-brand-coral to-[#5DC48A] bg-clip-text text-transparent">
                Client Outcomes
              </span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-300">{about.story}</p>
            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {metrics.map((m) => (
                <div key={m.label}>
                  <p className="text-2xl font-bold text-[#5DC48A]">{m.value}</p>
                  <p className="mt-1 text-xs text-slate-400">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
          <SafeImage
            src={images.aboutOffice}
            alt="Inside the indiWAY office"
            className="aspect-[4/3] w-full rounded-3xl shadow-2xl ring-1 ring-white/10"
            fallbackLabel="Our office"
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-surface-pearl py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="Our Compass" title="Mission & Vision" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-surface-border bg-surface-white p-10 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-coral text-white shadow-lg shadow-brand-coral/30">
                <Target className="h-7 w-7" />
              </span>
              <h3 className="mt-6 text-xl font-bold text-surface-charcoal">Our Mission</h3>
              <p className="mt-3 text-base leading-relaxed text-surface-charcoal/80">{about.mission}</p>
            </div>
            <div className="rounded-3xl border border-surface-border bg-surface-white p-10 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green text-white shadow-lg shadow-brand-green/30">
                <Eye className="h-7 w-7" />
              </span>
              <h3 className="mt-6 text-xl font-bold text-surface-charcoal">Our Vision</h3>
              <p className="mt-3 text-base leading-relaxed text-surface-charcoal/80">{about.vision}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-surface-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Why Choose Us"
            title="Why Choose indiWAY"
            description="Four commitments that show up in every sprint, invoice and release — not just in our pitch deck."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {about.differentiators.map((d) => (
              <div
                key={d.title}
                className="flex gap-5 rounded-2xl border border-surface-border bg-surface-pearl p-8 transition-all duration-300 hover:border-brand-coral/35 hover:bg-surface-white hover:shadow-lg"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-steel-light text-brand-steel">
                  <Icon name={d.icon} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-surface-charcoal">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-surface-charcoal/80">{d.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-surface-pearl py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Leadership"
            title="Meet the Core Team"
            description="The senior people who will actually work on your project — and stay with it for the long run."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="group flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative">
                  <SafeImage src={member.avatar} alt={member.name} className="aspect-square w-full" fallbackLabel={member.name} />
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-surface-white/95 text-brand-steel shadow-md opacity-0 transition-all duration-300 hover:bg-brand-coral hover:text-white group-hover:opacity-100"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-base font-semibold text-surface-charcoal">{member.name}</h3>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-brand-steel">{member.role}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-surface-charcoal/75">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-[#0F172A] p-10 text-center sm:p-14">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Want to work with this team?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
              We’re always glad to talk through a new idea — even if it’s just a rough sketch on a napkin.
            </p>
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-brand-coral px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-coral/30 transition-all duration-200 hover:bg-brand-coral-hover"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
