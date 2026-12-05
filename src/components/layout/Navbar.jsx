import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Logo from '../ui/Logo.jsx'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { dashboardPath } from '../../utils/roles.js'

export const NAV_LINKS = [
  { label: 'Cafes', href: '/#cafes' },
  { label: 'Popular', href: '/#popular' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'For cafes', href: '/#partner' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { user, profile, role, loading, logout } = useAuth()
  const { count, openCart } = useCart()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on navigation
  useEffect(() => setOpen(false), [location.pathname])

  const closeMenu = () => setOpen(false)
  const isLoggedIn = Boolean(user && profile)
  const initial = (profile?.name ?? user?.email ?? '?').charAt(0).toUpperCase()

  const handleLogout = async () => {
    closeMenu()
    await logout()
    navigate('/', { replace: true })
  }

  const authActions = (mobile) => {
    if (loading) return null
    if (isLoggedIn) {
      return (
        <>
          <Button to={dashboardPath(role)} size={mobile ? 'md' : 'sm'} variant={mobile ? 'outline' : 'ghost'}>
            <span className="grid size-6 place-items-center rounded-full bg-brand-400 text-xs font-bold text-ink-950">
              {initial}
            </span>
            Dashboard
          </Button>
          <Button onClick={handleLogout} size={mobile ? 'md' : 'sm'} variant="outline">
            <Icon name="logOut" className="size-4" />
            Log out
          </Button>
        </>
      )
    }
    return (
      <>
        <Button to="/login" size={mobile ? 'md' : 'sm'} variant={mobile ? 'outline' : 'ghost'}>
          Log in
        </Button>
        <Button to="/signup" size={mobile ? 'md' : 'sm'}>
          Sign up
        </Button>
      </>
    )
  }

  const cartButton = (
    <button
      type="button"
      onClick={() => {
        closeMenu()
        openCart()
      }}
      className="relative grid size-10 place-items-center rounded-full text-white transition-[background-color,scale] duration-300 ease-smooth hover:bg-white/10 active:scale-90"
      aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}
      data-cart-button
    >
      <Icon name="bag" className="size-5" />
      {count > 0 && (
        <span
          key={count}
          className="absolute -top-0.5 -right-0.5 grid min-w-5 animate-pop place-items-center rounded-full bg-brand-400 px-1 text-[11px] leading-5 font-bold text-ink-950 ring-2 ring-ink-950"
          data-cart-count
        >
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  )

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ease-smooth ${
        scrolled || open
          ? 'border-b border-white/10 bg-ink-950/90 md:backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        <Logo />

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition-colors duration-300 ease-smooth hover:bg-white/5 hover:text-brand-300"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 md:gap-2">
          {cartButton}
          <div className="hidden items-center gap-2 md:flex">{authActions(false)}</div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full text-white transition-colors duration-300 hover:bg-white/10 active:bg-white/15 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <Icon name={open ? 'close' : 'menu'} className="size-6" />
          </button>
        </div>
      </nav>

      {open && (
        <div className="animate-fade-up border-t border-white/10 px-4 pt-2 pb-6 md:hidden">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  onClick={closeMenu}
                  className="block rounded-xl px-3 py-3 text-base font-medium text-slate-200 transition-colors duration-300 active:bg-white/10 hover:bg-white/5 hover:text-brand-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-3">{authActions(true)}</div>
        </div>
      )}
    </header>
  )
}
