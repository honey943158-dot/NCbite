import { useMemo, useState } from 'react'
import SectionHeading from '../ui/SectionHeading.jsx'
import CafeCard from './CafeCard.jsx'
import { CATEGORIES, cafes } from '../../data/demoData.js'

export default function CafePreview() {
  const [active, setActive] = useState('All')

  const visible = useMemo(
    () => (active === 'All' ? cafes : cafes.filter((c) => c.category === active)),
    [active],
  )

  return (
    <section id="cafes" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Discover"
          title="Every campus cafe, one tap away"
          subtitle="From morning filter coffee to late-night pizza — pick a cafe and see what's cooking."
        />

        <div className="-mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              aria-pressed={active === cat}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 ease-smooth ${
                active === cat
                  ? 'border-brand-400 bg-brand-400 text-ink-950'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-brand-400/40 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((cafe) => (
            <CafeCard key={cafe.id} cafe={cafe} />
          ))}
        </div>
      </div>
    </section>
  )
}
