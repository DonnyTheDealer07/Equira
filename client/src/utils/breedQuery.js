import { directoryGroups, directorySelectionLimit, directorySorts, directoryTerm } from '@equira/shared/directory'
import { parseHands } from '@equira/shared/measurements'

export const heightKeys = ['height', 'minHeight', 'maxHeight']
const sortValues = new Set(directorySorts.map(sort => sort.value))
const heightValue = value => parseHands(value ?? '') === undefined ? '' : value.includes('.') ? value : value + '.0'

export function readBreedQuery(params) {
  const q = directoryTerm(params.get('q') ?? '')
  const rawPage = params.get('page') ?? ''
  const sort = params.get('sort')
  const groups = Object.fromEntries(directoryGroups.map(({ key }) => [key,
    [...new Set(params.getAll(key).map(directoryTerm).filter(Boolean))].sort().slice(0, directorySelectionLimit)]))
  const height = heightValue(params.get('height'))
  const minHeight = height ? '' : heightValue(params.get('minHeight'))
  const bound = height ? '' : heightValue(params.get('maxHeight'))
  const maxHeight = parseHands(bound) < parseHands(minHeight) ? '' : bound
  return {
    q, ...groups, height, minHeight, maxHeight,
    sort: sortValues.has(sort) && (q || sort !== 'relevance') ? sort : q ? 'relevance' : 'az',
    page: /^\d+$/.test(rawPage) ? Math.max(1, Math.min(10000, Number(rawPage))) : 1,
    view: params.get('view') === 'list' ? 'list' : 'grid',
  }
}

export function writeBreedQuery(query) {
  const params = new URLSearchParams()
  if (query.q) params.set('q', query.q)
  for (const { key } of directoryGroups) for (const value of [...query[key]].sort()) params.append(key, value)
  for (const key of heightKeys) if (query[key]) params.set(key, query[key])
  if (query.sort !== (query.q ? 'relevance' : 'az')) params.set('sort', query.sort)
  if (query.page > 1) params.set('page', String(query.page))
  if (query.view === 'list') params.set('view', 'list')
  return params
}

export function directoryApiQuery(query) {
  const { q, origin, type, coat, sort, page } = query
  return { q, origin, type, coat, sort, page, ...Object.fromEntries(heightKeys.map(key => [key, parseHands(query[key])])) }
}
