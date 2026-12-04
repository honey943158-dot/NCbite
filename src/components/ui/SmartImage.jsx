import { useState } from 'react'

/** Image with lazy loading and a styled emoji fallback if the URL fails. */
export default function SmartImage({ src, alt, className = '', fallback = '🍽️' }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-linear-to-br from-ink-700 to-ink-800 text-5xl ${className}`}
      >
        {fallback}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  )
}
