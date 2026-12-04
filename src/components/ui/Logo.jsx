import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

export default function Logo({ className = '' }) {
  return (
    <Link to="/" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="NCBite home">
      <span className="grid size-9 place-items-center rounded-xl bg-brand-500 text-white shadow-lg shadow-brand-500/30 transition-transform group-hover:-rotate-6">
        <Icon name="utensils" className="size-[18px]" />
      </span>
      <span className="font-display text-xl font-extrabold tracking-tight text-white">
        NC<span className="text-brand-500">Bite</span>
      </span>
    </Link>
  )
}
