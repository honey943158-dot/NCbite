import Overlay from '../ui/Overlay.jsx'
import Icon from '../ui/Icon.jsx'
import { useCart } from '../../context/CartContext.jsx'

/** Shown when adding a dish from a different cafe than the one already in the cart. */
export default function CartConflictDialog() {
  const { conflict, cafeName, resolveConflict } = useCart()

  return (
    <Overlay open={Boolean(conflict)} onClose={() => resolveConflict(false)} variant="dialog" labelledBy="conflict-title">
      <div className="p-6">
        <span className="grid size-12 place-items-center rounded-2xl bg-amber-500/10 text-amber-400">
          <Icon name="alert" className="size-6" />
        </span>
        <h2 id="conflict-title" className="mt-4 text-lg font-bold">
          Start a new cart?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          Your cart has dishes from <span className="font-semibold text-white">{cafeName}</span>. Each order comes
          from one cafe — clear it to add{' '}
          <span className="font-semibold text-white">{conflict?.dish.name}</span> from{' '}
          <span className="font-semibold text-white">{conflict?.dish.cafeName}</span>?
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => resolveConflict(false)}
            className="rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition-[background-color,scale] duration-200 hover:bg-white/5 active:scale-[0.97]"
          >
            Keep cart
          </button>
          <button
            type="button"
            onClick={() => resolveConflict(true)}
            className="rounded-full bg-brand-400 px-4 py-2.5 text-sm font-semibold text-ink-950 transition-[background-color,scale] duration-200 hover:bg-brand-300 active:scale-[0.97]"
          >
            Clear &amp; add
          </button>
        </div>
      </div>
    </Overlay>
  )
}
