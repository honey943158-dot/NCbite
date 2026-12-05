// Shared hover styles for interactive cards (dish, cafe, dashboard links).
// Plain Tailwind utilities so they are generated straight from the JSX.
// `hover:` only applies on devices that can hover, so taps on phones don't stick.
// Tailwind v4 moves elements with the `translate`/`scale` properties, so those are transitioned.

/** Card: lifts 5px, sky-blue border, soft sky shadow, press feedback. Lift skipped for reduced motion. */
export const CARD_INTERACTIVE =
  'group transition-[translate,scale,border-color,box-shadow] duration-300 ease-smooth ' +
  'hover:border-brand-400/60 hover:shadow-[0_18px_40px_-18px_rgba(56,189,248,0.45)] ' +
  'motion-safe:hover:-translate-y-[5px] active:scale-[0.985] motion-reduce:active:scale-100'

/** Image inside a card: gentle 1.05× zoom when the card is hovered. */
export const CARD_MEDIA =
  'transition-transform duration-500 ease-smooth motion-safe:group-hover:scale-105'
