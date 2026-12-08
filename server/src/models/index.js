import { Schema, model } from 'mongoose'
import { measurementBases, measurementKinds, validMeasurement } from '@equira/shared/measurements'
import { auditFields, researchFields, researchStatuses, validReviewDate, validSource } from '@equira/shared/research'

const embedded = { _id: false }
const source = new Schema({
  title: { type: String, required: true }, url: { type: String, required: true }, publisher: String,
  accessedOn: { type: String, validate: validReviewDate },
}, embedded)
const range = new Schema({ min: Number, max: Number, unit: String, mean: Number, kind: String }, embedded)
const reviewedDate = { type: String, required: true, validate: validReviewDate }
const measurement = new Schema({
  id: { type: String, required: true }, dimension: { type: String, required: true, enum: ['height', 'weight'] },
  unit: { type: String, required: true, enum: ['cm', 'hh', 'kg', 'lb'] },
  kind: { type: String, required: true, enum: measurementKinds },
  basis: { type: String, required: true, enum: measurementBases },
  min: Number, max: Number, value: Number, sex: String, scope: String, method: String,
  checkedOn: reviewedDate, source: { type: source, required: true, validate: validSource },
}, embedded)
const researchFinding = new Schema({
  id: { type: String, required: true }, field: { type: String, required: true, enum: researchFields },
  title: { type: String, required: true }, status: { type: String, required: true, enum: researchStatuses },
  text: { type: String, required: true }, checkedOn: reviewedDate,
  sources: { type: [source], validate: items => items.length > 0 && items.every(validSource) &&
    new Set(items.map(item => item.url)).size === items.length },
  auditFields: { type: [{ type: String, enum: auditFields }], default: undefined },
  related: { type: [new Schema({ slug: String, reason: String }, embedded)], default: undefined },
  milestones: { type: [new Schema({ year: Number, text: String }, embedded)], default: undefined },
}, embedded)
const population = new Schema({ year: Number, min: Number, max: Number, method: String, reliability: String }, embedded)
const nationalRecord = new Schema({
  country: String, recordName: String, source, checkedOn: String, classification: String, risk: String,
  population, herdbookYear: Number, programmes: [String], regions: new Schema({ year: Number, names: [String] }, embedded),
}, embedded)
const documentation = new Schema({
  national: nationalRecord, topics: [new Schema({ title: String, text: String, sources: [source] }, embedded)],
}, embedded)
const mediaFields = {
  title: { type: String, required: true }, sourceUrl: { type: String, required: true }, photographer: String,
  license: String, licenseUrl: String, attribution: String, alt: String, localPath: String, width: Number, height: Number,
  associatedBreed: String, cloudinaryPublicId: String, secureUrl: String, widePath: String, wideWidth: Number, position: String,
  cloudinaryWidth: Number, cloudinaryHeight: Number, cloudinaryBytes: Number, sourceSha1: String, optimizedBytes: Number, evidence: [source],
  externalUrl: String, variants: [new Schema({ url: { type: String, required: true }, width: { type: Number, required: true } }, embedded)],
}
const image = new Schema(mediaFields, embedded)
const slug = { type: String, required: true, unique: true }
const name = { type: String, required: true }
const description = { type: String, required: true }

const breedSchema = new Schema({
  name, slug, alternativeNames: [String], description, originCountry: name, originRegion: name,
  history: String, breedType: name, heightRange: range, weightRange: range, heightObservations: { Males: Number, Females: Number }, weightObservations: { Males: Number, Females: Number }, coatColours: [String],
  markings: [String], physicalCharacteristics: String, temperament: String, commonUses: [String], historicalUses: String,
  lifespan: String, careRequirements: String, exerciseRequirements: String, healthConsiderations: String,
  interestingFacts: [String], images: [image], relatedBreeds: [String], sources: [source], lastReviewed: name, featured: Number, documentation,
  measurements: { type: [measurement], default: undefined, validate: (records) =>
    records.every(validMeasurement) && new Set(records.map(record => record.id)).size === records.length },
  research: { type: [researchFinding], default: undefined, validate: (records) =>
    new Set(records.map(record => record.id)).size === records.length },
})
breedSchema.index({ name: 1, slug: 1 })
breedSchema.index({ originCountry: 1, name: 1 })
breedSchema.index({ breedType: 1, name: 1 })
breedSchema.index({ coatColours: 1, name: 1 })
breedSchema.index({ featured: 1 }, { sparse: true })

const factSchema = new Schema({ slug, title: name, description, category: name, relatedBreeds: [String], sources: [source], images: [image] })
factSchema.index({ category: 1, title: 1 })
const articleSchema = new Schema({
  slug, title: name, category: name, summary: name,
  content: [new Schema({ title: String, text: String, sources: { type: [source], default: undefined } }, embedded)], images: [image], sources: [source], lastReviewed: name,
})
articleSchema.index({ category: 1, title: 1 })
const historySchema = new Schema({ slug, title: name, period: name, description, sources: [source], images: [image], order: Number })
historySchema.index({ order: 1 })
const coatSchema = new Schema({ slug, name, description, genetics: name, examples: [String], images: [image], sources: [source], swatch: name, order: Number })
coatSchema.index({ order: 1 })
const mediaSchema = new Schema(mediaFields)
mediaSchema.index({ localPath: 1 }, { unique: true, sparse: true, name: 'media_local_path_unique' })
mediaSchema.index({ associatedBreed: 1 })
mediaSchema.index({ sourceSha1: 1 }, { unique: true, sparse: true })
mediaSchema.index({ sourceUrl: 1 }, { unique: true })

export const BreedModel = model('Breed', breedSchema)
export const FactModel = model('Fact', factSchema)
export const ArticleModel = model('Article', articleSchema)
export const HistoryModel = model('HistoryEvent', historySchema)
export const CoatModel = model('CoatColour', coatSchema)
export const MediaModel = model('Media', mediaSchema)
