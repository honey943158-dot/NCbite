import { useEffect, useState } from 'react'

/**
 * Keeps an element mounted while it animates out.
 * `visible` flips one frame after mount so CSS transitions run on enter,
 * and the element unmounts `duration` ms after closing.
 */
export default function useMountTransition(isOpen, duration = 300) {
  const [mounted, setMounted] = useState(isOpen)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setMounted(true)
      let raf2
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setVisible(true))
      })
      return () => {
        cancelAnimationFrame(raf1)
        cancelAnimationFrame(raf2)
      }
    }
    setVisible(false)
    const t = setTimeout(() => setMounted(false), duration)
    return () => clearTimeout(t)
  }, [isOpen, duration])

  return { mounted, visible }
}
