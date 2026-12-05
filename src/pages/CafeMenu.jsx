import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import SmartImage from '../components/ui/SmartImage.jsx'
import Icon from '../components/ui/Icon.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import CategoryTabs from '../components/ui/CategoryTabs.jsx'
import FoodCard from '../components/home/FoodCard.jsx'
import DishModal from '../components/menu/DishModal.jsx'
import { useCart } from '../context/CartContext.jsx'
import { getCafe, getMenu, getMenuCategories } from '../data/demoData.js'

const ALL = 'All'

export default function CafeMenu() {
  const { cafeId } = useParams()
  const cafe = getCafe(cafeId)
  const navigate = useNavigate()
  const location = useLocation()
  const { count, total, cafeId: cartCafe, openCart } = useCart()
  const [active, setActive] = useState(ALL)
  const [dish, setDish] = useState(null)

  const menu = useMemo(() => getMenu(cafeId), [cafeId])
  const categories = useMemo(() => [ALL, ...getMenuCategories(cafeId)], [cafeId])
  const counts = useMemo(() => {
    const c = { [ALL]: menu.length }
    for (const d of menu) c[d.category] = (c[d.category] ?? 0) + 1
    return c
  }, [menu])

  // "All" shows dishes grouped by category; a category shows just that group
  const groups = useMemo(() => {
    const cats = active === ALL ? categories.slice(1) : [active]
    return cats.map((cat) => ({ cat, dishes: menu.filter((d) => d.category === cat) }))
  }, [active, categories, menu])

  const goBack = () => {
    // go back in history when we came from inside the app, otherwise to the cafe list
    if (location.key && location.key !== 'default') navigate(-1)
    else navigate('/#cafes')
  }

  if (!cafe) {
    return (
      <section className="mx-auto flex max-w-xl flex-col items-center px-4 pt-40 pb-24 text-center animate-fade-up">
        <p className="text-6xl">🍽️</p>
        <h1 className="mt-4 text-2xl font-bold">Cafe not found</h1>
        <p className="mt-2 text-slate-400">This cafe doesn't exist or isn't on NCBite yet.</p>
        <Link
          to="/#cafes"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-400 px-5 py-2.5 font-semibold text-ink-950 transition-colors hover:bg-brand-300"
        >
          <Icon name="arrowLeft" className="size-4" />
          All cafes
        </Link>
      </section>
    )
  }

  const showCartBar = count > 0 && cartCafe === cafe.id

  return (
    <div className={showCartBar ? 'pb-28' : 'pb-16'}>
      {/* Banner */}
      <section className="relative overflow-hidden">
        <SmartImage
          src={cafe.banner}
          srcSet={cafe.bannerSrcSet}
          sizes="100vw"
          alt={cafe.name}
          fallback={cafe.emoji}
          priority
          className="absolute inset-0 h-full w-full"
          imgClassName="motion-safe:animate-banner"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink-950 via-ink-950/70 to-ink-950/30" />

        <div className="relative mx-auto flex min-h-[360px] max-w-7xl flex-col px-4 pt-20 pb-8 sm:min-h-[420px] sm:px-6 lg:px-8 lg:pt-24">
          <button
            type="button"
            onClick={goBack}
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-ink-950/60 px-4 py-2 text-sm font-medium text-white transition-[background-color,border-color,translate] duration-300 ease-smooth hover:border-brand-400/50 hover:bg-ink-950/90 motion-safe:hover:-translate-x-0.5 active:scale-[0.97]"
          >
            <Icon name="arrowLeft" className="size-4" />
            Back
          </button>

          <div className="mt-auto pt-10 animate-rise">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-full bg-brand-400 px-3 py-1 text-ink-950">{cafe.category}</span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full bg-ink-950/80 px-3 py-1 ${
                  cafe.isOpen ? 'text-emerald-300' : 'text-slate-300'
                }`}
              >
                <span className={`size-1.5 rounded-full ${cafe.isOpen ? 'bg-emerald-400' : 'bg-slate-400'}`} />
                {cafe.isOpen ? 'Open now' : `Opens ${cafe.opensAt}`}
              </span>
            </div>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{cafe.name}</h1>
            <p className="mt-3 max-w-2xl text-slate-300">{cafe.description}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Icon name="star" filled className="size-4 text-amber-400" />
                {cafe.rating.toFixed(1)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="mapPin" className="size-4 text-brand-400" />
                {cafe.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="clock" className="size-4 text-brand-400" />
                {cafe.prepTime}
              </span>
              <span>₹{cafe.priceForOne} for one</span>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky category bar */}
      <div className="sticky top-16 z-30 border-b border-white/10 bg-ink-950/95 lg:top-20">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <CategoryTabs options={categories} value={active} onChange={setActive} counts={counts} label="Menu categories" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!cafe.isOpen && (
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100 animate-fade-in">
            <Icon name="clock" className="size-4 shrink-0" />
            {cafe.name} is closed right now. You can browse the menu — ordering opens at {cafe.opensAt}.
          </div>
        )}

        {/* key on `active` replays the staggered entrance whenever the category changes */}
        <div key={active}>
          {groups.map(({ cat, dishes }) => (
            <section key={cat} className="mt-10" aria-labelledby={`cat-${cat}`}>
              <h2 id={`cat-${cat}`} className="flex items-baseline gap-2 text-xl font-bold animate-fade-in">
                {cat}
                <span className="text-sm font-medium text-slate-500">{dishes.length}</span>
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {dishes.map((d, i) => (
                  <Reveal key={d.key} delay={Math.min(i, 7) * 60} className="h-full">
                    <FoodCard food={d} onOpen={setDish} />
                  </Reveal>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Floating cart bar for this cafe */}
      <div
        className={`fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 transition-[translate,opacity] duration-300 ease-smooth motion-reduce:transition-opacity ${
          showCartBar ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-8 opacity-0'
        }`}
        aria-hidden={!showCartBar}
      >
        <button
          type="button"
          onClick={openCart}
          tabIndex={showCartBar ? 0 : -1}
          className="flex w-full max-w-md items-center justify-between gap-3 rounded-2xl bg-brand-400 px-5 py-3.5 font-semibold text-ink-950 shadow-[0_18px_40px_-12px_rgba(56,189,248,0.55)] transition-[background-color,translate,scale] duration-300 ease-smooth hover:bg-brand-300 motion-safe:hover:-translate-y-0.5 active:scale-[0.98]"
        >
          <span className="inline-flex items-center gap-2">
            <Icon name="bag" className="size-5" />
            <span key={count} className="animate-pop inline-block">
              {count} {count === 1 ? 'item' : 'items'}
            </span>
          </span>
          <span className="inline-flex items-center gap-1">
            View cart · ₹{total}
            <Icon name="arrowRight" className="size-4" />
          </span>
        </button>
      </div>

      <DishModal dish={dish} onClose={() => setDish(null)} />
    </div>
  )
}
