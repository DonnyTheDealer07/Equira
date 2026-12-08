import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Check, ChevronRight, GitCompareArrows } from 'lucide-react'
import { comparisonLimit, useBreedComparison } from '../../hooks/useBreedComparison.js'
import { BreedGallery } from './BreedGallery.jsx'

function ProfileComparison({ breed }) {
  const { selected, toggle } = useBreedComparison()
  const included = selected.some(entry => entry.slug === breed.slug)
  const full = selected.length === comparisonLimit
  return <div className="profile-comparison">
    <button className="button button-outline" type="button" aria-pressed={included}
      aria-label={included ? 'Remove from comparison' : 'Add to comparison'}
      aria-disabled={full && !included || undefined} onClick={() => toggle(breed)}>
      {included ? <Check size={17} aria-hidden="true" /> : <GitCompareArrows size={17} aria-hidden="true" />}
      {included ? 'Added to comparison' : 'Add to comparison'}
    </button>
    {selected.length > 0 && <Link className="profile-compare-link" to={'/compare?breeds=' + selected.map(entry => entry.slug).join(',')}>
      View comparison <span>({selected.length})</span> <ArrowUpRight size={15} aria-hidden="true" />
    </Link>}
    <span className={full && !included ? 'profile-comparison-note' : 'visually-hidden'} role="status">
      {selected.length} of {comparisonLimit} breeds selected.
      {full && !included && ' Remove a breed in the Breed Library to add this one.'}
    </span>
  </div>
}

export function BreedHeader({ breed }) {
  const { state } = useLocation()
  const fromDirectory = state?.fromDirectory
  const directory = typeof fromDirectory === 'string' && fromDirectory.startsWith('/breeds?') ? fromDirectory : '/breeds'
  return <header className="breed-hero">
    <div className="wrap wrap--wide">
      <nav className="profile-breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link><ChevronRight size={13} aria-hidden="true" />
        <Link to={directory}>Breed Library</Link><ChevronRight size={13} aria-hidden="true" />
        <span aria-current="page">{breed.name}</span>
      </nav>
      <div className="breed-hero-grid">
        <div className="breed-hero-copy">
          <p className="profile-origin"><span>{breed.originCountry}</span><span>{breed.breedType}</span></p>
          <h1 data-enter-visible>{breed.name}</h1>
          {breed.alternativeNames.length > 0 && <p className="aliases">Also known as {breed.alternativeNames.join(', ')}</p>}
          <p className="profile-lead">{breed.description}</p>
          <ProfileComparison breed={breed} />
        </div>
        <BreedGallery images={breed.images} />
      </div>
    </div>
  </header>
}
