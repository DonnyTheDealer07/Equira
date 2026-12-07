import { useEffect, useRef } from 'react'
import { directoryPageSize } from '@equira/shared/directory'
import { comparisonLimit } from '../../hooks/useBreedComparison.js'
import { BreedCard } from './BreedCard.jsx'
import { BreedPagination } from './BreedPagination.jsx'
import { EmptyState, Problem } from '../ui/CatalogStatus.jsx'

export function BreedResults({ directory, comparison, location, onPage }) {
  const { query, result, resolved } = directory
  const grid = useRef(null)
  const items = resolved?.items
  useEffect(() => {
    if (!items?.length || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    let context
    let active = true
    import('gsap').then(({ gsap }) => {
      if (!active || !grid.current) return
      const cards = Array.from(grid.current.children).slice(0, 4)
      context = gsap.context(() => {
        gsap.from(cards, { opacity: .6, y: 7, duration: .28, stagger: .035, ease: 'power2.out', clearProps: 'opacity,transform' })
      }, grid.current)
    }).catch(() => {})
    return () => { active = false; context?.revert() }
  }, [items])

  const layout = 'directory-collection directory-collection--' + query.view
  const selected = new Set(comparison.selected.map(breed => breed.slug))
  if (result.error) return <Problem error={result.error} retry={result.retry} />
  if (!resolved) return <div className={layout + ' directory-loading'} role="status" aria-label="Loading breeds">
    {Array.from({ length: directoryPageSize }, (_, index) => <div className="directory-skeleton" aria-hidden="true" key={index}>
      <div /><span /><span />
    </div>)}
  </div>
  const firstPhoto = items.findIndex(breed => breed.images.length)
  return <section aria-labelledby="breed-results" aria-busy={result.loading}>
    {items.length ? <div ref={grid} className={layout}>
      {items.map((breed, index) => <BreedCard key={breed.slug} breed={breed} priority={index === firstPhoto && index < 2}
        directory={{ view: query.view, location, selected: selected.has(breed.slug), toggle: comparison.toggle,
          full: comparison.selected.length === comparisonLimit }} />)}
    </div> : <EmptyState title="No matching breeds." description="Try a different name or remove a filter.">
      <div className="button-row">
        <button type="button" className="button button-primary" onClick={() => directory.clearFilters(true)}>Reset search</button>
        {query.q && directory.chips.length > 0 && <button type="button" className="button button-secondary"
          onClick={() => directory.clearFilters()}>Keep search and clear filters</button>}
      </div>
    </EmptyState>}
    <BreedPagination page={resolved.page} pages={resolved.pages} onPage={onPage} />
  </section>
}
