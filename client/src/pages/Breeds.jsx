import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useLocation } from 'react-router-dom'
import { Eyebrow } from '../components/ui/Eyebrow.jsx'
import { BreedSearch } from '../components/breeds/BreedSearch.jsx'
import { BreedDiscovery } from '../components/breeds/BreedDiscovery.jsx'
import { BreedFilters, MobileBreedFilters } from '../components/breeds/BreedFilters.jsx'
import { BreedResultsToolbar } from '../components/breeds/BreedResultsToolbar.jsx'
import { BreedResults } from '../components/breeds/BreedResults.jsx'
import { BreedComparisonTray } from '../components/breeds/BreedComparisonTray.jsx'
import { useBreedDirectory } from '../hooks/useBreedDirectory.js'
import { useBreedComparison } from '../hooks/useBreedComparison.js'
import { useSeo } from '../hooks/useSeo.js'
import { useEditorialMotion } from '../animations/useEditorialMotion.js'
import '../styles/pages/breed-directory.css'
import '../styles/components/directory-cards.css'

const compactQuery = '(max-width: 1023px)'
const isCompact = () => matchMedia(compactQuery).matches
function watchCompact(notify) {
  const media = matchMedia(compactQuery)
  media.addEventListener('change', notify)
  return () => media.removeEventListener('change', notify)
}

export default function Breeds() {
  const directory = useBreedDirectory()
  const comparison = useBreedComparison()
  const { query, resolved, update } = directory
  const location = useLocation()
  const compact = useSyncExternalStore(watchCompact, isCompact)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const heading = useRef(null)
  const filterTrigger = useRef(null)
  const intro = useRef(null)

  useEffect(() => { if (!compact) setFiltersOpen(false) }, [compact])
  useSeo('Breed Library', 'Explore the world’s horse breeds. Search and filter the EQUIRA encyclopedia by origin, type, colour and height.')
  useEditorialMotion(intro, undefined, false)

  function pageChange(page) {
    update({ page }, false)
    heading.current.focus({ preventScroll: true })
    heading.current.scrollIntoView({ behavior: 'instant', block: 'start' })
  }

  return <>
    <header className="directory-intro">
      <div className="wrap wrap--wide directory-intro-inner" ref={intro}>
        <div data-enter>
          <Eyebrow>The equine encyclopedia</Eyebrow>
          <h1>The Breed Library</h1>
          <p>Explore the horses and ponies shaped by landscapes, people and purpose.</p>
        </div>
        <div className="directory-catalog-count" data-enter>
          <strong>{resolved?.catalogTotal ?? '—'}</strong><span>Breeds in the catalog</span>
        </div>
      </div>
    </header>
    <section className="wrap wrap--wide directory" aria-label="Discover horse breeds">
      <div className="directory-find">
        <BreedSearch query={query.q} onSearch={directory.search} />
        <BreedDiscovery directory={directory} />
      </div>
      <div className="directory-layout">
        {!compact && <aside aria-label="Breed filters"><BreedFilters directory={directory} /></aside>}
        <div className="directory-results">
          <BreedResultsToolbar directory={directory} heading={heading} filterTrigger={filterTrigger} compact={compact}
            onOpenFilters={() => setFiltersOpen(true)} />
          <BreedComparisonTray {...comparison} restoreFocus={() => heading.current.focus({ preventScroll: true })} />
          <BreedResults directory={directory} comparison={comparison} location={location.pathname + location.search}
            onPage={pageChange} />
        </div>
      </div>
    </section>
    {compact && <MobileBreedFilters open={filtersOpen} directory={directory} onClose={() => {
      setFiltersOpen(false)
      filterTrigger.current?.focus({ preventScroll: true })
    }} />}
  </>
}
