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
      <section className="bg-slate-950 pb-20 pt-32 lg:pt-40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              About Indiway Softtech
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              A Team Obsessed With <span className="bg-gradient-to-r from-orange-500 to-emerald-400 bg-clip-text text-transparent">Client Outcomes</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-300">{about.story}</p>
            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {metrics.map((m) => (
                <div key={m.label}>
                  <p className="text-2xl font-bold text-white">{m.value}</p>
                  <p className="mt-1 text-xs text-slate-400">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
          <SafeImage
            src={images.aboutOffice}
            alt="Inside the Indiway Softtech office"
            className="aspect-[4/3] w-full rounded-3xl shadow-2xl ring-1 ring-white/10"
            fallbackLabel="Our office"
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="Our Compass" title="Mission & Vision" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30">
                <Target className="h-7 w-7" />
              </span>
              <h3 className="mt-6 text-xl font-bold text-slate-900">Our Mission</h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{about.mission}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/30">
                <Eye className="h-7 w-7" />
              </span>
              <h3 className="mt-6 text-xl font-bold text-slate-900">Our Vision</h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{about.vision}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Why Choose Us"
            title="Why Choose Indiway Softtech"
            description="Four commitments that show up in every sprint, invoice and release — not just in our pitch deck."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {about.differentiators.map((d) => (
              <div
                key={d.title}
                className="flex gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-8 transition-all duration-300 hover:border-orange-200 hover:bg-white hover:shadow-lg"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/10 to-emerald-500/10 text-orange-500">
                  <Icon name={d.icon} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{d.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-slate-50 py-20 lg:py-24">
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
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative">
                  <SafeImage src={member.avatar} alt={member.name} className="aspect-square w-full" fallbackLabel={member.name} />
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-md opacity-0 transition-all duration-300 hover:bg-orange-500 hover:text-white group-hover:opacity-100"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-base font-semibold text-slate-900">{member.name}</h3>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-orange-600">{member.role}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-slate-950 p-10 text-center sm:p-14">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Want to work with this team?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
              We’re always glad to talk through a new idea — even if it’s just a rough sketch on a napkin.
            </p>
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-200 hover:bg-orange-600"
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
