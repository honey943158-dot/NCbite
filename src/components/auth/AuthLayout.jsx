import { Link, Outlet, useLocation } from 'react-router-dom'
import SmartImage from '../ui/SmartImage.jsx'
import Icon from '../ui/Icon.jsx'
import Alert from '../ui/Alert.jsx'
import { heroImages } from '../../data/demoData.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { missingFirebaseEnv } from '../../firebase/config.js'

const PERKS = ['Every campus cafe in one place', 'Secure online payments', 'Skip the queue with your token']

/** Log in / Sign up switch with a sliding indicator. */
function AuthTabs({ isSignup }) {
  const tab = (active) =>
    `relative z-10 rounded-full py-2 text-center transition-colors duration-300 ${
      active ? 'text-ink-950' : 'text-slate-400 hover:text-white'
    }`
  return (
    <div className="relative grid grid-cols-2 rounded-full border border-white/10 bg-ink-950/70 p-1 text-sm font-semibold">
      <span
        aria-hidden="true"
        className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-brand-400 shadow-md shadow-brand-500/20 transition-transform duration-300 ease-smooth motion-reduce:transition-none ${
          isSignup ? 'translate-x-full' : 'translate-x-0'
        }`}
      />
      <Link to="/login" replace className={tab(!isSignup)} aria-current={!isSignup ? 'page' : undefined}>
        Log in
      </Link>
      <Link to="/signup" replace className={tab(isSignup)} aria-current={isSignup ? 'page' : undefined}>
        Sign up
      </Link>
    </div>
  )
}

/**
 * Shared layout for /login and /signup (a layout route).
 * It stays mounted while switching forms, so only the form panel animates.
 */
export default function AuthLayout() {
  const { isConfigured } = useAuth()
  const { pathname } = useLocation()
  const isSignup = pathname.startsWith('/signup')

  return (
    <section className="relative isolate overflow-hidden px-4 pt-24 pb-16 sm:px-6 lg:pt-32 lg:pb-24">
      {/* Slow drifting gradient — transform-only animation, no blur filters */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -inset-[20%] animate-drift bg-[radial-gradient(520px_circle_at_75%_20%,rgba(14,165,233,0.16),transparent_60%),radial-gradient(480px_circle_at_20%_85%,rgba(3,105,161,0.16),transparent_60%)] will-change-transform" />
      </div>

      <div className="relative mx-auto grid max-w-5xl animate-fade-up overflow-hidden rounded-3xl border border-white/10 bg-ink-900/95 shadow-2xl shadow-black/50 lg:grid-cols-2">
        {/* Brand panel */}
        <div className="relative hidden min-h-[600px] lg:block">
          <SmartImage src={heroImages.main} eager alt="Campus cafe food" fallback="🍱" className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-linear-to-t from-ink-950 via-ink-950/70 to-ink-950/20" />
          <div className="absolute inset-x-0 bottom-0 p-10">
            <p className="font-display text-3xl leading-tight font-extrabold text-white">
              Your Campus. Your Cafes. <span className="text-brand-400">One Bite.</span>
            </p>
            <ul className="mt-6 space-y-3">
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-center gap-3 text-sm text-slate-200">
                  <Icon name="check" className="size-5 text-brand-400" />
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Form panel */}
        <div className="p-6 sm:p-10 lg:p-12">
          <AuthTabs isSignup={isSignup} />

          {!isConfigured && (
            <div className="mt-6">
              <Alert tone="error">
                <p className="font-semibold">Login is unavailable — Firebase is not configured.</p>
                <p className="mt-1">Missing environment variables:</p>
                <ul className="mt-1 list-inside list-disc font-mono text-xs">
                  {missingFirebaseEnv.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
                <p className="mt-2 text-xs opacity-80">
                  Add them in Vercel → Settings → Environment Variables (or .env.local), then redeploy.
                </p>
              </Alert>
            </div>
          )}

          {/* key = path → the form panel re-animates when switching Login ↔ Signup */}
          <div key={pathname} className="mt-8 animate-form-in">
            <Outlet />
          </div>
        </div>
      </div>
    </section>
  )
}

/** Title block used by the Login and Signup pages. */
export function AuthHeader({ title, subtitle }) {
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      {subtitle && <p className="mt-2 text-slate-400">{subtitle}</p>}
    </div>
  )
}
