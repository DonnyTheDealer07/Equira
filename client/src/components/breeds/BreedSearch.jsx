import { useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { directoryTerm, directoryTermLimit } from '@equira/shared/directory'

export function BreedSearch({ query, onSearch }) {
  const [edit, setEdit] = useState({ query, value: query })
  const draft = edit.query === query ? edit.value : query
  const input = useRef(null)

  function clear() {
    setEdit({ query, value: '' })
    onSearch('')
    input.current.focus()
  }

  return <form className="directory-search" role="search" aria-label="Breed Library" onSubmit={event => {
    event.preventDefault()
    const value = directoryTerm(input.current.value)
    setEdit({ query, value })
    onSearch(value)
  }}>
    <label className="visually-hidden" htmlFor="breed-search">Search breeds by name</label>
    <div className="directory-search-field">
      <Search size={20} aria-hidden="true" />
      <input id="breed-search" ref={input} className="form-control" type="search" placeholder="Name, alias or origin"
        value={draft} maxLength={directoryTermLimit} autoComplete="off" onChange={event => {
          const value = event.target.value
          setEdit({ query, value })
          if (!value && query) onSearch('')
        }} />
      {draft && <button type="button" className="button-icon directory-search-clear" aria-label="Clear search"
        onClick={clear}><X size={17} aria-hidden="true" /></button>}
    </div>
    <button className="button button-primary" type="submit">Search</button>
  </form>
}
