import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
  UserRound,
  Globe,
  Building2,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { contact, FORM_ACCESS_KEY, GOOGLE_MAPS_EMBED_URL, whatsappLink } from '../data/siteData';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  details: '',
};

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Please enter a valid work email.';
  if (!/^[+\d][\d\s-]{7,15}$/.test(form.phone.trim())) errors.phone = 'Please enter a valid phone / WhatsApp number.';
  if (!form.service) errors.service = 'Please select a service.';
  if (!form.budget) errors.budget = 'Please select an estimated budget.';
  if (form.details.trim().length < 20) errors.details = 'Please describe your project in at least 20 characters.';
  return errors;
}

function Field({ label, error, children, htmlFor }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-surface-charcoal">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-brand-coral">
          <AlertCircle className="h-3.5 w-3.5" />
          {error}
        </p>
      )}
    </div>
  );
}

const inputClasses = (hasError) =>
  `w-full rounded-xl border bg-surface-white px-4 py-3 text-sm text-surface-charcoal placeholder-slate-400 outline-none transition-all duration-200 focus:ring-2 focus:ring-brand-coral/25 ${
    hasError ? 'border-brand-coral focus:border-brand-coral' : 'border-surface-border focus:border-brand-coral'
  }`;

function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const simulated = !FORM_ACCESS_KEY;

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setStatus('submitting');
    try {
      if (simulated) {
        await new Promise((r) => setTimeout(r, 900));
      } else {
        const data = new FormData();
        data.append('access_key', FORM_ACCESS_KEY);
        Object.entries(form).forEach(([k, v]) => data.append(k, v));
        const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
        if (!res.ok) throw new Error('Submission failed');
      }
      setStatus('success');
      setForm(initialForm);
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-brand-green/30 bg-brand-green-light p-10 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-green text-white shadow-lg shadow-brand-green/30">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h3 className="mt-6 text-2xl font-bold text-surface-charcoal">Thank you, {form.name || 'friend'}!</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-surface-charcoal/80">
          Your project enquiry has been received.{' '}
          {simulated
            ? '(Demo mode — connect a form access key in the environment settings to receive real submissions by email.) '
            : ''}
          Our team will get back to you within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-7 inline-flex items-center gap-2 rounded-xl border border-brand-green/30 bg-surface-white px-6 py-3 text-sm font-semibold text-brand-green transition-colors hover:bg-brand-green-light"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl border border-surface-border bg-surface-white p-8 shadow-sm sm:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name *" error={errors.name} htmlFor="name">
          <input
            id="name"
            type="text"
            placeholder="Jane Sharma"
            value={form.name}
            onChange={set('name')}
            className={inputClasses(!!errors.name)}
          />
        </Field>
        <Field label="Work Email *" error={errors.email} htmlFor="email">
          <input
            id="email"
            type="email"
            placeholder="jane@company.com"
            value={form.email}
            onChange={set('email')}
            className={inputClasses(!!errors.email)}
          />
        </Field>
        <Field label="Phone / WhatsApp *" error={errors.phone} htmlFor="phone">
          <input
            id="phone"
            type="tel"
            placeholder="+91 86 00 39 59 37"
            value={form.phone}
            onChange={set('phone')}
            className={inputClasses(!!errors.phone)}
          />
        </Field>
        <Field label="Service Interested In *" error={errors.service} htmlFor="service">
          <select
            id="service"
            value={form.service}
            onChange={set('service')}
            className={`${inputClasses(!!errors.service)} ${form.service ? '' : 'text-slate-400'}`}
          >
            <option value="" disabled>
              Select a service
            </option>
            {contact.serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Estimated Budget *" error={errors.budget} htmlFor="budget">
            <select
              id="budget"
              value={form.budget}
              onChange={set('budget')}
              className={`${inputClasses(!!errors.budget)} ${form.budget ? '' : 'text-slate-400'}`}
            >
              <option value="" disabled>
                Select a budget range
              </option>
              {contact.budgetOptions.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Project Details *" error={errors.details} htmlFor="details">
            <textarea
              id="details"
              rows={5}
              placeholder="Tell us about your goals, target users and any must-have features…"
              value={form.details}
              onChange={set('details')}
              className={`${inputClasses(!!errors.details)} resize-y`}
            />
          </Field>
        </div>
      </div>

      {status === 'error' && (
        <p className="mt-5 flex items-center gap-2 rounded-xl bg-brand-coral-light px-4 py-3 text-sm font-medium text-brand-coral">
          <AlertCircle className="h-4 w-4" />
          Something went wrong sending your message. Please try again or reach us on WhatsApp.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-coral px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-brand-coral/30 transition-all duration-200 hover:bg-brand-coral-hover disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send Enquiry
            <Send className="h-4 w-4" />
          </>
        )}
      </button>
      <p className="mt-4 text-center text-xs text-surface-charcoal/60">
        By submitting, you agree to our privacy policy. We never share your details.
      </p>
    </form>
  );
}

function ContactCards() {
  const cards = [
    {
      icon: UserRound,
      title: 'Contact Person',
      line: `${contact.contactPerson} · ${contact.phone}`,
      href: `tel:${contact.phone.replace(/\s/g, '')}`,
      accent: 'text-brand-coral bg-brand-coral-light',
    },
    {
      icon: Phone,
      title: 'Sales Enquiry',
      line: contact.salesPhone,
      href: `tel:${contact.salesPhone.replace(/\s/g, '')}`,
      accent: 'text-brand-green bg-brand-green-light',
    },
    {
      icon: Mail,
      title: 'Email Us',
      line: contact.email,
      href: `mailto:${contact.email}`,
      accent: 'text-brand-coral bg-brand-coral-light',
    },
    {
      icon: Globe,
      title: 'Official Website',
      line: contact.websiteDisplay,
      href: contact.website,
      accent: 'text-brand-steel bg-brand-steel-light',
      isLinkText: true,
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp Quick Chat',
      line: 'Typically replies within minutes',
      href: whatsappLink(),
      accent: 'text-brand-green bg-brand-green-light',
    },
    {
      icon: MapPin,
      title: contact.address.label,
      line: `${contact.address.line1}, ${contact.address.line2}`,
      href: null,
      accent: 'text-brand-coral bg-brand-coral-light',
    },
    {
      icon: Building2,
      title: 'Branch Offices',
      line: contact.branchesDisplay,
      href: null,
      accent: 'text-brand-steel bg-brand-steel-light',
    },
    {
      icon: Clock,
      title: 'Working Hours',
      line: contact.hours.map((h) => `${h.days}: ${h.time}`).join(' · '),
      href: null,
      accent: 'text-brand-green bg-brand-green-light',
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      {cards.map((c) => {
        const IconComp = c.icon;
        const content = (
          <>
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${c.accent}`}>
              <IconComp className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-surface-charcoal">{c.title}</h3>
              <p
                className={`mt-1 break-words text-sm leading-relaxed ${
                  c.isLinkText ? 'font-medium text-brand-steel' : 'text-surface-charcoal/75'
                }`}
              >
                {c.line}
              </p>
            </div>
          </>
        );
        const base =
          'flex items-start gap-4 rounded-2xl border border-surface-border bg-surface-white p-5 shadow-sm transition-all duration-200';
        return c.href ? (
          <a
            key={c.title}
            href={c.href}
            target={c.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className={`${base} hover:-translate-y-0.5 hover:border-brand-coral/50 hover:shadow-md`}
          >
            {content}
          </a>
        ) : (
          <div key={c.title} className={base}>
            {content}
          </div>
        );
      })}
    </div>
  );
}

export default function Contact() {
  return (
    <>
      <section className="bg-[#0F172A] pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Contact Us"
            title="Let’s Talk About Your Project"
            description="Share a few details and we’ll respond within one business day with next steps, honest advice and a transparent estimate."
            dark
          />
        </div>
      </section>

      <section className="bg-surface-pearl py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
          <div className="lg:col-span-2">
            <ContactCards />
          </div>
        </div>

        {GOOGLE_MAPS_EMBED_URL ? (
          <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-3xl border border-surface-border shadow-sm">
              <iframe
                src={GOOGLE_MAPS_EMBED_URL}
                title="indiWAY Head Office location"
                className="h-[380px] w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        ) : null}
      </section>
    </>
  );
}
