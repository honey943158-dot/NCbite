import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import useMountTransition from '../../hooks/useMountTransition.js'
import useOverlay from '../../hooks/useOverlay.js'

// Enter/exit states per variant — transform + opacity only.
const VARIANTS = {
  // bottom sheet on phones, centred card from sm+
  modal: {
    wrap: 'items-end justify-center sm:items-center sm:p-6',
    panel: 'w-full max-h-[92vh] rounded-t-3xl sm:max-w-lg sm:rounded-3xl',
    in: 'translate-y-0 scale-100 opacity-100',
    out: 'translate-y-full opacity-0 sm:translate-y-6 sm:scale-95',
  },
  dialog: {
    wrap: 'items-center justify-center p-4',
    panel: 'w-full max-w-sm rounded-3xl',
    in: 'scale-100 opacity-100',
    out: 'scale-95 opacity-0',
  },
  drawer: {
    wrap: 'justify-end',
    panel: 'h-full w-full max-w-md sm:rounded-l-3xl',
    in: 'translate-x-0 opacity-100',
    out: 'translate-x-full opacity-60',
  },
}

/** Accessible animated overlay (modal / dialog / drawer) rendered in a portal. */
export default function Overlay({ open, onClose, variant = 'modal', labelledBy, className = '', children }) {
  const { mounted, visible } = useMountTransition(open, 320)
  const panelRef = useRef(null)
  const lastFocus = useRef(null)
  useOverlay(mounted, onClose)

  // move focus into the panel on open, restore it on close
  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement
    } else if (lastFocus.current?.focus) {
      lastFocus.current.focus({ preventScroll: true })
    }
  }, [open])

  useEffect(() => {
    if (visible) panelRef.current?.focus({ preventScroll: true })
  }, [visible])

  if (!mounted) return null
  const v = VARIANTS[variant]

  return createPortal(
    <div className={`fixed inset-0 z-[60] flex ${v.wrap}`}>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`absolute inset-0 bg-black/70 transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={`relative flex flex-col overflow-hidden border border-white/10 bg-ink-900 shadow-2xl shadow-black/60 outline-none transition-[translate,scale,opacity] duration-300 ease-smooth motion-reduce:transition-opacity ${v.panel} ${
          visible ? v.in : v.out
        } ${className}`}
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}
