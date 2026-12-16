import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Briefcase, ChevronRight, Home, Layers, Mail, Phone, Users } from 'lucide-react';
import Logo from './Logo';
import { contact, navLinks } from '../data/siteData';

const navIcons = {
  '/': Home,
  '/services': Layers,
  '/work': Briefcase,
  '/about': Users,
  '/contact': Mail,
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const mq = window.matchMedia('(min-width: 1024px)');
    const onBreakpoint = (e) => {
      if (e.matches) setOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    mq.addEventListener('change', onBreakpoint);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      mq.removeEventListener('change', onBreakpoint);
    };
  }, [open]);

  const linkClasses = ({ isActive }) =>
    `relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
      isActive ? 'text-orange-600' : 'text-slate-600 hover:text-slate-900'
    }`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] border-b border-slate-200/70 transition-all duration-300 ${
          open
            ? 'bg-white shadow-sm shadow-slate-900/5'
            : scrolled
              ? 'bg-white/95 shadow-sm shadow-slate-900/5 backdrop-blur-lg'
              : 'bg-white/85 backdrop-blur-md'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main">
          <Logo onClick={() => setOpen(false)} />

          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <NavLink key={link.path} to={link.path} className={linkClasses}>
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-orange-500 to-emerald-500 transition-opacity duration-200 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-orange-500/30 transition-all duration-200 hover:bg-orange-600 hover:shadow-md hover:shadow-orange-500/30 sm:inline-flex"
            >
              Get a Free Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 lg:hidden ${
                open
                  ? 'border-orange-200 bg-orange-50 text-orange-600 shadow-sm shadow-orange-500/10'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-orange-200 hover:bg-orange-50/50 hover:text-orange-600'
              }`}
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <span className="relative flex h-4 w-5 flex-col items-center justify-center">
                <span
                  className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
                    open ? 'translate-y-0 rotate-45' : '-translate-y-1.5 rotate-0'
                  }`}
                />
                <span
                  className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-200 ease-out ${
                    open ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'
                  }`}
                />
                <span
                  className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
                    open ? 'translate-y-0 -rotate-45' : 'translate-y-1.5 rotate-0'
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile slide-out drawer (rendered outside <header> so backdrop-blur doesn't clip fixed height) */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal={open}
        aria-label="Mobile navigation"
        aria-hidden={!open}
        className={`fixed inset-x-0 bottom-0 top-16 z-[55] transition-[visibility] lg:hidden ${
          open ? 'pointer-events-auto visible delay-0' : 'pointer-events-none invisible delay-300'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-slate-950/55 backdrop-blur-sm transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setOpen(false)}
        />

        {/* Drawer panel */}
        <div
          className={`relative ml-auto flex h-full w-80 max-w-[86vw] flex-col overflow-hidden border-l border-slate-200 bg-white shadow-2xl shadow-slate-950/25 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Brand gradient top accent */}
          <div className="h-1 w-full shrink-0 bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-500" />

          {/* Subtle ambient glow that preserves high-contrast white surface */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-orange-500/[0.06] blur-2xl" />
          <div className="pointer-events-none absolute -left-16 bottom-12 h-44 w-44 rounded-full bg-emerald-500/[0.06] blur-2xl" />

          <div className="relative flex flex-1 flex-col justify-between overflow-y-auto px-4 py-5">
            <div>
              <div className="mb-3 flex items-center justify-between px-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-orange-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Navigation
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                {navLinks.map((link, index) => {
                  const NavIcon = navIcons[link.path] || Home;
                  return (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      tabIndex={open ? 0 : -1}
                      style={{ transitionDelay: open ? `${index * 45 + 60}ms` : '0ms' }}
                      className={({ isActive }) =>
                        `group flex items-center justify-between rounded-xl border px-3 py-3 text-sm font-medium transition-all duration-300 ${
                          open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
                        } ${
                          isActive
                            ? 'border-orange-200/80 bg-gradient-to-r from-orange-50 to-emerald-50/40 font-semibold text-orange-600 shadow-sm shadow-orange-500/5'
                            : 'border-transparent text-slate-800 hover:border-slate-200/80 hover:bg-slate-50 hover:text-orange-600'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span className="flex items-center gap-3">
                            <span
                              className={`flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-200 ${
                                isActive
                                  ? 'bg-gradient-to-br from-orange-500 to-emerald-500 text-white shadow-sm shadow-orange-500/25'
                                  : 'bg-slate-100 text-slate-600 group-hover:bg-orange-100 group-hover:text-orange-600'
                              }`}
                            >
                              <NavIcon className="h-4 w-4" />
                            </span>
                            <span>{link.label}</span>
                          </span>
                          <ChevronRight
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isActive
                                ? 'text-orange-500'
                                : 'text-slate-400 group-hover:translate-x-0.5 group-hover:text-orange-500'
                            }`}
                          />
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>

              <div
                style={{ transitionDelay: open ? `${navLinks.length * 45 + 80}ms` : '0ms' }}
                className={`mt-5 transition-all duration-300 ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                }`}
              >
                <Link
                  to="/contact"
                  tabIndex={open ? 0 : -1}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition-all duration-200 hover:from-orange-600 hover:to-orange-700 hover:shadow-xl hover:shadow-orange-500/30 active:scale-[0.99]"
                >
                  Get a Free Quote
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* Quick contact card at drawer bottom */}
            <div
              style={{ transitionDelay: open ? `${navLinks.length * 45 + 130}ms` : '0ms' }}
              className={`mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/90 p-3.5 transition-all duration-300 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
              }`}
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Quick Connect</p>
              <div className="mt-2.5 flex flex-col gap-2 text-xs">
                <a
                  href={`tel:${contact.phone.replace(/\s/g, '')}`}
                  tabIndex={open ? 0 : -1}
                  className="inline-flex items-center gap-2 font-medium text-slate-700 transition-colors hover:text-orange-600"
                >
                  <Phone className="h-3.5 w-3.5 text-emerald-500" />
                  {contact.phone}
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  tabIndex={open ? 0 : -1}
                  className="inline-flex items-center gap-2 truncate font-medium text-slate-700 transition-colors hover:text-orange-600"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-orange-500" />
                  <span className="truncate">{contact.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
