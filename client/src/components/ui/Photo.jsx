import { useRef, useState } from 'react'
import { ImageOff } from 'lucide-react'
import { photoSources, safePhotoLink } from '@equira/shared/photos'

export const cardPhotoSizes = '(max-width: 540px) 90vw, (max-width: 940px) 44vw, (max-width: 1440px) 29vw, 400px'

export function Photo({ image, priority = false, eager = priority, retryable = false, decorative = false, use = 'detail', sizes = '(max-width: 720px) 90vw, 40vw', className = '' }) {
  const candidates = photoSources(image, use)
  return <PhotoFrame key={JSON.stringify(candidates)} image={image} priority={priority} decorative={decorative}
    candidates={candidates} sizes={sizes} className={className} eager={eager} retryable={retryable} />
}

function PhotoFrame({ image, priority, eager, decorative, candidates, sizes, className, retryable }) {
  const [attempt, setAttempt] = useState(0)
  const failedUrls = useRef(new Set())
  const candidate = candidates[attempt]
  if (image && !candidate && candidates.length && retryable) return <div className={`photo photo-empty ${className}`}>
    <span role="img" aria-label="Photograph unavailable">Photograph unavailable</span>
    <button type="button" className="profile-photo-retry" onClick={() => {
      failedUrls.current.clear()
      setAttempt(0)
    }}>Retry photograph</button>
  </div>
  if (!image || !candidate) return <div className={`photo photo-empty ${className}`}
    role={decorative ? undefined : 'img'} aria-label={decorative ? undefined : 'Photograph unavailable'} aria-hidden={decorative || undefined}>
    {!decorative && <><ImageOff size={21} aria-hidden="true" /><span>Photograph unavailable</span></>}
  </div>
  return <div className={`photo ${className}`}><img key={attempt} src={candidate.url} srcSet={candidate.srcSet} sizes={candidate.srcSet ? sizes : undefined}
    alt={decorative ? '' : image.alt || image.title || 'Horse photograph'} width={image.width} height={image.height}
    loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : undefined}
    style={{ '--photo-position': image.position, '--photo-fit': image.fit === 'contain' ? 'contain' : undefined }}
    referrerPolicy="no-referrer" onError={event => {
      const { currentSrc, src } = event.currentTarget
      failedUrls.current.add(currentSrc || src)
      setAttempt(current => {
        if (current !== attempt) return current
        const next = candidates.findIndex((source, index) =>
          index > current && !failedUrls.current.has(new URL(source.url, document.baseURI).href))
        return next < 0 ? candidates.length : next
      })
    }} /></div>
}

export function PhotoCredit({ image }) {
  const source = safePhotoLink(image.sourceUrl)
  const license = safePhotoLink(image.licenseUrl)
  const caption = [image.title, image.photographer].filter(Boolean).join(image.creditRole === 'source' ? ' from ' : ' by ')
  return <span className="credit">
    {source ? <a href={source} target="_blank" rel="noreferrer">{caption}</a> : caption}
    {image.license && <> · {license ? <a href={license} target="_blank" rel="noreferrer">{image.license}</a> : image.license}</>}
    {image.attribution && <> · {image.attribution}</>}
  </span>
}
