import { Link } from 'react-router-dom'
import Icon from '../ui/Icon.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import { CARD_INTERACTIVE, CARD_MEDIA } from '../ui/cardStyles.js'

export default function CafeCard({ cafe }) {
  return (
    <Link
      to={`/cafes/${cafe.id}`}
      aria-label={`View menu of ${cafe.name}`}
      className={`flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-800/70 ${CARD_INTERACTIVE}`}
    >
      <div className="relative h-48 overflow-hidden">
        <SmartImage
          src={cafe.image}
          srcSet={cafe.imageSrcSet}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          alt={cafe.name}
          fallback={cafe.emoji}
          className={`h-full w-full ${CARD_MEDIA}`}
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink-900/90 via-ink-900/10 to-transparent" />

        <span
          className={`absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
            cafe.isOpen ? 'bg-ink-950/80 text-emerald-300' : 'bg-ink-950/80 text-slate-300'
          }`}
        >
          <span className={`size-1.5 rounded-full ${cafe.isOpen ? 'bg-emerald-400' : 'bg-slate-400'}`} />
          {cafe.isOpen ? 'Open now' : `Opens ${cafe.opensAt}`}
        </span>

        <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-ink-950/80 px-2.5 py-1 text-xs font-semibold text-white">
          <Icon name="star" filled className="size-3.5 text-amber-400" />
          {cafe.rating.toFixed(1)}
        </span>

        <span className="absolute bottom-4 left-4 rounded-full bg-brand-400 px-3 py-1 text-xs font-semibold text-ink-950">
          {cafe.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold transition-colors duration-300 group-hover:text-brand-300">{cafe.name}</h3>
        <p className="mt-1 text-sm text-slate-400">{cafe.specialties}</p>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Icon name="mapPin" className="size-4 text-brand-400" />
            {cafe.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Icon name="clock" className="size-4 text-brand-400" />
            {cafe.prepTime}
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <p className="text-sm text-slate-400">
            <span className="font-semibold text-white">₹{cafe.priceForOne}</span> for one
          </p>
          <span
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-400 transition-transform duration-300 ease-smooth motion-safe:group-hover:translate-x-1"
          >
            View menu
            <Icon name="arrowRight" className="size-4" />
          </span>
        </div>
      </div>
    </Link>
  )
}
