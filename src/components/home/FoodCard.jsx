import SmartImage from '../ui/SmartImage.jsx'
import DietMark from '../ui/DietMark.jsx'
import Icon from '../ui/Icon.jsx'
import QuantityStepper from '../ui/QuantityStepper.jsx'
import { CARD_INTERACTIVE, CARD_MEDIA } from '../ui/cardStyles.js'
import { useCart } from '../../context/CartContext.jsx'
import { getCafe } from '../../data/demoData.js'

/**
 * Dish card. The whole card opens the detail modal (via a stretched button);
 * the Add / quantity control sits above it so both stay independently clickable.
 */
export default function FoodCard({ food, onOpen, showCafe = false }) {
  const { qtyOf, addItem, setQty, maxQty } = useCart()
  const qty = qtyOf(food.key)
  const cafeOpen = getCafe(food.cafeId)?.isOpen ?? true

  return (
    <article
      className={`relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-800/70 ${CARD_INTERACTIVE}`}
      data-dish={food.key}
    >
      <button
        type="button"
        onClick={() => onOpen?.(food)}
        className="absolute inset-0 z-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
        aria-label={`View details for ${food.name}`}
      />

      <div className="pointer-events-none relative h-44 overflow-hidden">
        <SmartImage
          src={food.image}
          srcSet={food.imageSrcSet}
          sizes="(min-width: 1024px) 300px, (min-width: 480px) 50vw, 100vw"
          alt={food.name}
          fallback={food.emoji}
          className={`h-full w-full ${CARD_MEDIA}`}
        />
        {food.bestseller && (
          <span className="absolute top-3 left-3 rounded-full border border-brand-400/30 bg-ink-950/85 px-2.5 py-1 text-[11px] font-bold tracking-wide text-brand-300 uppercase">
            Bestseller
          </span>
        )}
      </div>

      <div className="pointer-events-none flex flex-1 flex-col p-4">
        <div className="flex items-start gap-2">
          <DietMark isVeg={food.isVeg} className="mt-0.5" />
          <h3 className="text-base leading-snug font-semibold">{food.name}</h3>
        </div>
        {showCafe ? (
          <p className="mt-1 truncate text-sm text-slate-400">{food.cafeName}</p>
        ) : (
          food.description && <p className="mt-1.5 line-clamp-2 text-sm text-slate-400">{food.description}</p>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <p className="font-display text-lg font-bold text-brand-400">₹{food.price}</p>
          <div className="pointer-events-auto relative z-10">
            {!cafeOpen ? (
              <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-400">
                Cafe closed
              </span>
            ) : qty > 0 ? (
              <QuantityStepper
                size="sm"
                value={qty}
                max={maxQty}
                label={food.name}
                onChange={(n) => setQty(food.key, n)}
              />
            ) : (
              <button
                type="button"
                onClick={() => addItem(food)}
                className="inline-flex items-center gap-1 rounded-full bg-brand-400 px-3.5 py-1.5 text-sm font-semibold text-ink-950 transition-[background-color,translate,scale] duration-200 ease-smooth hover:bg-brand-300 motion-safe:hover:-translate-y-0.5 active:scale-95"
                aria-label={`Add ${food.name} to cart`}
              >
                <Icon name="plus" className="size-4" />
                Add
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
