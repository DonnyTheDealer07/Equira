import { ArrowUpRight, Check, GitCompareArrows, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cardPhotoSizes, Photo, PhotoCredit } from '../ui/Photo.jsx'

const gridSizes = '(max-width: 549px) 90vw, (max-width: 1023px) 44vw, (max-width: 1440px) 25vw, 360px'
const listSizes = '(max-width: 549px) 108px, 176px'

export function BreedCard({ breed, image = breed.images[0], directory, priority = false }) {
  const selected = directory?.selected
  const outOfSlots = directory?.full && !selected
  const path = '/breeds/' + breed.slug
  return <article className="breed-card">
    <Link className="breed-card-link" to={path} state={directory ? { fromDirectory: directory.location } : undefined}>
      <div className="card-photo">
        <Photo image={image} use={directory?.view === 'list' ? 'thumbnail' : 'card'} priority={priority}
          sizes={directory ? directory.view === 'list' ? listSizes : gridSizes : cardPhotoSizes} />
        {!directory && <span className="pill">{breed.breedType}</span>}
      </div>
      <div className="card-copy">
        {directory ? <>
          <h3>{breed.name}</h3>
          <p className="card-origin"><MapPin size={13} aria-hidden="true" /> {breed.originCountry || 'Origin unrecorded'}</p>
          <p className="directory-card-facts"><span>{breed.breedType}</span>{breed.height && <span>{breed.height}</span>}</p>
          <span className="directory-card-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
        </> : <>
          <p className="card-origin"><MapPin size={13} aria-hidden="true" /> {breed.originCountry}</p>
          <h3>{breed.name}</h3><p>{breed.description}</p><span className="text-link">View breed</span>
        </>}
      </div>
    </Link>
    {directory ? <div className="directory-card-actions">
      <button type="button" className="directory-compare-toggle" aria-pressed={selected} aria-disabled={outOfSlots || undefined}
        aria-label={'Compare ' + breed.name} title={outOfSlots ? 'Remove a breed to make room' : undefined}
        onClick={() => directory.toggle(breed)}>
        {selected ? <Check size={15} aria-hidden="true" /> : <GitCompareArrows size={15} aria-hidden="true" />}
        Compare
      </button>
      {image && <details className="card-photo-credit"><summary>Photo credit</summary><PhotoCredit image={image} /></details>}
    </div> : image && <details className="card-photo-credit"><summary>Photo credit</summary><PhotoCredit image={image} /></details>}
  </article>
}
