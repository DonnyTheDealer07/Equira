import { useEffect, useRef } from 'react'
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import { directoryGroups, directorySelectionLimit } from '@equira/shared/directory'

const heights = Array.from({ length: 56 }, (_, index) => {
  const value = `${Math.floor(index / 4) + 7}.${index % 4}`
  return { value, label: value + ' hh' }
})

export function FilterSelect({ label, value, options, onChange, empty, disabled, hideLabel = false }) {
  return <label className="filter-field">
    <span className={hideLabel ? 'visually-hidden' : undefined}>{label}</span>
    <span className="select-wrap">
      <select className="form-control" aria-label={label} value={value} onChange={event => onChange(event.target.value)} disabled={disabled}>
        {empty && <option value="">{empty}</option>}
        {options.map(option => <option value={option.value} key={option.value}>{option.label}</option>)}
      </select>
      <ChevronDown size={15} aria-hidden="true" />
    </span>
  </label>
}

export function BreedFilters({ directory }) {
  const { query, resolved, toggle, setHeight, clearFilters, chips } = directory
  return <div className="directory-filters">
    <div className="directory-filter-title">
      <h2><SlidersHorizontal size={17} aria-hidden="true" /> Filters</h2>
      <button className="button button-text" type="button" onClick={() => clearFilters(true)} disabled={!chips.length && !query.q &&
        !query.origin.length && !query.type.length && !query.coat.length}>Clear all</button>
    </div>
    {directoryGroups.map(({ key, label, all, options }) => <details className="directory-filter-group" key={key} open>
      <summary>{label}{query[key].length > 0 && <span>{query[key].length} selected</span>}<ChevronDown size={15} aria-hidden="true" /></summary>
      <FilterSelect label={label} value="" empty={all} hideLabel onChange={value => toggle(key, value)}
        disabled={!resolved?.facets || query[key].length >= directorySelectionLimit}
        options={(resolved?.facets[options] ?? []).map(({ value, count }) => ({
          value, label: value + ' (' + count + ')' + (query[key].includes(value) ? ' · selected' : ''),
        }))} />
    </details>)}
    <details className="directory-filter-group" open>
      <summary>Height{(query.height || query.minHeight || query.maxHeight) && <span>Active</span>}<ChevronDown size={15} aria-hidden="true" /></summary>
      <FilterSelect label="Height (hands.inches)" value={query.height} empty="Any height" options={heights}
        onChange={value => setHeight('height', value)} />
      <div className="directory-height-bounds">
        <FilterSelect label="From" value={query.minHeight} empty="Any" options={heights} onChange={value => setHeight('minHeight', value)} />
        <FilterSelect label="To" value={query.maxHeight} empty="Any" options={heights} onChange={value => setHeight('maxHeight', value)} />
      </div>
    </details>
  </div>
}

export function MobileBreedFilters({ open, onClose, directory }) {
  const dialog = useRef(null)
  useEffect(() => {
    if (open) dialog.current?.showModal()
    else dialog.current?.close()
  }, [open])
  return <dialog ref={dialog} className="directory-filter-dialog" aria-label="Breed filters" onClose={onClose}
    onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
    <div className="directory-filter-sheet">
      <button type="button" className="button-icon directory-filter-close" aria-label="Close filters"
        onClick={() => dialog.current.close()}><X size={20} aria-hidden="true" /></button>
      <BreedFilters directory={directory} />
      <button className="button button-primary" type="button" onClick={() => dialog.current.close()}>Show results</button>
    </div>
  </dialog>
}
