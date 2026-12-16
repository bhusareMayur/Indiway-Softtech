import { Link } from 'react-router-dom';
import { APP_NAME } from '../data/siteData';

// Dual-swoosh SVG logo mark in Terracotta Coral-Orange (#D8533E) + Forest Green (#238B51).
function LogoMark({ className = 'h-9 w-10' }) {
  return (
    <svg viewBox="0 0 44 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 22C9 10 21 4 38 7C27 9.5 18 15 11.5 23.5C9 26.5 5 25.5 4 22Z"
        fill="#D8533E"
      />
      <path
        d="M6 29.5C15 24 27 20.5 40 21.5C30 26.5 19.5 32.5 9.5 34.5C5.5 35.2 3.5 31.2 6 29.5Z"
        fill="#238B51"
      />
    </svg>
  );
}

export default function Logo({ dark = false, onClick }) {
  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-2.5" aria-label={`${APP_NAME} home`}>
      <LogoMark className="h-9 w-10 transition-transform duration-200 group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span className="text-xl font-extrabold tracking-tight">
          <span className={dark ? 'text-[#7AA3C7]' : 'text-brand-steel'}>indi</span>
          <span className="text-brand-coral">WAY</span>
        </span>
        <span
          className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
            dark ? 'text-slate-300' : 'text-surface-charcoal'
          }`}
        >
          The Software Company
        </span>
      </span>
    </Link>
  );
}
