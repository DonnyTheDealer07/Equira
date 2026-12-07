import { useSearchParams } from 'react-router-dom'
import { ChevronDown, GitCompareArrows } from 'lucide-react'
import { EmptyState, Loading, Problem } from '../components/ui/CatalogStatus.jsx'
import { PageIntro } from '../components/ui/PageIntro.jsx'
import { ComparisonTable } from '../components/compare/ComparisonTable.jsx'
import { useBreedLookup, useBreedOptions } from '../hooks/useCatalog.js'
import { useSeo } from '../hooks/useSeo.js'

function readSelections(params, available) {
  const seen = new Set()
  return (params.get('breeds') ?? '').split(',').slice(0, 3).map(slug => {
    if (!available.has(slug) || seen.has(slug)) return ''
    seen.add(slug)
    return slug
  })
}
export default function Compare() {
  const [params, setParams] = useSearchParams()
  const result = useBreedOptions()
  const available = result.data ?? []
  const availableSlugs = new Set(available.map(breed => breed.slug))
  const selections = readSelections(params, availableSlugs)
  const selected = selections.filter(Boolean)
  const lookup = useBreedLookup(selected)
  const current = lookup.data ?? []
  useSeo('Compare Breeds','Compare up to three horse breeds by origin, height, coat colours and more.')
  function select(index, value) {
    const latest = readSelections(new URLSearchParams(window.location.search), availableSlugs)
    const copy = Array.from({ length: 3 }, (_, n) => latest[n] ?? '')
    copy[index] = value
    while (copy.length && !copy[copy.length - 1]) copy.pop()
    setParams(copy.length ? { breeds: copy.join(',') } : {})
  }
  return <><PageIntro tag="The breed library" title="Compare Breeds" summary="Place up to three breeds side by side and see how their origins, characteristics and uses differ." />
    <section className="wrap wrap--wide section">
      {result.loading && <Loading />}{result.error && <Problem error={result.error} retry={result.retry} />}
      {result.data && <><div className="compare-pickers">{[0, 1, 2].map(index => <label className="filter-field" key={index}>
        Breed {index + 1}
        <span className="select-wrap">
          <select className="form-control" aria-label={`Breed ${index + 1}`} value={selections[index] ?? ''} onChange={event => select(index, event.target.value)}>
            <option value="">Choose a breed</option>
            {available.map(breed => <option key={breed.slug} value={breed.slug} disabled={selections.includes(breed.slug) && selections[index] !== breed.slug}>{breed.name}</option>)}
          </select>
          <ChevronDown size={15} aria-hidden="true" />
        </span>
      </label>)}</div>
      {selected.length > 0 && lookup.loading ? <Loading /> : lookup.error ? <Problem error={lookup.error} retry={lookup.retry} /> :
        current.length ? <ComparisonTable breeds={current} /> :
          <EmptyState title="Start with a breed." description="Choose from the menus above to see a comparison." icon={<GitCompareArrows size={26} aria-hidden="true" />} />}</>}
    </section>
  </>
}
