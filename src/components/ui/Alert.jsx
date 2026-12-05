import Icon from './Icon.jsx'

const TONES = {
  error: 'border-red-500/30 bg-red-500/10 text-red-200',
  info: 'border-brand-500/30 bg-brand-500/10 text-orange-100',
}

export default function Alert({ tone = 'error', children }) {
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={`flex gap-3 rounded-xl border px-4 py-3 text-sm ${TONES[tone]}`}>
      <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
      <div>{children}</div>
    </div>
  )
}
