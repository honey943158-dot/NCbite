import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import { cafes, heroImages } from '../../data/demoData.js'

// staggered entrance (ms)
const rise = (delay) => ({ className: 'motion-safe:animate-rise', style: { animationDelay: `${delay}ms` } })

const HERO_IMG = 'motion-safe:group-hover:scale-[1.04]'

const STATS = [
  { value: `${cafes.length}`, label: 'Campus cafes' },
  { value: '120+', label: 'Dishes' },
  { value: '~10 min', label: 'Avg. pickup' },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-40 lg:pb-28">
      {/* Background glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Soft glows as gradients (no blur filter = cheap to paint) */}
        <div className="absolute inset-0 bg-[radial-gradient(640px_circle_at_88%_0%,rgba(14,165,233,0.16),transparent_65%),radial-gradient(520px_circle_at_0%_100%,rgba(3,105,161,0.14),transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <span
            style={rise(0).style}
            className="inline-flex items-center gap-2 rounded-full border motion-safe:animate-rise border-brand-400/25 bg-brand-400/10 px-4 py-1.5 text-xs font-semibold text-brand-300 sm:text-sm"
          >
            <span className="size-2 animate-pulse rounded-full bg-brand-400" />
            Now serving {cafes.length} cafes across campus
          </span>

          <h1 style={rise(90).style} className="mt-6 text-4xl motion-safe:animate-rise leading-[1.05] font-extrabold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            Your Campus.
            <br />
            Your Cafes.
            <br />
            <span className="bg-linear-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
              One Bite.
            </span>
          </h1>

          <p style={rise(180).style} className="mx-auto mt-6 max-w-lg motion-safe:animate-rise text-base leading-relaxed text-slate-400 sm:text-lg lg:mx-0">
            Order from every university cafe in one place. Browse menus, pay online in seconds and
            pick up your food with a token — no queues, no waiting around.
          </p>

          <div style={rise(270).style} className="mt-8 flex flex-col justify-center gap-3 motion-safe:animate-rise sm:flex-row lg:justify-start">
            <Button to="/#cafes" size="lg">
              Explore cafes
              <Icon name="arrowRight" className="size-5" />
            </Button>
            <Button to="/#how-it-works" size="lg" variant="outline">
              How it works
            </Button>
          </div>

          <dl style={rise(360).style} className="mx-auto mt-12 grid motion-safe:animate-rise max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-8 lg:mx-0">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs text-slate-500 sm:text-sm">{stat.label}</dt>
                <dd className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual */}
        <div
          style={rise(200).style}
          className="relative mx-auto w-full max-w-md motion-safe:animate-rise sm:max-w-lg lg:max-w-none"
        >
          <div className="grid grid-cols-5 grid-rows-2 gap-3 sm:gap-4">
            <SmartImage
              src={heroImages.main}
              priority
              alt="A table full of freshly prepared food"
              fallback="🍱"
              className="group col-span-3 row-span-2 h-80 w-full rounded-3xl ring-1 ring-white/10 sm:h-[440px]"
              imgClassName={HERO_IMG}
            />
            <SmartImage
              src={heroImages.side}
              eager
              alt="Freshly baked pizza"
              fallback="🍕"
              className="group col-span-2 h-full w-full rounded-3xl ring-1 ring-white/10"
              imgClassName={HERO_IMG}
            />
            <SmartImage
              src={heroImages.small}
              eager
              alt="Cup of hot coffee"
              fallback="☕"
              className="group col-span-2 h-full w-full rounded-3xl ring-1 ring-white/10"
              imgClassName={HERO_IMG}
            />
          </div>

          {/* Floating order-token card */}
          <div
            style={rise(650).style}
            className="absolute -bottom-6 left-1/2 w-64 motion-safe:animate-rise -translate-x-1/2 rounded-2xl border border-white/10 bg-ink-800/95 p-4 shadow-2xl shadow-black/40 sm:left-[-1.5rem] sm:translate-x-0"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <Icon name="check" className="size-5" />
              </span>
              <div>
                <p className="text-xs text-slate-400">Order token</p>
                <p className="font-display text-lg font-bold tracking-wider text-white">NC-042</p>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Ready for pickup at <span className="font-medium text-brand-300">Dosa Junction</span>
            </p>
          </div>

          {/* Floating rating chip */}
          <div
            style={rise(750).style}
            className="absolute -top-4 right-2 hidden items-center motion-safe:animate-rise gap-2 rounded-full border border-white/10 bg-ink-800/95 px-4 py-2 shadow-xl sm:flex"
          >
            <Icon name="star" filled className="size-4 text-amber-400" />
            <span className="text-sm font-semibold text-white">4.6</span>
            <span className="text-xs text-slate-400">avg. cafe rating</span>
          </div>
        </div>
      </div>
    </section>
  )
}
