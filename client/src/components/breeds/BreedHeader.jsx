import { Link, useLocation } from 'react-router-dom'
import { GitCompareArrows } from 'lucide-react'
import { Photo, PhotoCredit } from '../ui/Photo.jsx'
import { Eyebrow } from '../ui/Eyebrow.jsx'

export function BreedHeader({ breed }) {
  const image = breed.images[0]
  const { state } = useLocation()
  const fromDirectory = state?.fromDirectory
  const directory = typeof fromDirectory === 'string' && fromDirectory.startsWith('/breeds?') ? fromDirectory : '/breeds'
  return <section className="breed-hero"><div className="wrap breed-hero-grid">
      <div className="breed-hero-copy"><Link className="crumb" to={directory}>Breed Library</Link><Eyebrow>{breed.breedType}</Eyebrow><h1>{breed.name}</h1><p className="lead">{breed.description}</p>
      {breed.alternativeNames.length > 0 && <p className="aliases">Also known as {breed.alternativeNames.join(', ')}</p>}
      <Link className="button button-outline" to={'/compare?breeds=' + breed.slug}><GitCompareArrows size={17} /> Compare this breed</Link></div>
      <figure className="breed-hero-figure"><Photo image={image} use="hero" priority sizes="(max-width: 720px) 90vw, (max-width: 1440px) 50vw, 690px" />
        {image && <figcaption><PhotoCredit image={image} /></figcaption>}
      </figure>
    </div></section>
}
