import { useState } from 'react';

// Renders an image with a graceful fallback so a broken URL never appears
// on the page. Shows a skeleton while loading and a branded placeholder on error.
export default function SafeImage({ src, alt = '', className = '', fallbackLabel = 'Indiway Softtech' }) {
  const [status, setStatus] = useState('loading'); // 'loading' | 'ok' | 'error'

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      {status !== 'ok' && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-100 via-slate-50 to-orange-50" />
      )}
      {status === 'error' ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-orange-50 to-emerald-50">
          <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10 opacity-60" aria-hidden="true">
            <rect x="2" y="2" width="16" height="36" rx="4" fill="#F97316" />
            <rect x="22" y="2" width="16" height="16" rx="4" fill="#10B981" />
            <rect x="22" y="22" width="16" height="16" rx="8" fill="#10B981" opacity="0.55" />
          </svg>
          <span className="text-xs font-medium text-slate-500">{fallbackLabel}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setStatus('ok')}
          onError={() => setStatus('error')}
          className={`relative h-full w-full object-cover transition-opacity duration-500 ${
            status === 'ok' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
