import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Overlay from '../ui/Overlay.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import DietMark from '../ui/DietMark.jsx'
import Icon from '../ui/Icon.jsx'
import QuantityStepper from '../ui/QuantityStepper.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { getCafe } from '../../data/demoData.js'

/** Dish detail sheet. Keeps showing the last dish while the close animation runs. */
export default function DishModal({ dish, onClose, linkToCafe = false }) {
  const { addItem, qtyOf, maxQty } = useCart()
  const [shown, setShown] = useState(dish)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    if (dish) {
      setShown(dish)
      setQty(1)
    }
  }, [dish])

  const open = Boolean(dish)
  const d = shown
  const cafe = d ? getCafe(d.cafeId) : null
  const inCart = d ? qtyOf(d.key) : 0
  const room = maxQty - inCart

  const handleAdd = () => {
    const result = addItem(d, Math.min(qty, room))
    if (result === 'added' || result === 'conflict') onClose()
  }

  return (
    <Overlay open={open} onClose={onClose} variant="modal" labelledBy="dish-title">
      {d && (
        <>
          <div className="relative h-56 shrink-0 sm:h-64">
            <SmartImage
              src={d.image}
              srcSet={d.imageSrcSet}
              sizes="(min-width: 640px) 512px, 100vw"
              alt={d.name}
              fallback={d.emoji}
              eager
              className="h-full w-full"
            />
            <div className="absolute inset-0 bg-linear-to-t from-ink-900 via-transparent to-transparent" />
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-ink-950/80 text-white transition-[background-color,scale] duration-200 hover:bg-ink-950 active:scale-90"
              aria-label="Close dish details"
            >
              <Icon name="close" className="size-5" />
            </button>
            {d.bestseller && (
              <span className="absolute top-4 left-4 rounded-full border border-brand-400/30 bg-ink-950/85 px-2.5 py-1 text-[11px] font-bold tracking-wide text-brand-300 uppercase">
                Bestseller
              </span>
            )}
          </div>

          <div className="overflow-y-auto px-6 pt-2 pb-6">
            <div className="flex items-center gap-2 text-sm">
              <DietMark isVeg={d.isVeg} />
              <span className={d.isVeg ? 'text-emerald-400' : 'text-red-400'}>
                {d.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
              </span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-400">{d.category}</span>
            </div>

            <h2 id="dish-title" className="mt-3 text-2xl font-bold tracking-tight">
              {d.name}
            </h2>
            {linkToCafe && cafe ? (
              <Link
                to={`/cafes/${cafe.id}`}
                onClick={onClose}
                className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-brand-300 transition-colors hover:text-brand-200"
              >
                {cafe.name}
                <Icon name="arrowRight" className="size-4" />
              </Link>
            ) : (
              <p className="mt-1 text-sm text-slate-400">{d.cafeName}</p>
            )}

            <p className="mt-4 leading-relaxed text-slate-300">{d.description}</p>
            <p className="mt-5 font-display text-3xl font-bold text-brand-400">₹{d.price}</p>

            {inCart > 0 && (
              <p className="mt-2 text-sm text-slate-400">
                <span className="font-semibold text-white">{inCart}</span> already in your cart
              </p>
            )}

            {cafe && !cafe.isOpen ? (
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
                {cafe.name} is closed right now — opens at {cafe.opensAt}.
              </div>
            ) : room <= 0 ? (
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
                You've reached the maximum of {maxQty} for this dish.
              </div>
            ) : (
              <div className="mt-6 flex items-center gap-3">
                <QuantityStepper value={qty} onChange={setQty} min={1} max={room} label={d.name} />
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-400 px-5 py-3 font-semibold text-ink-950 transition-[background-color,translate,scale] duration-300 ease-smooth hover:bg-brand-300 motion-safe:hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <Icon name="bag" className="size-5" />
                  Add to cart · ₹{d.price * qty}
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </Overlay>
  )
}
