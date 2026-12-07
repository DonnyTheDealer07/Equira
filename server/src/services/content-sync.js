import { isDeepStrictEqual } from 'node:util'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import mongoose, { mongo } from 'mongoose'
import { articles, breeds, coatColours, facts, historyEvents, media, photoKey } from '@equira/shared'
import { validSource } from '@equira/shared/research'
import { projectPath } from '../config/env.js'
import { ArticleModel, BreedModel, CoatModel, FactModel, HistoryModel, MediaModel } from '../models/index.js'

function present(value) {
  return value != null && (typeof value !== 'string' || value.trim() !== '') && (!Array.isArray(value) || value.length > 0)
}

function mergeBy(prior = [], local = [], key, combine = (_, item) => item) {
  const items = new Map(prior.map(item => [key(item), item]))
  for (const item of local) {
    const previous = items.get(key(item))
    items.set(key(item), previous ? combine(previous, item) : item)
  }
  return [...items.values()]
}

const mergeSources = (prior, local) => mergeBy(prior, local, item => item.url, old => old)
const mergeReview = (prior, local) => prior.checkedOn > local.checkedOn ? prior : local
const mergePhoto = (prior, local) => ({
  ...local, ...prior,
  ...(local.externalUrl && {
    externalUrl: local.externalUrl, width: local.width, height: local.height,
    variants: mergeBy(prior.variants, local.variants, variant => String(variant.width)),
    evidence: mergeSources(prior.evidence ?? [], local.evidence ?? []),
  }),
})

function mergeImages(prior = [], local) {
  const images = [...prior]
  for (const photo of local) {
    const key = photoKey(photo)
    const index = images.findIndex(existing => photoKey(existing) === key || existing.sourceUrl === photo.sourceUrl)
    if (index < 0) {
      images.push(photo)
      continue
    }
    const existing = images[index]
    if (existing.sourceSha1 && photo.sourceSha1 && existing.sourceSha1 !== photo.sourceSha1) {
      throw new Error('Catalog validation failed. Conflicting image identity in a document.')
    }
    images[index] = mergePhoto(existing, photo)
  }
  return images
}

function fieldsToSync(local, prior) {
  const updates = {}
  for (const [field, value] of Object.entries(local)) {
    if (field === 'slug' || field === '_id' || field === '__v' || !present(value)) continue
    const old = prior[field]
    let next = value
    switch (field) {
      case 'sources':
        next = mergeSources(old, value)
        break
      case 'images':
        next = mergeImages(old, value)
        break
      case 'alternativeNames':
      case 'relatedBreeds':
      case 'interestingFacts':
        next = [...new Set([...(old ?? []), ...value])]
        break
      case 'lastReviewed':
        next = old > value ? old : value
        break
      case 'measurements':
      case 'research':
        next = mergeBy(old, value, item => item.id, mergeReview)
        break
      case 'heightObservations':
      case 'weightObservations':
        next = { ...old, ...value }
        break
      case 'documentation':
        next = {
          ...old, ...value,
          national: old?.national && (!value.national || old.national.checkedOn > value.national.checkedOn) ? old.national : value.national,
          topics: mergeBy(old?.topics, value.topics, item => item.title, (previous, topic) => ({
            ...previous, ...topic, sources: mergeSources(previous.sources, topic.sources),
          })),
        }
        break
    }
    if (!isDeepStrictEqual(old, next)) updates[field] = next
  }
  return updates
}

function uniqueIndex(rows, getKey, name) {
  const byKey = new Map()
  for (const row of rows) {
    const key = getKey(row)
    if (!key || byKey.has(key)) throw new Error('Catalog validation failed. Missing or duplicate key in ' + name + '.')
    byKey.set(key, row)
  }
  return byKey
}

async function planCollection(model, local, isMedia = false) {
  const collection = mongoose.connection.db.collection(model.collection.name)
  const keyFor = (row) => isMedia ? photoKey(row) : row.slug
  const locals = uniqueIndex(local, keyFor, 'local ' + collection.collectionName)
  const saved = await collection.find().toArray()
  const atlas = uniqueIndex(saved, keyFor, 'Atlas ' + collection.collectionName)
  const atlasBySource = isMedia ? uniqueIndex(saved, row => row.sourceUrl, 'Atlas photo sources') : new Map()
  const matched = new Set()
  const changes = []
  for (const [key, entry] of locals) {
    const prior = atlas.get(key) ?? atlasBySource.get(entry.sourceUrl)
    const selector = isMedia ? { sourceUrl: prior?.sourceUrl ?? entry.sourceUrl } : { slug: key }
    if (prior) {
      const atlasKey = keyFor(prior)
      if (matched.has(atlasKey) || (isMedia && (prior.associatedBreed !== entry.associatedBreed ||
        (prior.sourceSha1 && entry.sourceSha1 && prior.sourceSha1 !== entry.sourceSha1)))) {
        throw new Error('Catalog validation failed. Conflicting Atlas media identity.')
      }
      matched.add(atlasKey)
    }
    const next = isMedia && prior ? mergePhoto(prior, entry) : entry
    const set = prior ? fieldsToSync(next, prior) : entry
    if (Object.keys(set).length) changes.push({ key, selector, prior, set })
  }
  return { collection, changes, unchanged: local.length - changes.length, atlasOnly: [...atlas.keys()].filter(key => !matched.has(key)) }
}

