import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Eyebrow } from '../ui/Eyebrow.jsx'
import { BreedCard } from '../breeds/BreedCard.jsx'
import { Loading, Problem } from '../ui/CatalogStatus.jsx'
import { featuredPhoto } from './homePhotos.js'

export function FeaturedBreeds({ result }) {
  const [carouselStart, setCarouselStart] = useState(0)
  const breeds = result.data?.featured ?? []
  const visible = [...breeds.slice(carouselStart), ...breeds.slice(0, carouselStart)].slice(0, 3)
  return <section id="breed-library" className="section wrap">
      <div className="section-heading" data-reveal>
        <div><Eyebrow>The breed library</Eyebrow><h2>Breeds of the <em>World</em></h2><p>A field guide to the horses and ponies shaped by landscapes, people and work.</p></div>
        <div className="button-row"><Link className="button button-secondary" to="/breeds">View All Breeds</Link>{breeds.length > 3 && <div className="carousel-controls"><button type="button" aria-label="Previous featured breed" onClick={() => setCarouselStart((carouselStart + breeds.length - 1) % breeds.length)}><ChevronLeft size={18} /></button><button type="button" aria-label="Next featured breed" onClick={() => setCarouselStart((carouselStart + 1) % breeds.length)}><ChevronRight size={18} /></button></div>}</div>
      </div>
      {result.loading && <Loading cards />}
      {result.error && <Problem error={result.error} retry={result.retry} />}
      {!!visible.length && <div className="card-grid" aria-live="polite">{visible.map(breed => <BreedCard key={breed.slug} breed={breed} image={featuredPhoto(breed)} />)}</div>}
    </section>
}
