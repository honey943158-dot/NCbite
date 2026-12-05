import SectionHeading from '../ui/SectionHeading.jsx'
import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'

const STEPS = [
  {
    icon: 'store',
    title: 'Pick a cafe',
    text: 'Browse every cafe on campus, check what’s open and how long food takes.',
  },
  {
    icon: 'bag',
    title: 'Build your order',
    text: 'Explore the menu, add your favourites to the cart and review your total.',
  },
  {
    icon: 'card',
    title: 'Pay securely',
    text: 'Checkout in seconds with UPI, cards or net banking through Razorpay.',
  },
  {
    icon: 'ticket',
    title: 'Grab your token',
    text: 'Get a unique order token, track its status and pick up when it’s ready.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="How it works"
          title="From craving to pickup in four steps"
          subtitle="No more standing in line between classes. Order ahead and walk in when it's ready."
        />

        <ol className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* connector line (desktop) */}
          <div
            aria-hidden="true"
            className="absolute top-8 right-[12%] left-[12%] hidden border-t border-dashed border-brand-400/25 lg:block"
          />
          {STEPS.map((step, i) => (
            <Reveal
              as="li"
              key={step.title}
              delay={i * 100}
              className="relative rounded-2xl border border-white/10 bg-ink-800/60 p-6 text-center"
            >
              <span className="relative mx-auto grid size-16 place-items-center rounded-2xl bg-brand-400 text-ink-950 shadow-md shadow-brand-500/25">
                <Icon name={step.icon} className="size-7" />
                <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-ink-950 text-xs font-bold text-brand-300 ring-2 ring-brand-400">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-6 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
