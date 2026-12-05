/** Indian-style veg / non-veg marker */
export default function DietMark({ isVeg, className = '' }) {
  const label = isVeg ? 'Vegetarian' : 'Non-vegetarian'
  return (
    <span
      className={`grid size-4 shrink-0 place-items-center rounded-[3px] border-2 ${
        isVeg ? 'border-emerald-500' : 'border-red-500'
      } ${className}`}
      title={label}
    >
      <span className={`size-1.5 rounded-full ${isVeg ? 'bg-emerald-500' : 'bg-red-500'}`} />
      <span className="sr-only">{label}</span>
    </span>
  )
}
