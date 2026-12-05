import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const positions = new Map() // location.key → scrollY

/**
 * SPA scroll handling:
 * - links with a hash (/#cafes) scroll to that section, even from another page
 * - browser Back/Forward restores the previous scroll position
 * - any other navigation starts at the top
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const navType = useNavigationType()
  const prev = useRef({ key, pathname })

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
  }, [])

  // remember where we were on the page we're leaving
  useEffect(() => {
    const onScroll = () => positions.set(prev.current.key, window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useLayoutEffect(() => {
    const samePage = prev.current.pathname === pathname
    prev.current = { key, pathname }

    if (navType === 'POP' && positions.has(key)) {
      window.scrollTo({ top: positions.get(key), behavior: 'instant' })
      return undefined
    }

    if (hash) {
      let tries = 0
      let raf
      const go = () => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (el) el.scrollIntoView({ behavior: samePage ? 'smooth' : 'instant', block: 'start' })
        else if (tries++ < 20) raf = requestAnimationFrame(go)
      }
      go()
      return () => cancelAnimationFrame(raf)
    }

    if (!samePage) window.scrollTo({ top: 0, behavior: 'instant' })
    return undefined
  }, [pathname, hash, key, navType])

  return null
}
