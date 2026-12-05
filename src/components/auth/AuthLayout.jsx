import SmartImage from '../ui/SmartImage.jsx'
import Icon from '../ui/Icon.jsx'
import Alert from '../ui/Alert.jsx'
import { heroImages } from '../../data/demoData.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { missingFirebaseEnv } from '../../firebase/config.js'

const PERKS = ['Every campus cafe in one place', 'Secure online payments', 'Skip the queue with your token']

export default function AuthLayout({ title, subtitle, children, footer }) {
  const { isConfigured } = useAuth()

  return (
    <section className="relative overflow-hidden px-4 pt-24 pb-16 sm:px-6 lg:pt-32 lg:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-[-10%] size-[520px] rounded-full bg-brand-500/10 blur-[140px]" />

      <div className="relative mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-ink-900/80 shadow-2xl shadow-black/40 backdrop-blur lg:grid-cols-2">
        {/* Brand panel */}
        <div className="relative hidden min-h-[560px] lg:block">
          <SmartImage src={heroImages.main} alt="Campus cafe food" fallback="🍱" className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-linear-to-t from-ink-950 via-ink-950/70 to-ink-950/20" />
          <div className="absolute inset-x-0 bottom-0 p-10">
            <p className="font-display text-3xl leading-tight font-extrabold text-white">
              Your Campus. Your Cafes. <span className="text-brand-500">One Bite.</span>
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
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-2 text-slate-400">{subtitle}</p>}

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

          <div className="mt-8">{children}</div>
          {footer && <div className="mt-8 text-center text-sm text-slate-400">{footer}</div>}
        </div>
      </div>
    </section>
  )
}
