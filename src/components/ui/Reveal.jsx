import { useEffect, useRef, useState } from 'react'

// One shared IntersectionObserver for every <Reveal> (cheaper than one per element).
const callbacks = new WeakMap()
let observer = null

function getObserver() {
  if (observer || typeof IntersectionObserver === 'undefined') return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          callbacks.get(entry.target)?.()
          observer.unobserve(entry.target)
          callbacks.delete(entry.target)
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  )
  return observer
}

/**
 * Fades + slides children in the first time they scroll into view.
 * `delay` (ms) staggers items in a grid. Uses opacity/transform only.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...props }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    const io = getObserver()
    if (!el || !io) {
      setShown(true) // no IntersectionObserver → just show
      return undefined
    }
    callbacks.set(el, () => setShown(true))
    io.observe(el)
    return () => {
      io.unobserve(el)
      callbacks.delete(el)
    }
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-visible' : ''} ${className}`}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
      {...props}
    >
      {children}
    </Tag>
  )
}
