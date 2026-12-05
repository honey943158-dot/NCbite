import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Icon from '../ui/Icon.jsx'
import useMountTransition from '../../hooks/useMountTransition.js'
import { useCart } from '../../context/CartContext.jsx'

/** "Added to cart" confirmation that slides in below the navbar. */
export default function CartToast() {
  const { toast, openCart, dismissToast, isOpen } = useCart()
  const showing = Boolean(toast) && !isOpen
  const { mounted, visible } = useMountTransition(showing, 300)
  const [last, setLast] = useState(toast)

  useEffect(() => {
    if (toast) setLast(toast)
  }, [toast])

  if (!mounted || !last) return null

  return createPortal(
    <div className="pointer-events-none fixed inset-x-0 top-20 z-[55] flex justify-center px-4 sm:justify-end sm:px-6 lg:top-24 lg:px-8" role="status">
      <div
        className={`pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl border border-brand-400/30 bg-ink-800 p-3 pl-4 shadow-2xl shadow-black/60 transition-[translate,opacity] duration-300 ease-smooth motion-reduce:transition-opacity ${
          visible ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
        }`}
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
          <Icon name="check" className="size-4" />
        </span>
        <p key={last.id} className="min-w-0 flex-1 truncate text-sm animate-fade-in">
          <span className="font-semibold text-white">{last.qty > 1 ? `${last.qty} × ` : ''}{last.name}</span>
          <span className="text-slate-400"> added</span>
        </p>
        <button
          type="button"
          onClick={() => {
            dismissToast()
            openCart()
          }}
          className="shrink-0 rounded-full bg-brand-400 px-3.5 py-1.5 text-sm font-semibold text-ink-950 transition-[background-color,scale] duration-200 hover:bg-brand-300 active:scale-95"
        >
          View cart
        </button>
      </div>
    </div>,
    document.body,
  )
}
