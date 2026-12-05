import Icon from './Icon.jsx'

/** − qty + control. The number animates on every change. With min=0 the minus at 1 becomes "remove". */
export default function QuantityStepper({ value, onChange, min = 0, max = 20, size = 'md', label = 'item' }) {
  const btn = `grid place-items-center rounded-full bg-brand-400 text-ink-950 transition-[background-color,scale] duration-200 ease-smooth hover:bg-brand-300 active:scale-90 disabled:pointer-events-none disabled:opacity-40 ${
    size === 'sm' ? 'size-7' : 'size-9'
  }`
  const icon = size === 'sm' ? 'size-3.5' : 'size-4'
  const removes = min === 0 && value === 1

  return (
    <div
      className="inline-flex items-center gap-1.5 rounded-full border border-brand-400/30 bg-ink-950/70 p-1"
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        className={btn}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={removes ? `Remove ${label}` : `Decrease ${label}`}
      >
        <Icon name={removes ? 'trash' : 'minus'} className={icon} />
      </button>
      <span
        className={`overflow-hidden text-center font-semibold text-white tabular-nums ${size === 'sm' ? 'w-5 text-sm' : 'w-7'}`}
        aria-live="polite"
      >
        <span key={value} className="inline-block animate-fade-in">
          {value}
        </span>
      </span>
      <button
        type="button"
        className={btn}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={`Increase ${label}`}
      >
        <Icon name="plus" className={icon} />
      </button>
    </div>
  )
}
