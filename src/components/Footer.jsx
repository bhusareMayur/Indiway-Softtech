import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Linkedin, Twitter, Instagram, Github, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import { brand, contact, footerLinks, socialLinks } from '../data/siteData';

const socialIcons = { LinkedIn: Linkedin, Twitter, Instagram, GitHub: Github };

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <Logo dark />
            <p className="mt-5 text-sm leading-relaxed text-slate-400">{brand.description}</p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map((s) => {
                const IconComp = socialIcons[s.label] || Github;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 transition-all duration-200 hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-orange-400"
                  >
                    <IconComp className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.quickLinks.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="text-sm text-slate-400 transition-colors hover:text-orange-400">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.services.map((l) => (
                <li key={l.label}>
                  <Link to={l.path} className="text-sm text-slate-400 transition-colors hover:text-emerald-400">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Get in Touch</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                <a href={`mailto:${contact.email}`} className="text-slate-400 transition-colors hover:text-orange-400">
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="text-slate-400 transition-colors hover:text-emerald-400">
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                <span className="text-slate-400">
                  {contact.address.line1}
                  <br />
                  {contact.address.line2}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span className="text-slate-400">{contact.hours[0].days}: {contact.hours[0].time}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {year} Indiway Softtech. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {footerLinks.legal.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className="group inline-flex items-center gap-1 text-xs text-slate-500 transition-colors hover:text-orange-400"
              >
                {l.label}
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
