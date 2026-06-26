import { Film } from 'lucide-react'
import { useState } from 'react'

type PosterImageProps = {
  alt: string
  className?: string
  fallbackClassName?: string
  isLoading?: boolean
  src?: string
}

export function PosterImage({
  alt,
  className = '',
  fallbackClassName = '',
  isLoading = false,
  src,
}: PosterImageProps) {
  const [hasError, setHasError] = useState(false)
  const canShowImage = src && !hasError

  if (canShowImage) {
    return (
      <img
        className={className}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setHasError(true)}
      />
    )
  }

  return (
    <div
      className={`grid place-items-center bg-[linear-gradient(135deg,#18181b,#09090b)] text-zinc-600 ${fallbackClassName}`}
      aria-label={alt}
      role="img"
    >
      <div className="grid gap-2 text-center">
        <Film className={`mx-auto ${isLoading ? 'animate-pulse' : ''} size-8`} aria-hidden="true" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-600">
          {isLoading ? 'Loading' : 'No poster'}
        </span>
      </div>
    </div>
  )
}
