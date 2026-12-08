import mongoose from 'mongoose'
import {
  archiveIllustrations, articles, breeds, coatColours, dayNumber, facts, historyEvents, media, supplementalPhotos, verifiedMedia,
} from '@equira/shared'
import { directoryCard, discoverBreeds, discoveryFields, discoveryHeights } from './catalog-discovery.js'
import { appendPhotographs } from '@equira/shared/photos'
import { preview } from '../config/env.js'
import { ArticleModel, BreedModel, CoatModel, FactModel, HistoryModel, MediaModel } from '../models/index.js'
import { withProfileResearch } from './profile-research.js'

export class ApiError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}
export const dataMode = () => preview ? 'preview' : mongoose.connection.readyState === 1 ? 'mongodb' : 'unavailable'
export function assertReady() {
  if (dataMode() === 'unavailable') throw new ApiError(503, 'The catalog is temporarily unavailable. Check the database connection.')
}
const fields = '-_id -__v'
const alphabet = (a, b) => a < b ? -1 : a > b ? 1 : 0
function withBreedDefaults(breed) {
  const documentation = breed.documentation
  const national = documentation?.national
  const images = breed.images ?? []
  return {
    ...breed,
    alternativeNames: breed.alternativeNames ?? [], coatColours: breed.coatColours ?? [], markings: breed.markings ?? [],
    commonUses: breed.commonUses ?? [], interestingFacts: breed.interestingFacts ?? [],
    images: preview ? images : appendPhotographs(images, supplementalPhotos(breed.slug)),
    relatedBreeds: breed.relatedBreeds ?? [], sources: breed.sources ?? [],
    research: breed.research ?? undefined,
    documentation: documentation && {
      ...documentation,
      national: national ? { ...national, programmes: national.programmes ?? [] } : null,
      topics: documentation.topics ?? [],
    },
  }
}
export async function listBreeds(query) {
  assertReady()
  const needsHeight = query.height !== undefined || query.minHeight !== undefined ||
    query.maxHeight !== undefined || query.sort?.startsWith('height-')
  const candidates = preview ? breeds
    : await BreedModel.find().select(discoveryFields + (needsHeight ? ' ' + discoveryHeights : '') + ' -_id').lean()
  const result = discoverBreeds(candidates, query)
  if (query.fields === 'suggestion') {
    return { ...result, items: result.items.map(({ slug, name, originCountry }) => ({ slug, name, originCountry })) }
  }
  if (!result.items.length) return result
  const slugs = result.items.map(breed => breed.slug)
  if (query.fields === 'card') {
    const cardFields = 'slug images -_id' + (needsHeight ? '' : ' ' + discoveryHeights)
    const rows = preview ? result.items
      : await BreedModel.find({ slug: { $in: slugs } }).select(cardFields).slice('images', 1).lean()
    const visible = new Map(rows.map(row => [row.slug, row]))
    return { ...result, items: result.items.map(breed => {
      const row = visible.get(breed.slug)
      const images = row?.images ?? []
      return directoryCard({ ...breed, ...row }, preview ? images : appendPhotographs(images, supplementalPhotos(breed.slug)))
    }) }
  }
  return { ...result, items: preview ? result.items : await lookupBreeds(slugs, false) }
}

export async function facets() {
  assertReady()
  const distinct = (values) => [...new Set(values)].sort()
  if (preview) return { origins: distinct(breeds.map(b => b.originCountry)), types: distinct(breeds.map(b => b.breedType)), coats: distinct(breeds.flatMap(b => b.coatColours)) }
  const [origins, types, coats] = await Promise.all([BreedModel.distinct('originCountry'), BreedModel.distinct('breedType'), BreedModel.distinct('coatColours')])
  return { origins: origins.sort(), types: types.sort(), coats: coats.sort() }
}

export async function breedOptions() {
  assertReady()
  return preview ? breeds.map(({ name, slug }) => ({ name, slug })).sort((a, b) => alphabet(a.name, b.name)) :
    BreedModel.find().select('name slug -_id').sort({ name: 1, slug: 1 }).lean()
}

export async function lookupBreeds(slugs, includeResearch = true) {
  assertReady()
  const items = preview ? breeds.filter(breed => slugs.includes(breed.slug)) :
    await BreedModel.find({ slug: { $in: slugs } }).select(fields).lean()
  const bySlug = new Map(items.map(item => [item.slug, item]))
  const ordered = [...new Set(slugs)].flatMap(slug => bySlug.get(slug) ?? []).map(withBreedDefaults)
  return includeResearch ? ordered.map(withProfileResearch) : ordered
}

export async function getBreed(slug) {
  assertReady()
  const item = preview ? breeds.find(item => item.slug === slug) : await BreedModel.findOne({ slug }).select(fields).lean()
  if (!item) throw new ApiError(404, 'Breed not found.')
  const illustrations = archiveIllustrations(slug)
  return { ...withProfileResearch(withBreedDefaults(item)), ...(illustrations.length ? { illustrations } : {}) }
}

export async function listFacts(category) {
  assertReady()
  return preview ? facts.filter(item => !category || item.category === category) :
    FactModel.find(category ? { category } : {}).select(fields).sort({ slug: 1 }).lean()
}

export async function randomFact(category, exclude) {
  assertReady()
  const matches = await listFacts(category)
  const options = matches.filter(item => item.slug !== exclude)
  const pool = options.length ? options : matches
  if (!pool.length) throw new ApiError(404, 'No facts match this category.')
  return pool[Math.floor(Math.random() * pool.length)]
}

export async function listArticles(category) {
  assertReady()
  return preview ? articles.filter(item => !category || item.category === category) :
    ArticleModel.find(category ? { category } : {}).select(fields).sort({ title: 1 }).lean()
}

export async function article(slug) {
  assertReady()
  const item = preview ? articles.find(item => slug === item.slug) : await ArticleModel.findOne({ slug }).select(fields).lean()
  if (!item) throw new ApiError(404, 'Article not found.')
  return item
}

export async function timeline() {
  assertReady()
  return preview ? historyEvents : HistoryModel.find().select(fields).sort({ order: 1 }).lean()
}

export async function colours() {
  assertReady()
  return preview ? coatColours : CoatModel.find().select(fields).sort({ order: 1 }).lean()
}

export async function photos() {
  assertReady()
  if (preview) return media
  const rows = await MediaModel.find().select(fields).sort({ title: 1 }).lean()
  return appendPhotographs(rows, verifiedMedia)
}

export async function home() {
  assertReady()
  const editorialPaths = ['/images/editorial/field-dusk.webp', '/images/editorial/field-portrait.webp']
  const [featuredRows, count, entries, editorial] = preview
    ? [breeds.filter(b => b.featured !== undefined).sort((a, b) => a.featured - b.featured), breeds.length, facts, media.filter(image => image.localPath && editorialPaths.includes(image.localPath))]
    : await Promise.all([
      BreedModel.find({ featured: { $exists: true } }).select(fields).sort({ featured: 1 }).lean(),
      BreedModel.countDocuments(), listFacts(),
      MediaModel.find({ localPath: { $in: editorialPaths } }).select(fields).lean(),
    ])
  const day = dayNumber()
  const featured = featuredRows.map(withBreedDefaults)
  const ordered = [...entries].sort((a, b) => alphabet(a.slug, b.slug))
  return { featured, count, daily: featured[day % featured.length] ?? null, fact: ordered[day % ordered.length] ?? null, editorial }
}
