import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

/**
 * Category filter chips with a sky-blue pill that slides to the selected chip.
 * options: string[]; counts: optional { [option]: number }
 */
export default function CategoryTabs({ options, value, onChange, counts, wrap = false, label = 'Filter' }) {
  const listRef = useRef(null)
  const [pill, setPill] = useState(null)
  const firstRun = useRef(true)

  const measure = useCallback(() => {
    const list = listRef.current
    const btn = list?.querySelector(`[data-value="${CSS.escape(value)}"]`)
    if (btn) setPill({ x: btn.offsetLeft, y: btn.offsetTop, w: btn.offsetWidth, h: btn.offsetHeight })
  }, [value])

  useLayoutEffect(() => {
    measure()
    // keep the selected chip visible in a horizontally scrolling row (no vertical page jump)
    const list = listRef.current
    const btn = list?.querySelector(`[data-value="${CSS.escape(value)}"]`)
    if (!firstRun.current && list && btn && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: btn.offsetLeft - 16, behavior: 'smooth' })
    }
    firstRun.current = false
  }, [measure, value, options])

  // re-measure when fonts load / viewport changes
  useEffect(() => {
    if (typeof ResizeObserver === 'undefined' || !listRef.current) return undefined
    const ro = new ResizeObserver(measure)
    ro.observe(listRef.current)
    return () => ro.disconnect()
  }, [measure])

  return (
    <div
      ref={listRef}
      role="group"
      aria-label={label}
      className={`relative -mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:px-0 ${
        wrap ? 'sm:flex-wrap' : ''
      }`}
    >
      {pill && (
        <span
          aria-hidden="true"
          className="absolute top-0 left-0 rounded-full bg-brand-400 shadow-md shadow-brand-500/25 transition-[translate,width,height] duration-[350ms] ease-smooth motion-reduce:transition-none"
          style={{ width: pill.w, height: pill.h, translate: `${pill.x}px ${pill.y}px` }}
        />
      )}
      {options.map((opt) => {
        const active = opt === value
        return (
          <button
            key={opt}
            type="button"
            data-value={opt}
            onClick={() => onChange(opt)}
            aria-pressed={active}
            className={`relative z-10 shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-[color,border-color,background-color,scale] duration-300 ease-smooth active:scale-95 ${
              active
                ? 'border-transparent text-ink-950'
                : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-brand-400/40 hover:text-white'
            }`}
          >
            {opt}
            {counts?.[opt] != null && (
              <span className={`ml-1.5 text-xs ${active ? 'text-ink-950/70' : 'text-slate-500'}`}>{counts[opt]}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
