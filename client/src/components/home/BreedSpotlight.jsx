import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Eyebrow } from '../ui/Eyebrow.jsx'
import { Photo, PhotoCredit } from '../ui/Photo.jsx'
import { featuredPhoto } from './homePhotos.js'

export function BreedSpotlight({ breeds = [] }) {
  const [active, setActive] = useState(0)
  const selected = breeds[active]
  if (!selected) return null
  const spotlightPhoto = featuredPhoto(selected)
  return <section className="section wrap"><div className="section-heading"><div><Eyebrow>Breed spotlight</Eyebrow><h2>A closer <em>look.</em></h2></div><div className="carousel-controls"><button type="button" aria-label="Previous spotlight" onClick={() => setActive((active + breeds.length - 1) % breeds.length)}><ChevronLeft size={18} /></button><button type="button" aria-label="Next spotlight" onClick={() => setActive((active + 1) % breeds.length)}><ChevronRight size={18} /></button></div></div>
      <div className="day-card" aria-live="polite"><Photo image={spotlightPhoto} /><div><Eyebrow>{selected.breedType}</Eyebrow><h3>{selected.name}</h3><p>{selected.description}</p><Link className="text-link" to={'/breeds/' + selected.slug}>Discover {selected.name}</Link>{spotlightPhoto?.externalUrl && <p className="spotlight-credit"><PhotoCredit image={spotlightPhoto} /></p>}</div></div>
    </section>
}
