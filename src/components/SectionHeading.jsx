function SectionHeading({ badge, title, description, align = 'center', dark = false }) {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center';
  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      {badge && (
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider ${
            dark
              ? 'border-brand-green/40 bg-brand-green/15 text-[#6EE7A8]'
              : 'border-brand-green/25 bg-brand-green-light text-brand-green'
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-brand-coral' : 'bg-brand-green'}`} />
          {badge}
        </span>
      )}
      <h2
        className={`max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${
          dark ? 'text-white' : 'text-brand-coral'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl text-base leading-relaxed ${dark ? 'text-slate-300' : 'text-surface-charcoal/80'}`}>
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