async function validateCatalog(groups) {
  const slugs = uniqueIndex(breeds, record => record.slug, 'local breed slugs')
  const photos = uniqueIndex(media, photoKey, 'local media')
  uniqueIndex(media, photo => photo.sourceUrl, 'local photo sources')
  for (const [model, rows] of groups) {
    for (const row of rows) {
      const locations = [...(row.relatedBreeds ?? []), ...(row.associatedBreed ? [row.associatedBreed] : [])]
      if (locations.some(slug => !slugs.has(slug)) || (row.sources ?? []).some((source) => !validSource(source)) ||
          (row.images ?? []).some((photo) => !photos.has(photoKey(photo)))) {
        throw new Error('Catalog validation failed for ' + (row.slug ?? row.title) + '.')
      }
      try {
        await new model(row).validate()
      } catch {
        throw new Error('Catalog schema validation failed for ' + (row.slug ?? row.title) + '.')
      }
    }
  }
}

export async function syncCatalog(apply, check) {
  const groups = [
    [MediaModel, media], [BreedModel, breeds], [ArticleModel, articles], [HistoryModel, historyEvents], [CoatModel, coatColours], [FactModel, facts],
  ]
  await validateCatalog(groups)
  const plans = await Promise.all(groups.map(([model, items]) => planCollection(model, items, model === MediaModel)))
  for (const { collection, changes, unchanged, atlasOnly } of plans) {
    const inserts = changes.filter(change => !change.prior).length
    console.log(collection.collectionName + ' | update ' + (changes.length - inserts) + ' | insert ' + inserts +
      ' | unchanged ' + unchanged + ' | Atlas-only ' + atlasOnly.length)
  }
  const total = plans.reduce((count, plan) => count + plan.changes.length, 0)
  if (!total) return
  const directory = join(projectPath, '.media-work')
  await mkdir(directory, { recursive: true })
  if (!apply) {
    const drift = plans.map(({ collection, changes, atlasOnly }) => ({
      collection: collection.collectionName, atlasOnly,
      changes: changes.map(({ key, prior, set }) => ({ key, action: prior ? 'update' : 'insert', fields: Object.keys(set) })),
    }))
    await writeFile(join(directory, 'content-sync-plan.json'), JSON.stringify(drift, null, 2) + '\n')
    if (check) throw new Error('Atlas content differs from the validated catalog. See .media-work/content-sync-plan.json.')
    return
  }
  const stamp = new Date().toISOString().replace(/[:.]/g, '-')
  const backup = join(directory, 'content-sync-backup-' + stamp + '.json')
  await writeFile(backup, mongo.BSON.EJSON.stringify(plans.filter(plan => plan.changes.length).map(({ collection, changes }) => ({
    collection: collection.collectionName,
    records: changes.map(({ selector, prior }) => ({ selector, before: prior ?? null })),
  })), { relaxed: false }), { flag: 'wx', mode: 0o600, flush: true })
  console.log('Backup saved to .media-work/content-sync-backup-' + stamp + '.json')
  for (const { collection, changes } of plans) {
    if (!changes.length) continue
    const result = await collection.bulkWrite(changes.map(({ selector, prior, set }) => ({
      updateOne: prior
        ? {
          filter: { _id: prior._id, $and: Object.keys(set).map(field => Object.hasOwn(prior, field)
            ? { [field]: { $eq: prior[field], $exists: true } } : { [field]: { $exists: false } }) },
          update: { $set: set },
        }
        : { filter: selector, update: { $setOnInsert: set }, upsert: true },
    })), { ordered: false })
    console.log(collection.collectionName + ' | modified ' + result.modifiedCount + ' | inserted ' + result.upsertedCount)
    if (result.modifiedCount + result.upsertedCount < changes.length) {
      throw new Error('Atlas changed during synchronization. Review the backup and rerun content sync.')
    }
  }
}
