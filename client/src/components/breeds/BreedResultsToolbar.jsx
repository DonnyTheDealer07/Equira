import { Grid2X2, List, SlidersHorizontal, X } from 'lucide-react'
import { directorySorts } from '@equira/shared/directory'
import { FilterSelect } from './BreedFilters.jsx'

export function BreedResultsToolbar({ directory, heading, filterTrigger, onOpenFilters, compact }) {
  const { query, result, resolved, update, chips } = directory
  const count = result.data?.total
  const showRange = count > 0 && result.data.pages > 1
  const rangeStart = showRange && (result.data.page - 1) * result.data.limit + 1
  const hasFilters = chips.length > 0 || query.origin.length > 0 || query.type.length > 0 || query.coat.length > 0

  function remove(event, chip) {
    const next = event.currentTarget.nextElementSibling ?? event.currentTarget.previousElementSibling
    if (next?.classList.contains('directory-chip')) next.focus()
    else heading.current.focus({ preventScroll: true })
    chip.remove()
  }

  return <>
    <div className="directory-toolbar">
      <div className="directory-result-heading">
        <h2 id="breed-results" ref={heading} tabIndex={-1}>Breed index</h2>
        <p className="results-count" role="status" aria-atomic="true">
          {result.loading ? 'Updating results…' : result.error ? 'Results unavailable' :
            `${count ?? 0} ${count === 1 ? 'breed' : 'breeds'} found${query.q ? ' for “' + query.q + '”' : ''}`}
        </p>
        {showRange && <p className="directory-result-range">Showing {rangeStart}–{rangeStart + result.data.items.length - 1} of {count}</p>}
      </div>
      <div className="directory-toolbar-controls">
        {compact && <button ref={filterTrigger} type="button" className="button button-secondary directory-filter-trigger"
          aria-haspopup="dialog" onClick={onOpenFilters}><SlidersHorizontal size={16} aria-hidden="true" />
          Filters{chips.length > 0 && <span>{chips.length}</span>}
        </button>}
        <FilterSelect label="Sort by" value={query.sort} options={directorySorts.filter(sort => query.q || sort.value !== 'relevance')}
          onChange={sort => update({ sort })} />
        <div className="directory-view" role="group" aria-label="Result layout">
          <button type="button" className="button-icon" aria-label="Grid view" aria-pressed={query.view === 'grid'}
            onClick={() => update({ view: 'grid' }, false)}><Grid2X2 size={18} aria-hidden="true" /></button>
          <button type="button" className="button-icon" aria-label="List view" aria-pressed={query.view === 'list'}
            onClick={() => update({ view: 'list' }, false)}><List size={19} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
    {hasFilters && <div className="directory-active-filters" role="group" aria-label="Active filters">
      {chips.map(chip => <button className="directory-chip" type="button" key={chip.key}
        aria-label={`Remove ${chip.label.toLowerCase()} filter ${chip.value}`} onClick={event => remove(event, chip)}>
        {chip.value}<X size={14} aria-hidden="true" />
      </button>)}
      {resolved && <button className="button button-text" type="button" onClick={() => {
        heading.current.focus({ preventScroll: true })
        directory.clearFilters()
      }}>Clear filters</button>}
    </div>}
  </>
}
