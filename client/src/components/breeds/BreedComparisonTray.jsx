import { GitCompareArrows, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { comparisonLimit } from '../../hooks/useBreedComparison.js'

export function BreedComparisonTray({ selected, toggle, clear, restoreFocus }) {
  const count = selected.length
  return <>
    <p className="visually-hidden" role="status">{count} of {comparisonLimit} breeds selected for comparison.
      {count === comparisonLimit && ' Remove a breed to add another.'}</p>
    {count > 0 && <section className="directory-compare-tray" aria-label="Selected breeds">
      <div>
        <h3><GitCompareArrows size={18} aria-hidden="true" /> Compare breeds <span>{count}/{comparisonLimit}</span></h3>
        <ul>{selected.map(breed => <li key={breed.slug}>
          <button type="button" aria-label={'Remove ' + breed.name + ' from comparison'} onClick={event => {
            const item = event.currentTarget.parentElement
            const neighbor = item.nextElementSibling ?? item.previousElementSibling
            if (neighbor) neighbor.querySelector('button').focus()
            else restoreFocus()
            toggle(breed)
          }}>
            {breed.name}<X size={14} aria-hidden="true" />
          </button>
        </li>)}</ul>
      </div>
      <div className="directory-tray-actions">
        <button className="button button-text" type="button" onClick={() => { restoreFocus(); clear() }}>Clear selection</button>
        {count > 1 ? <Link className="button button-primary" to={'/compare?breeds=' + selected.map(breed => breed.slug).join(',')}>
          Compare breeds
        </Link> : <span className="directory-tray-hint">Select one more breed</span>}
      </div>
    </section>}
  </>
}
