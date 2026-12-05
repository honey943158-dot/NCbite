import { useEffect } from 'react'

let lockCount = 0

/** While `active`: lock page scroll and close on Escape. Supports stacked overlays. */
export default function useOverlay(active, onClose) {
  useEffect(() => {
    if (!active) return undefined
    lockCount += 1
    document.documentElement.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      lockCount -= 1
      if (lockCount === 0) document.documentElement.style.overflow = ''
    }
  }, [active, onClose])
}
