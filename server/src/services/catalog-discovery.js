import { directoryGroups, directoryPageSize, directoryTerm } from '@equira/shared/directory'
import { formatMeasurement, heightIntervals, measurementRecords } from '@equira/shared/measurements'

export const discoveryFields = 'name slug alternativeNames originCountry breedType coatColours'
export const discoveryHeights = 'heightRange heightObservations ' +
  'measurements.dimension measurements.kind measurements.basis measurements.unit measurements.min measurements.max measurements.value'
const collator = new Intl.Collator('en', { sensitivity: 'base', numeric: true })
const byName = (a, b) => collator.compare(a.name, b.name) || collator.compare(a.slug, b.slug)
const dash = /[‐‑‒–—−]/gu
const fold = value => directoryTerm(value).normalize('NFD').replace(/\p{M}/gu, '').replace(dash, '-').toLowerCase()

function relevance(breed, query) {
  if (!query) return 0
  const name = fold(breed.name)
  const aliases = (breed.alternativeNames ?? []).map(fold)
  const origins = originLabels(breed).map(fold)
  if (name === query) return 0
  if (aliases.includes(query)) return 1
  if (name.startsWith(query)) return 2
  if (aliases.some(alias => alias.startsWith(query))) return 3
  if (name.includes(query)) return 4
  if (aliases.some(alias => alias.includes(query))) return 5
  if (origins.includes(query)) return 6
  if (origins.some(origin => origin.includes(query))) return 7
  return Infinity
}

function originLabels({ originCountry }) {
  if (!originCountry) return []
  const parts = originCountry.split(' / ')
  return parts.length > 1 ? [originCountry, ...parts] : parts
}

function optionSets(breed) {
  return { origin: originLabels(breed), type: breed.breedType ? [breed.breedType] : [], coat: [...new Set(breed.coatColours ?? [])] }
}

function orderRows(sort) {
  if (sort === 'za') return (a, b) => byName(b.breed, a.breed)
  if (sort === 'origin') return (a, b) => collator.compare(a.breed.originCountry ?? '', b.breed.originCountry ?? '') || byName(a.breed, b.breed)
  if (sort === 'height-asc' || sort === 'height-desc') {
    const direction = sort === 'height-asc' ? 1 : -1
    return (a, b) => Number(!Number.isFinite(a.low)) - Number(!Number.isFinite(b.low)) ||
      direction * (a.low - b.low) || byName(a.breed, b.breed)
  }
  if (sort === 'relevance') return (a, b) => a.rank - b.rank || byName(a.breed, b.breed)
  return (a, b) => byName(a.breed, b.breed)
}

export function discoverBreeds(breeds, query) {
  const needle = fold(query.q ?? '')
  const sort = query.sort ?? (needle ? 'relevance' : 'az')
  const heightOrder = sort.startsWith('height-')
  const min = Math.max(query.height ?? 0, query.minHeight ?? 0) * 4
  const max = Math.min(query.height ?? Infinity, query.maxHeight ?? Infinity) * 4
  const filteringHeight = min > 0 || max < Infinity
  const withFacets = query.fields === 'card'
  const counts = new Map(directoryGroups.map(({ key }) => [key, new Map()]))
  const matched = []
  for (const breed of breeds) {
    const values = optionSets(breed)
    if (withFacets) for (const [key, labels] of Object.entries(values)) {
      const group = counts.get(key)
      for (const label of labels) if (!group.has(label)) group.set(label, 0)
    }
    const rank = relevance(breed, needle)
    if (!Number.isFinite(rank)) continue
    const heights = filteringHeight || heightOrder ? heightIntervals(breed) : []
    if (filteringHeight && !heights.some(([start, end]) => start <= max && end >= min)) continue
    const rejected = directoryGroups.filter(({ key }) => query[key]?.length &&
      !values[key].some(label => query[key].includes(label)))
    if (!rejected.length) matched.push({ breed, rank, low: Math.min(...heights.map(([start]) => start)) })
    if (withFacets) for (const { key } of directoryGroups) {
      if (rejected.some(group => group.key !== key)) continue
      const group = counts.get(key)
      for (const label of values[key]) group.set(label, group.get(label) + 1)
    }
  }
  const total = matched.length
  const limit = query.limit ?? directoryPageSize
  const pages = Math.ceil(total / limit)
  const requested = query.page ?? 1
  const page = withFacets ? Math.min(requested, pages || 1) : requested
  const start = (page - 1) * limit
  const result = { items: matched.sort(orderRows(sort)).slice(start, start + limit).map(row => row.breed), total, page, limit, pages }
  if (withFacets) {
    result.catalogTotal = breeds.length
    result.facets = Object.fromEntries(directoryGroups.map(({ key, options }) => [options, [...counts.get(key)]
      .sort(([a], [b]) => collator.compare(a, b)).map(([value, count]) => ({ value, count }))]))
  }
  return result
}

export function directoryCard(breed, images) {
  const { slug, name, originCountry, breedType } = breed
  const height = measurementRecords(breed, 'height').find(record => record.basis !== 'model' &&
    ['range', 'typical', 'average'].includes(record.kind))
  return { slug, name, originCountry, breedType, images: images.slice(0, 1),
    ...(height ? { height: formatMeasurement(height).secondary } : {}) }
}
