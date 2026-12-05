import Icon from './Icon.jsx'

const TONES = {
  error: { box: 'border-red-500/30 bg-red-500/10 text-red-100', icon: 'alert' },
  info: { box: 'border-brand-400/30 bg-brand-400/10 text-brand-100', icon: 'alert' },
  success: { box: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-100', icon: 'check' },
}

/** Message box that fades in smoothly. Optional `code` shows the raw error code. */
export default function Alert({ tone = 'error', code, children }) {
  const { box, icon } = TONES[tone] ?? TONES.error
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex animate-fade-in gap-3 rounded-xl border px-4 py-3 text-sm ${box}`}
    >
      <Icon name={icon} className="mt-0.5 size-4 shrink-0" />
      <div className="min-w-0">
        {children}
        {code && <p className="mt-1 font-mono text-[11px] break-all opacity-60">Error code: {code}</p>}
      </div>
    </div>
  )
}
