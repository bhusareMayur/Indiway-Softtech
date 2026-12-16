import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, ArrowUpRight } from 'lucide-react';
import Icon from '../components/Icon';
import SectionHeading from '../components/SectionHeading';
import { services, engagementModels, faqs } from '../data/siteData';

function ServiceBlock({ service, index }) {
  const reversed = index % 2 === 1;
  return (
    <article className="grid gap-10 rounded-3xl border border-surface-border bg-surface-white p-8 shadow-sm lg:grid-cols-2 lg:gap-14 lg:p-12">
      <div className={reversed ? 'lg:order-2' : ''}>
        <span className="inline-flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-coral-light text-brand-coral">
            <Icon name={service.icon} />
          </span>
          <span className="rounded-full bg-brand-green-light px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-green">
            Service {String(index + 1).padStart(2, '0')}
          </span>
        </span>
        <h2 className="mt-5 text-2xl font-bold tracking-tight text-surface-charcoal sm:text-3xl">{service.title}</h2>
        <p className="mt-4 text-base leading-relaxed text-surface-charcoal/80">{service.overview}</p>
        <div className="mt-6 rounded-2xl border border-brand-steel/15 bg-brand-steel-light p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-steel">Ideal Client Profile</h3>
          <p className="mt-2 text-sm leading-relaxed text-surface-charcoal/80">{service.idealClient}</p>
        </div>
        <Link
          to="/contact"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-brand-coral px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-coral/30 transition-all duration-200 hover:bg-brand-coral-hover"
        >
          Discuss This Service
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className={reversed ? 'lg:order-1' : ''}>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-steel">What We Deliver</h3>
        <ul className="mt-4 space-y-3">
          {service.deliverables.map((d) => (
            <li key={d} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green-light text-brand-green">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              <span className="text-sm leading-relaxed text-surface-charcoal/85">{d}</span>
            </li>
          ))}
        </ul>
        <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-brand-steel">Tech Stack</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {service.techStack.map((t) => (
            <span
              key={t}
              className="rounded-full border border-brand-steel/20 bg-brand-steel-light px-3.5 py-1.5 text-xs font-medium text-brand-steel"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function EngagementModels() {
  return (
    <section className="bg-[#0F172A] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Engagement Models"
          title="Work With Us the Way That Fits"
          description="Three flexible commercial models, each with clearly defined scope, pricing and communication rhythms."
          dark
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {engagementModels.map((m) => (
            <div
              key={m.title}
              className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/70 p-8 transition-colors duration-300 hover:border-brand-green/50"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green/15 text-[#5DC48A]">
                <Icon name={m.icon} />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">{m.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{m.description}</p>
              <ul className="mt-5 space-y-2 border-t border-slate-800 pt-5">
                {m.bestFor.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-xs text-slate-300">
                    <Check className="h-3.5 w-3.5 text-[#5DC48A]" strokeWidth={3} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqItem({ faq, isOpen, onToggle }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-surface-border bg-surface-white transition-colors duration-200">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="text-sm font-semibold text-surface-charcoal sm:text-base">{faq.question}</span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
            isOpen ? 'rotate-180 bg-brand-coral text-white' : 'bg-brand-steel-light text-brand-steel'
          }`}
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-sm leading-relaxed text-surface-charcoal/80">{faq.answer}</p>
        </div>
      </div>
    </div>
  );
}

function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section className="bg-surface-pearl py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="FAQ"
          title="Questions Clients Ask Before Starting"
          description="Straight answers on timelines, pricing, revisions and ownership. Anything else — just ask."
        />
        <div className="mt-12 space-y-4">
          {faqs.map((f, i) => (
            <FaqItem key={f.question} faq={f} isOpen={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? -1 : i)} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-steel hover:text-brand-steel-hover"
          >
            Still have questions? Talk to our team
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <>
      <section className="bg-[#0F172A] pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our Services"
            title="Software Services Engineered for Outcomes"
            description="From websites and mobile apps to customized business software — every engagement gets senior engineers, honest timelines and measurable results."
            dark
          />
        </div>
      </section>

      <section className="bg-surface-pearl py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:gap-12 lg:px-8">
          {services.map((s, i) => (
            <ServiceBlock key={s.slug} service={s} index={i} />
          ))}
        </div>
      </section>

      <EngagementModels />
      <Faq />
    </>
  );
}
