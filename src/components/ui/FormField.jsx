export default function FormField({ label, id, error, hint, ...inputProps }) {
  return (
    <div className="group">
      <label
        htmlFor={id}
        className={`mb-1.5 block text-sm font-medium transition-colors duration-200 ${
          error ? 'text-red-200' : 'text-slate-200 group-focus-within:text-brand-300'
        }`}
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-xl border bg-ink-950/60 px-4 py-3 text-white outline-none placeholder:text-slate-500 transition-[border-color,box-shadow,background-color] duration-200 ease-smooth focus:bg-ink-950 focus:ring-4 disabled:opacity-60 ${
          error
            ? 'border-red-500/60 focus:border-red-400 focus:ring-red-500/15'
            : 'border-white/10 hover:border-white/20 focus:border-brand-400 focus:ring-brand-400/15'
        }`}
        {...inputProps}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 animate-fade-in text-xs text-red-300">
          {error}
        </p>
      ) : (
        hint && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>
      )}
    </div>
  )
}
