import { articles, coatColours, facts, historyEvents, photoKey } from '@equira/shared'
import { ArticleModel, BreedModel, CoatModel, FactModel, HistoryModel, MediaModel } from '../models/index.js'

const localIndex = 'media_local_path_unique'
export async function ensureMediaIndexes() {
  const collection = MediaModel.collection
  await collection.createIndex({ localPath: 1 }, { name: localIndex, sparse: true, unique: true })
  const legacy = (await collection.indexes()).find(index =>
    index.name === 'localPath_1' && index.unique && !index.sparse && index.key.localPath === 1 && Object.keys(index.key).length === 1)
  if (legacy) await collection.dropIndex('localPath_1')
  await MediaModel.createIndexes()
}

export function mediaSelector(photo) {
  if (photo.sourceSha1) return { sourceSha1: photo.sourceSha1 }
  if (photo.localPath) return { localPath: photo.localPath }
  return { sourceUrl: photo.sourceUrl }
}

const stagedPath = (photo) => photo.sourceSha1 && photo.associatedBreed
  ? `/images/breeds/${photo.associatedBreed}/${photo.sourceSha1.slice(0,12)}.webp` : undefined

export async function syncPhoto(photo) {
  if (photo.associatedBreed && !await BreedModel.exists({ slug: photo.associatedBreed })) {
    throw new Error('Associated breed is absent from Atlas.')
  }
  const selector = mediaSelector(photo)
  const existing = await MediaModel.findOne({ $or: [selector, { sourceUrl: photo.sourceUrl }] }).select('-_id -__v').lean()
  if (existing && (existing.associatedBreed !== photo.associatedBreed || existing.sourceSha1 && photo.sourceSha1 && existing.sourceSha1 !== photo.sourceSha1)) {
    throw new Error('This source already belongs to another photo or breed.')
  }
  const updateExisting = photo.externalUrl ? {
    externalUrl: photo.externalUrl, variants: photo.variants, width: photo.width, height: photo.height,
    attribution: photo.attribution, evidence: photo.evidence, sourceSha1: photo.sourceSha1,
  } : {}
  const storedPhoto = { ...photo, ...existing, ...updateExisting }
  const retiredPath = photo.externalUrl ? stagedPath(photo) : undefined
  const oldLocal = retiredPath && existing?.localPath === retiredPath
  if (oldLocal) {
    delete storedPhoto.localPath
    delete storedPhoto.optimizedBytes
  }

  const actualSelector = existing ? { sourceUrl: existing.sourceUrl } : selector
  if (existing && photo.externalUrl) {
    await MediaModel.updateOne(actualSelector, {
      $set: updateExisting, ...(oldLocal ? { $unset: { localPath: '', optimizedBytes: '' } } : {}),
    })
  } else if (!existing) {
    await MediaModel.updateOne(actualSelector, { $setOnInsert: storedPhoto }, { upsert: true })
  }

  // Write the asset first. Reruns repair interrupted updates to embedded references.
  const same = { $or: [
    { sourceUrl: storedPhoto.sourceUrl },
    ...(storedPhoto.sourceSha1 ? [{ sourceSha1: storedPhoto.sourceSha1 }] : []),
  ] }
  const missing = { images: { $not: { $elemMatch: same } } }
  const used = (entries) => ({
    slug: { $in: entries.filter(entry => entry.images?.some(image => photoKey(image) === photoKey(photo))).map(entry => entry.slug) },
  })
  const breed = { slug: photo.associatedBreed }
  const article = used(articles)
  const coat = used(coatColours)
  const fact = used(facts)
  const history = used(historyEvents)
  const append = { $push: { images: storedPhoto } }
  await Promise.all([
    ...(photo.associatedBreed ? [BreedModel.updateOne({ ...breed, ...missing }, append)] : []),
    ArticleModel.updateMany({ ...article, ...missing }, append),
    CoatModel.updateMany({ ...coat, ...missing }, append),
    FactModel.updateMany({ ...fact, ...missing }, append),
    HistoryModel.updateMany({ ...history, ...missing }, append),
  ])
  if (!photo.externalUrl) return
  const fields = Object.fromEntries(Object.entries(updateExisting).map(([key, value]) => ['images.$[photo].' + key, value]))
  const update = { $set: fields }
  const match = { images: { $elemMatch: same } }
  const options = { arrayFilters: [{ $or: same.$or.map(clause =>
    Object.fromEntries(Object.entries(clause).map(([key,value]) => ['photo.' + key,value]))) }] }
  const collections = [BreedModel.collection, ArticleModel.collection, CoatModel.collection, FactModel.collection, HistoryModel.collection]
  await Promise.all(collections.map(collection => collection.updateMany(match, update, options)))
  if (retiredPath) {
    const obsolete = { $unset: { 'images.$[staged].localPath': '', 'images.$[staged].optimizedBytes': '' } }
    const staged = { arrayFilters: [{ 'staged.sourceSha1': photo.sourceSha1, 'staged.localPath': retiredPath }] }
    await Promise.all(collections.map(collection => collection.updateMany({ 'images.localPath': retiredPath }, obsolete, staged)))
  }
}
