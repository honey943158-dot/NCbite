import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'

const PERKS = ['Live order dashboard', 'Online payments, no cash hassle', 'Manage your own menu']

export default function PartnerCta() {
  return (
    <section id="partner" className="scroll-mt-20 pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl border border-brand-400/20 bg-linear-to-br from-ink-800 via-ink-800 to-brand-700/25 p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(420px_circle_at_100%_100%,rgba(14,165,233,0.18),transparent_70%)]"
          />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold tracking-widest text-brand-400 uppercase">For cafe owners</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Run a campus cafe? Serve more students with NCBite.
              </h2>
              <p className="mt-4 max-w-lg text-slate-300">
                Get your own dashboard to receive paid orders, update order status and manage your
                menu — onboarding is handled by the NCBite admin team.
              </p>
            </div>
            <ul className="space-y-4">
              {PERKS.map((perk, i) => (
                <Reveal
                  as="li"
                  key={perk}
                  delay={150 + i * 90}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-950/50 px-5 py-4"
                >
                  <Icon name="check" className="size-5 shrink-0 text-brand-400" />
                  <span className="font-medium text-white">{perk}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
