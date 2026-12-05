import { useState } from 'react'

/**
 * Image with a styled emoji fallback if the URL fails.
 * - Lazy-loads by default (below-the-fold images).
 * - `eager` loads immediately; `priority` also hints high fetch priority (hero image).
 */
export default function SmartImage({
  src,
  srcSet,
  sizes,
  alt,
  className = '',
  fallback = '🍽️',
  eager = false,
  priority = false,
}) {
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
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading={eager || priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      onError={() => setFailed(true)}
      className={`bg-ink-800 object-cover ${className}`}
    />
  )
}
