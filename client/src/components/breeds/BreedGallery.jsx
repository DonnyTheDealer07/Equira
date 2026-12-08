import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react'
import { photoKey } from '@equira/shared/photos'
import { SiteDialog } from '../layout/SiteDialog.jsx'
import { Photo, PhotoCredit } from '../ui/Photo.jsx'

function DirectionButtons({ move }) {
  return <div className="profile-gallery-arrows">
    <button type="button" aria-label="Previous photograph" onClick={() => move(-1)}><ArrowLeft size={19} aria-hidden="true" /></button>
    <button type="button" aria-label="Next photograph" onClick={() => move(1)}><ArrowRight size={19} aria-hidden="true" /></button>
  </div>
}

export function BreedGallery({ images }) {
  const [index, setIndex] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const trigger = useRef(null)
  const touch = useRef(null)
  const image = images[index]
  const multiple = images.length > 1
  if (!image) return <figure className="profile-gallery profile-gallery--empty"><Photo /></figure>
  const fit = image.width < image.height * 1.28 ? 'profile-photo-contained' : ''

  function move(direction) {
    setIndex(previous => (previous + direction + images.length) % images.length)
  }

  function onKeyDown(event) {
    if (!multiple || !['ArrowLeft', 'ArrowRight'].includes(event.key) || event.altKey || event.metaKey || event.ctrlKey) return
    event.preventDefault()
    move(event.key === 'ArrowRight' ? 1 : -1)
  }

  const swipe = {
    onTouchStart: event => {
      const point = event.touches.length === 1 ? event.touches[0] : null
      touch.current = point && { x: point.clientX, y: point.clientY }
    },
    onTouchCancel: () => { touch.current = null },
    onTouchEnd: event => {
      const start = touch.current
      touch.current = null
      if (!multiple || !start || event.touches.length) return
      const [end] = event.changedTouches
      const distance = end.clientX - start.x
      if (Math.abs(distance) > 48 && Math.abs(distance) > 1.5 * Math.abs(end.clientY - start.y)) move(distance < 0 ? 1 : -1)
    },
  }

  function thumbnails() {
    return <div className="profile-gallery-thumbnails" role="group" aria-label="Choose a photograph">
      {images.map((item, position) => <button type="button" key={photoKey(item)} aria-pressed={position === index}
        aria-label={'View photograph ' + (position + 1) + ': ' + (item.alt || item.title)} onClick={() => setIndex(position)}>
        <Photo image={item} decorative use="thumbnail" sizes="68px" />
        <span className="profile-thumbnail-position" aria-hidden="true">{position + 1}</span>
      </button>)}
    </div>
  }

  return <>
    <figure className="profile-gallery gallery" id="breed-photographs" aria-label="Breed photographs" onKeyDown={onKeyDown}>
      <div className="profile-gallery-stage" {...swipe}>
        <Photo key={photoKey(image)} image={image} use="hero" priority={index === 0} eager retryable className={fit}
          sizes="(max-width: 760px) 92vw, (max-width: 1600px) 54vw, 850px" />
        <button className="profile-gallery-expand" type="button" ref={trigger} aria-label="Expand photograph"
          onClick={() => setExpanded(true)}><Maximize2 size={19} aria-hidden="true" /></button>
      </div>
      {multiple && <div className="profile-gallery-controls">
        {thumbnails()}
        <output className="profile-gallery-count" aria-label="Photograph position">{index + 1} / {images.length}</output>
        <DirectionButtons move={move} />
      </div>}
      <figcaption className="profile-gallery-credit"><PhotoCredit image={image} /></figcaption>
    </figure>
    {expanded && <SiteDialog kind="photograph" onDismiss={() => {
      setExpanded(false)
      trigger.current?.focus({ preventScroll: true })
    }}>{close => <div className="profile-lightbox" onKeyDown={onKeyDown}>
      <header className="profile-lightbox-header">
        <h2 id="site-dialog-title">Breed photograph{multiple && <small aria-live="polite">{index + 1} / {images.length}</small>}</h2>
        <button type="button" className="profile-gallery-expand" aria-label="Close photograph" data-dialog-focus onClick={close}>
          <X size={22} aria-hidden="true" />
        </button>
      </header>
      <figure>
        <div className="profile-lightbox-image" {...swipe}>
          <Photo key={photoKey(image)} image={image} use="detail" eager retryable sizes="(max-width: 760px) 96vw, min(90vw, 1100px)" />
        </div>
        <figcaption><PhotoCredit image={image} /></figcaption>
      </figure>
      {multiple && <div className="profile-gallery-controls">{thumbnails()}<DirectionButtons move={move} /></div>}
    </div>}</SiteDialog>}
  </>
}
