import { Link } from 'react-router-dom'
import Logo from '../ui/Logo.jsx'

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Campus cafes', href: '/#cafes' },
      { label: 'Popular dishes', href: '/#popular' },
      { label: 'How it works', href: '/#how-it-works' },
    ],
  },
  {
    title: 'For cafes',
    links: [
      { label: 'Partner with NCBite', href: '/#partner' },
      { label: 'Owner dashboard', href: '/owner' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Log in', href: '/login' },
      { label: 'Create account', href: '/signup' },
      { label: 'My dashboard', href: '/dashboard' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-900">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_2fr] lg:px-8">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 font-display text-lg font-semibold text-white">
            Your Campus. Your Cafes. <span className="text-brand-500">One Bite.</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            NCBite brings every university cafe onto one platform — browse menus, pay online and
            skip the queue with your order token.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold tracking-wide text-white">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label} className="text-sm">
                    {link.soon ? (
                      <span className="text-slate-500">
                        {link.label}{' '}
                        <span className="ml-1 rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-slate-400 uppercase">
                          Soon
                        </span>
                      </span>
                    ) : (
                      <Link to={link.href} className="text-slate-400 transition-colors duration-300 ease-smooth hover:text-brand-300">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} NCBite – The Campus Food Network.</p>
          <p>Built for students, by students.</p>
        </div>
      </div>
    </footer>
  )
}
