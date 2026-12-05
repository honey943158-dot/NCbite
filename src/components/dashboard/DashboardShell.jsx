import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { ROLE_LABELS } from '../../utils/roles.js'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import { CARD_INTERACTIVE } from '../ui/cardStyles.js'

/**
 * Shared dashboard frame: greeting, role badge, logout and a grid of action cards.
 * cards: [{ icon, title, text, href?, onClick?, badge?, soon? }]
 */
export default function DashboardShell({ subtitle, cards = [], children }) {
  const { profile, role, logout } = useAuth()
  const navigate = useNavigate()
  const firstName = profile?.name?.split(' ')[0] ?? 'there'

  const handleLogout = async () => {
    await logout()
    navigate('/', { replace: true })
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6 lg:px-8 lg:pt-36">
      <div className="flex flex-col gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-400/10 px-3 py-1 text-xs font-semibold text-brand-300">
            <Icon name="shield" className="size-3.5" />
            {ROLE_LABELS[role] ?? 'Member'}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Hi, {firstName} 👋</h1>
          {subtitle && <p className="mt-2 max-w-xl text-slate-400">{subtitle}</p>}
        </div>
        <Button variant="outline" onClick={handleLogout} className="self-start sm:self-auto">
          <Icon name="logOut" className="size-4" />
          Log out
        </Button>
      </div>

      {children}

      {cards.length > 0 && (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => {
            const body = (
              <>
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-400/10 text-brand-400">
                  <Icon name={card.icon} className="size-6" />
                </span>
                <h2 className="mt-5 flex items-center gap-2 text-lg font-bold">
                  {card.title}
                  {card.badge != null && (
                    <span key={card.badge} className="animate-pop rounded-full bg-brand-400 px-2 py-0.5 text-xs font-bold text-ink-950">
                      {card.badge}
                    </span>
                  )}
                  {card.soon && (
                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-slate-400 uppercase">
                      Soon
                    </span>
                  )}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{card.text}</p>
              </>
            )
            const base = 'rounded-2xl border border-white/10 bg-ink-800/70 p-6'
            if (!card.soon && card.onClick) {
              return (
                <button
                  key={card.title}
                  type="button"
                  onClick={card.onClick}
                  className={`${base} text-left ${CARD_INTERACTIVE}`}
                >
                  {body}
                </button>
              )
            }
            return card.href && !card.soon ? (
              <Link key={card.title} to={card.href} className={`${base} ${CARD_INTERACTIVE}`}>
                {body}
              </Link>
            ) : (
              <div key={card.title} className={`${base} opacity-80`}>
                {body}
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
