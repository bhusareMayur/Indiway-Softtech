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
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { contact, FORM_ACCESS_KEY, whatsappLink } from '../data/siteData';
import { GOOGLE_MAPS_EMBED_URL } from '../data/siteData';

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
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
          <AlertCircle className="h-3.5 w-3.5" />
          {error}
        </p>
      )}
    </div>
  );
}

const inputClasses = (hasError) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all duration-200 focus:ring-2 focus:ring-orange-500/30 ${
    hasError ? 'border-red-400 focus:border-red-500' : 'border-slate-300 focus:border-orange-500'
  }`;

function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const simulated = !FORM_ACCESS_KEY; // no access key configured: show a clean simulated confirmation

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
        // Simulated confirmation state (no VITE_FORM_ACCESS_KEY set)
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
      <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-emerald-200 bg-emerald-50 p-10 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h3 className="mt-6 text-2xl font-bold text-slate-900">Thank you, {form.name || 'friend'}!</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
          Your project enquiry has been received. {simulated ? '(Demo mode — connect a form access key in the environment settings to receive real submissions by email.) ' : ''}Our team will get back to you within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-7 inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-white px-6 py-3 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-100"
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
      className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10"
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
        <Field label="Phone / WhatsApp *" error={errors.phone} htmlFor="phone" >
          <input
            id="phone"
            type="tel"
            placeholder="+91 98765 43210"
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
        <p className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          <AlertCircle className="h-4 w-4" />
          Something went wrong sending your message. Please try again or reach us on WhatsApp.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-orange-500/30 transition-all duration-200 hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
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
      <p className="mt-4 text-center text-xs text-slate-500">
        By submitting, you agree to our privacy policy. We never share your details.
      </p>
    </form>
  );
}

function ContactCards() {
  const cards = [
    {
      icon: Mail,
      title: 'Email Us',
      line: contact.email,
      href: `mailto:${contact.email}`,
      accent: 'text-orange-500 bg-orange-50',
    },
    {
      icon: Phone,
      title: 'Call Us',
      line: contact.phone,
      href: `tel:${contact.phone.replace(/\s/g, '')}`,
      accent: 'text-emerald-500 bg-emerald-50',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp Quick Chat',
      line: 'Typically replies within minutes',
      href: whatsappLink(),
      accent: 'text-emerald-600 bg-emerald-50',
    },
    {
      icon: MapPin,
      title: 'Office Address',
      line: `${contact.address.line1}, ${contact.address.line2}`,
      href: null,
      accent: 'text-orange-500 bg-orange-50',
    },
    {
      icon: Clock,
      title: 'Working Hours',
      line: contact.hours.map((h) => `${h.days}: ${h.time}`).join(' · '),
      href: null,
      accent: 'text-emerald-500 bg-emerald-50',
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      {cards.map((c) => {
        const IconComp = c.icon;
        const content = (
          <>
            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${c.accent}`}>
              <IconComp className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">{c.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{c.line}</p>
            </div>
          </>
        );
        const base =
          'flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200';
        return c.href ? (
          <a
            key={c.title}
            href={c.href}
            target={c.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className={`${base} hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md`}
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
      <section className="bg-slate-950 pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Contact Us"
            title="Let’s Talk About Your Project"
            description="Share a few details and we’ll respond within one business day with next steps, honest advice and a transparent estimate."
            dark
          />
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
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
            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
              <iframe
                src={GOOGLE_MAPS_EMBED_URL}
                title="Indiway Softtech office location"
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
