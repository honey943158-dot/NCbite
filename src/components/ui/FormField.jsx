export default function FormField({ label, id, error, hint, ...inputProps }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-200">
        {label}
      </label>
      <input
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-xl border bg-ink-900 px-4 py-3 text-white placeholder:text-slate-500 transition duration-300 ease-smooth outline-none focus:ring-2 disabled:opacity-60 ${
          error
            ? 'border-red-500/60 focus:border-red-500 focus:ring-red-500/20'
            : 'border-white/10 focus:border-brand-400 focus:ring-brand-400/25'
        }`}
        {...inputProps}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-300">
          {error}
        </p>
      ) : (
        hint && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>
      )}
    </div>
  )
}
