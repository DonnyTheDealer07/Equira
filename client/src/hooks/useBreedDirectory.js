import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { directoryGroups, directorySelectionLimit, directoryTerm } from '@equira/shared/directory'
import { parseHands } from '@equira/shared/measurements'
import { directoryApiQuery, heightKeys, readBreedQuery, writeBreedQuery } from '../utils/breedQuery.js'
import { useDirectoryBreeds } from './useCatalog.js'

const emptyFilters = { origin: [], type: [], coat: [], height: '', minHeight: '', maxHeight: '' }

export function useBreedDirectory() {
  const [params, setParams] = useSearchParams()
  const query = readBreedQuery(params)
  const result = useDirectoryBreeds(directoryApiQuery(query))
  const resolved = result.data ?? result.previousData
  const canonical = writeBreedQuery({ ...query, page: result.data?.page ?? query.page }).toString()

  useEffect(() => {
    if (params.toString() !== canonical) setParams(canonical, { replace: true })
  }, [params, canonical, setParams])

  function update(patch, resetPage = true) {
    const current = new URLSearchParams(window.location.search)
    const next = { ...readBreedQuery(current), ...(resetPage ? { page: 1 } : {}), ...patch }
    const search = writeBreedQuery(next)
    if (search.toString() !== current.toString()) setParams(search)
  }

  function toggle(key, value) {
    if (!value) return
    const values = readBreedQuery(new URLSearchParams(window.location.search))[key]
    if (values.includes(value)) update({ [key]: values.filter(entry => entry !== value) })
    else if (values.length < directorySelectionLimit) update({ [key]: [...values, value] })
  }

  function setHeight(key, value) {
    if (key === 'height') return update({ height: value, minHeight: '', maxHeight: '' })
    const current = readBreedQuery(new URLSearchParams(window.location.search))
    const other = key === 'minHeight' ? 'maxHeight' : 'minHeight'
    const a = parseHands(value)
    const b = parseHands(current[other])
    const crosses = key === 'minHeight' ? a > b : a < b
    update({ height: '', [key]: value, ...(crosses ? { [other]: '' } : {}) })
  }

  function search(value) {
    const q = directoryTerm(value)
    if (q === query.q) return
    update({ q, sort: q ? 'relevance' : 'az' })
  }

  function clearFilters(clearSearch = false) {
    update(clearSearch ? { ...emptyFilters, q: '', sort: 'az' } : emptyFilters)
  }

  const chips = [
    ...directoryGroups.flatMap(({ key, label, options }) => query[key]
      .filter(value => !resolved?.facets || resolved.facets[options].some(option => option.value === value))
      .map(value => ({ key: key + ':' + value, label, value, remove: () => toggle(key, value) }))),
    ...heightKeys.filter(key => query[key]).map(key => ({
      key, label: { height: 'Height', minHeight: 'Min. height', maxHeight: 'Max. height' }[key],
      value: query[key] + ' hh', remove: () => setHeight(key, ''),
    })),
  ]

  return { query, result, resolved, chips, update, toggle, setHeight, search, clearFilters }
}
