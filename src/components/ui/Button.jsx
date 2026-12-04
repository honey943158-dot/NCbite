import { Link } from 'react-router-dom'

const VARIANTS = {
  primary:
    'bg-brand-500 text-white shadow-lg shadow-brand-500/25 hover:bg-brand-400 focus-visible:outline-brand-400',
  outline:
    'border border-white/15 bg-white/5 text-white hover:border-brand-400/60 hover:bg-white/10 focus-visible:outline-white',
  ghost: 'text-slate-300 hover:bg-white/5 hover:text-white focus-visible:outline-white',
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
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200',
    'focus-visible:outline-2 focus-visible:outline-offset-2',
    'disabled:cursor-not-allowed disabled:opacity-50',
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
