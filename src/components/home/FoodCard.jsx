import SmartImage from '../ui/SmartImage.jsx'

/** Indian-style veg / non-veg marker */
function DietMark({ isVeg }) {
  const color = isVeg ? 'border-emerald-500' : 'border-red-500'
  const dot = isVeg ? 'bg-emerald-500' : 'bg-red-500'
  return (
    <span
      className={`grid size-4 shrink-0 place-items-center rounded-[3px] border-2 ${color}`}
      title={isVeg ? 'Vegetarian' : 'Non-vegetarian'}
    >
      <span className={`size-1.5 rounded-full ${dot}`} />
      <span className="sr-only">{isVeg ? 'Vegetarian' : 'Non-vegetarian'}</span>
    </span>
  )
}

export default function FoodCard({ food }) {
  return (
    <article className="card-lift group overflow-hidden rounded-2xl border border-white/10 bg-ink-800/70">
      <div className="relative h-44 overflow-hidden">
        <SmartImage
          src={food.image}
          alt={food.name}
          fallback={food.emoji}
          className="card-media h-full w-full"
        />
        {food.bestseller && (
          <span className="absolute top-3 left-3 rounded-full border border-brand-400/30 bg-ink-950/75 px-2.5 py-1 text-[11px] font-bold tracking-wide text-brand-300 uppercase backdrop-blur-md">
            Bestseller
          </span>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start gap-2">
          <DietMark isVeg={food.isVeg} />
          <h3 className="-mt-0.5 text-base leading-snug font-semibold">{food.name}</h3>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <p className="truncate text-sm text-slate-400">{food.cafe}</p>
          <p className="font-display text-lg font-bold text-brand-400">₹{food.price}</p>
        </div>
      </div>
    </article>
  )
}
