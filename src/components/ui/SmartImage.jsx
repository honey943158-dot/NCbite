import { useCallback, useState } from 'react'

/**
 * Image with a shimmer skeleton while loading, a soft fade-in when ready,
 * and a styled emoji tile if the URL fails.
 * - Lazy-loads by default (below-the-fold images).
 * - `eager` loads immediately; `priority` also hints high fetch priority (hero image).
 * `className` sizes/positions the wrapper (e.g. "h-full w-full", "absolute inset-0").
 */
export default function SmartImage({
  src,
  srcSet,
  sizes,
  alt,
  className = '',
  imgClassName = '',
  fallback = '🍽️',
  eager = false,
  priority = false,
}) {
  const [status, setStatus] = useState('loading') // loading | loaded | error

  // Cached images can finish before React attaches onLoad — check on mount.
  const imgRef = useCallback((img) => {
    if (img?.complete && img.naturalWidth > 0) setStatus('loaded')
  }, [])

  const positioned = /\b(absolute|fixed)\b/.test(className) ? '' : 'relative'

  if (!src || status === 'error') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-linear-to-br from-ink-700 to-ink-800 text-5xl ${className}`}
      >
        <span aria-hidden="true">{fallback}</span>
      </div>
    )
  }

  return (
    <div className={`${positioned} overflow-hidden bg-ink-800 ${className}`}>
      {status === 'loading' && (
        <span aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <span className="absolute inset-0 animate-shimmer bg-linear-to-r from-transparent via-white/[0.06] to-transparent" />
        </span>
      )}
      <img
        ref={imgRef}
        src={src}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        alt={alt}
        loading={eager || priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`absolute inset-0 h-full w-full object-cover transition-[opacity,scale] duration-500 ease-out ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  )
}
