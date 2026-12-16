import { Link } from 'react-router-dom';
import { APP_NAME } from '../data/siteData';

// Geometric SVG logo mark in brand orange + emerald.
// To use a real client logo instead: drop logo.png / logo.svg into public/assets/
// and replace the <svg> below with:
//   <img src="/assets/logo.png" alt={APP_NAME} className="h-9 w-auto" />
function LogoMark({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="16" height="36" rx="4" fill="#F97316" />
      <rect x="22" y="2" width="16" height="16" rx="4" fill="#10B981" />
      <rect x="22" y="22" width="16" height="16" rx="8" fill="#10B981" opacity="0.55" />
      <circle cx="10" cy="14" r="3.5" fill="#FFFFFF" />
    </svg>
  );
}

export default function Logo({ dark = false, onClick }) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-2.5 group" aria-label={`${APP_NAME} home`}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={`text-lg font-bold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
          Indiway<span className="text-orange-500"> Softtech</span>
        </span>
        <span className={`text-[10px] font-medium uppercase tracking-[0.18em] ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
          Software · Web · Cloud
        </span>
      </span>
    </Link>
  );
}
