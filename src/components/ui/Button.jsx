import { Link } from 'react-router-dom'

const VARIANTS = {
  primary:
    'bg-brand-400 text-ink-950 shadow-md shadow-brand-500/20 hover:bg-brand-300 hover:shadow-lg hover:shadow-brand-400/25 focus-visible:outline-brand-300',
  outline:
    'border border-white/15 bg-white/[0.03] text-white hover:border-brand-400/50 hover:bg-brand-400/5 hover:text-brand-100 focus-visible:outline-brand-300',
  ghost: 'text-slate-300 hover:bg-white/5 hover:text-white focus-visible:outline-brand-300',
}

const SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

/**
 * Reusable button.
 * - `to`   → internal route (react-router Link)
 * - `href` → anchor / in-page section link
 * - otherwise a native <button>
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  ...props
}) {
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold select-none',
    'transition-all duration-300 ease-smooth',
    'motion-safe:hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]',
    'focus-visible:outline-2 focus-visible:outline-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    className,
  ].join(' ')

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
