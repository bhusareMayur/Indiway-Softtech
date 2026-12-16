import { useState } from 'react';

// Renders an image with a graceful fallback so a broken URL never appears
// on the page. Shows a skeleton while loading and a branded placeholder on error.
export default function SafeImage({ src, alt = '', className = '', fallbackLabel = 'indiWAY' }) {
  const [status, setStatus] = useState('loading'); // 'loading' | 'ok' | 'error'

  return (
    <div className={`relative overflow-hidden bg-surface-pearl ${className}`}>
      {status !== 'ok' && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-surface-pearl via-surface-white to-brand-coral-light" />
      )}
      {status === 'error' ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-coral-light via-surface-white to-brand-green-light">
          <svg viewBox="0 0 44 40" fill="none" className="h-10 w-11 opacity-75" aria-hidden="true">
            <path d="M4 22C9 10 21 4 38 7C27 9.5 18 15 11.5 23.5C9 26.5 5 25.5 4 22Z" fill="#D8533E" />
            <path d="M6 29.5C15 24 27 20.5 40 21.5C30 26.5 19.5 32.5 9.5 34.5C5.5 35.2 3.5 31.2 6 29.5Z" fill="#238B51" />
          </svg>
          <span className="text-xs font-medium text-surface-charcoal/70">{fallbackLabel}</span>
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
