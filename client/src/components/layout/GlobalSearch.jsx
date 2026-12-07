import { useState } from 'react'
import { ArrowRight, Menu, Search, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { directoryTerm, directoryTermLimit } from '@equira/shared/directory'
import { useBreedSearch } from '../../hooks/useCatalog.js'
import { queryPath } from '../../services/catalogApi.js'

const suggestions = ['Arabian', 'Andalusian', 'Norwegian Fjord Horse']

export function GlobalSearch({ onMenu, onClose }) {
  const [value, setValue] = useState('')
  const query = directoryTerm(value)
  const { data, loading, error, retry } = useBreedSearch(query)
  const navigate = useNavigate()
  const viewAll = queryPath('/breeds', { q: query })

  function moveThroughResults(event) {
    if (!['ArrowDown', 'ArrowUp'].includes(event.key) || event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey) return
    const input = event.currentTarget.querySelector('input')
    const links = [...event.currentTarget.querySelectorAll('.search-result')]
    const index = links.indexOf(event.target)
    if (!links.length || (event.target !== input && index === -1)) return
    event.preventDefault()
    const next = event.key === 'ArrowDown' ? index + 1 : index === -1 ? links.length - 1 : index - 1
    const target = links[next] ?? input
    target.focus()
  }

  return <div className="search-panel" onKeyDown={moveThroughResults}>
    <div className="search-panel-header">
      <h2 id="site-dialog-title">Search the encyclopedia</h2>
      <div className="search-panel-actions">
        <button className="button-icon search-menu-toggle" type="button" onClick={onMenu} aria-label="Open menu">
          <Menu size={20} aria-hidden="true" />
        </button>
        <button className="button-icon" type="button" onClick={onClose} aria-label="Close search">
          <X size={21} aria-hidden="true" />
        </button>
      </div>
    </div>
    <form className="header-search" role="search" onSubmit={event => {
      event.preventDefault()
      navigate(viewAll)
    }}>
      <label htmlFor="nav-search">Find a breed</label>
      <div className="search-field">
        <Search size={19} aria-hidden="true" />
        <input id="nav-search" data-dialog-focus className="form-control" type="search" value={value}
          onChange={event => setValue(event.target.value)} placeholder="Name or alias"
          maxLength={directoryTermLimit} autoComplete="off" />
      </div>
      <button className="button button-primary" type="submit">Search</button>
    </form>
    {!query ? <div className="search-suggestions">
      <p>Try a breed name</p>
      <ul>{suggestions.map(name => <li key={name}>
        <button type="button" onClick={() => setValue(name)}>{name}</button>
      </li>)}</ul>
    </div> : <div className="search-feedback">
      <p className="search-status" role="status" aria-atomic="true">
        {loading && 'Searching breeds…'}
        {error && 'Breed search is temporarily unavailable.'}
        {data?.total === 0 && 'No matching breeds. Try another name or spelling.'}
        {data?.total > 0 && `${data.total} ${data.total === 1 ? 'breed' : 'breeds'} found${data.total > data.items.length ? ` · Showing ${data.items.length}` : ''}`}
      </p>
      {error && <button className="button button-secondary" type="button" onClick={event => {
        event.currentTarget.closest('.search-panel').querySelector('input').focus()
        retry()
      }}>Try again</button>}
      {data?.items.length > 0 && <ul className="search-results" aria-label="Matching breeds">
        {data.items.map(breed => <li key={breed.slug}>
          <Link to={'/breeds/' + encodeURIComponent(breed.slug)} className="search-result">
            <span><strong>{breed.name}</strong>{breed.originCountry && <small>{breed.originCountry}</small>}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </li>)}
      </ul>}
    </div>}
    <div className="search-panel-footer">
      <Link to={viewAll}>{query ? 'View all results' : 'Browse all breeds'} <ArrowRight size={17} aria-hidden="true" /></Link>
    </div>
  </div>
}
