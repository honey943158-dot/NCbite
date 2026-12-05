import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left', children }) {
  const centered = align === 'center'
  return (
    <Reveal
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${
        centered ? 'items-center text-center md:flex-col md:items-center' : ''
      }`}
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-xl'}>
        {eyebrow && (
          <p className="text-sm font-semibold tracking-widest text-brand-400 uppercase">{eyebrow}</p>
        )}
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-4 text-base text-slate-400 sm:text-lg">{subtitle}</p>}
      </div>
      {children}
    </Reveal>
  )
}
