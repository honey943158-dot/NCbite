import Icon from '../ui/Icon.jsx'
import SmartImage from '../ui/SmartImage.jsx'

export default function CafeCard({ cafe }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-800/60 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-2xl hover:shadow-brand-500/10">
      <div className="relative h-48 overflow-hidden">
        <SmartImage
          src={cafe.image}
          alt={cafe.name}
          fallback={cafe.emoji}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink-900/90 via-ink-900/10 to-transparent" />

        <span
          className={`absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-md ${
            cafe.isOpen ? 'bg-emerald-500/20 text-emerald-300' : 'bg-ink-950/70 text-slate-300'
          }`}
        >
          <span className={`size-1.5 rounded-full ${cafe.isOpen ? 'bg-emerald-400' : 'bg-slate-400'}`} />
          {cafe.isOpen ? 'Open now' : `Opens ${cafe.opensAt}`}
        </span>

        <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-ink-950/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
          <Icon name="star" filled className="size-3.5 text-amber-400" />
          {cafe.rating.toFixed(1)}
        </span>

        <span className="absolute bottom-4 left-4 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">
          {cafe.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold">{cafe.name}</h3>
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
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-400 transition-transform group-hover:translate-x-0.5"
            title="Full menus arrive in an upcoming update"
          >
            View menu
            <Icon name="arrowRight" className="size-4" />
          </span>
        </div>
      </div>
    </article>
  )
}
