import { useMemo, useState } from 'react'
import SectionHeading from '../ui/SectionHeading.jsx'
import CategoryTabs from '../ui/CategoryTabs.jsx'
import Reveal from '../ui/Reveal.jsx'
import CafeCard from './CafeCard.jsx'
import { CATEGORIES, cafes } from '../../data/demoData.js'

export default function CafePreview() {
  const [active, setActive] = useState('All')

  const visible = useMemo(
    () => (active === 'All' ? cafes : cafes.filter((c) => c.category === active)),
    [active],
  )

  const counts = useMemo(() => {
    const c = { All: cafes.length }
    for (const cafe of cafes) c[cafe.category] = (c[cafe.category] ?? 0) + 1
    return c
  }, [])

  return (
    <section id="cafes" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Discover"
          title="Every campus cafe, one tap away"
          subtitle="From morning filter coffee to late-night pizza — pick a cafe and see what's cooking."
        />

        <Reveal className="mt-10">
          <CategoryTabs options={CATEGORIES} value={active} onChange={setActive} counts={counts} label="Filter cafes" />
        </Reveal>

        {/* re-keyed per filter so the staggered entrance replays */}
        <div key={active} className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((cafe, i) => (
            <Reveal key={cafe.id} delay={Math.min(i, 5) * 80} className="h-full">
              <CafeCard cafe={cafe} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
