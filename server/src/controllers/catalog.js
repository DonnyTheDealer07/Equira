import { z } from 'zod'
import { directorySelectionLimit, directorySorts, directoryTerm, directoryTermLimit } from '@equira/shared/directory'
import * as catalog from '../services/catalog.js'

const number = z.string().trim().regex(/^\d+(\.\d+)?$/).pipe(z.coerce.number())
const integer = (max) => number.pipe(z.number().int().min(1).max(max))
const term = z.string().trim().min(1).max(85)
const slug = z.string().max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
const params = z.object({ slug })
const label = z.string().trim().min(1).max(directoryTermLimit).transform(directoryTerm)
const selections = z.union([label, z.array(label).min(1).max(directorySelectionLimit)])
  .transform(values => [...new Set(typeof values === 'string' ? [values] : values)])
const hands = number.pipe(z.number().min(1).max(25).multipleOf(.25))
const breedQuery = z.object({
  q: z.string().max(directoryTermLimit).transform(directoryTerm).optional(),
  origin: selections.optional(), type: selections.optional(), coat: selections.optional(),
  height: hands.optional(), minHeight: hands.optional(), maxHeight: hands.optional(),
  sort: z.enum(directorySorts.map(sort => sort.value)).optional(),
  fields: z.enum(['card', 'suggestion']).optional(),
  page: integer(10000).optional(), limit: integer(200).optional(),
}).strict().refine(query => (query.minHeight ?? 0) <= (query.maxHeight ?? 25), 'Height bounds are out of order.')
const categoryQuery = z.object({ category: term.optional() }).strict()
const randomQuery = categoryQuery.extend({ exclude: slug.optional() })

const endpoint = (read) => async (req, res) => {
  res.json({ data: await read(req), mode: catalog.dataMode() })
}
export const health = (_req, res) => {
  const mode = catalog.dataMode()
  res.status(mode === 'unavailable' ? 503 : 200).json({ data: { status: mode === 'unavailable' ? 'unavailable' : 'ok' }, mode })
}
export const home = endpoint(catalog.home)
export const facets = endpoint(catalog.facets)
export const breedOptions = endpoint(catalog.breedOptions)
export const breedLookup = endpoint(req => {
  const query = z.object({ slugs: z.string().max(302).transform(value => value.split(',')).pipe(z.array(slug).max(3)).optional() }).strict()
  return catalog.lookupBreeds(query.parse(req.query).slugs ?? [])
})
export const breeds = endpoint(req => catalog.listBreeds(breedQuery.parse(req.query)))
export const breed = endpoint(req => catalog.getBreed(params.parse(req.params).slug))
export const facts = endpoint(req => catalog.listFacts(categoryQuery.parse(req.query).category))
export const randomFact = endpoint(req => {
  const { category, exclude } = randomQuery.parse(req.query)
  return catalog.randomFact(category, exclude)
})
export const articles = endpoint(req => catalog.listArticles(categoryQuery.parse(req.query).category))
export const article = endpoint(req => catalog.article(params.parse(req.params).slug))
export const history = endpoint(catalog.timeline)
export const colours = endpoint(catalog.colours)
export const photos = endpoint(catalog.photos)
