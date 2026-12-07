import catalog from './data/breeds.json' with { type: 'json' }
import originalMedia from './data/media.json' with { type: 'json' }
import additions from './data/photo-additions.json' with { type: 'json' }
import manifest from './data/verified-media.json' with { type: 'json' }
import nationalRecords from './data/national-records.json' with { type: 'json' }
import nationalMeasurements from './data/national-measurements.json' with { type: 'json' }
import { breedAliases, breedCorrections, researchTopics, reviewDate } from './data/breed-research.js'
import { profileResearch } from './data/profile-research.js'
import { appendPhotographs } from './photos.js'

export const verifiedMedia = manifest.map(entry => entry.photo)
const verifiedByBreed = Map.groupBy(manifest, ({ photo }) => photo.associatedBreed)
export const supplementalPhotos = slug => (verifiedByBreed.get(slug) ?? [])
  .filter(entry => entry.kind === 'photograph').map(entry => entry.photo)
export const archiveIllustrations = slug => (verifiedByBreed.get(slug) ?? [])
  .filter(entry => entry.kind === 'historical illustration').map(entry => entry.photo)
export const media = appendPhotographs([...originalMedia, ...additions], verifiedMedia)
const imagesByBreed = Map.groupBy(additions, photo => photo.associatedBreed)
export const breeds = catalog.map(breed => {
  const national = nationalRecords[breed.slug] ?? null
  const topics = (researchTopics[breed.slug] ?? []).map(topic => {
    if (topic.sources.length) return topic
    if (!national) throw new Error('Missing national source for ' + breed.slug)
    return { ...topic, sources: [national.source] }
  })
  const expansion = profileResearch[breed.slug]
  const result = {
    ...breed,
    ...breedCorrections[breed.slug],
    ...expansion?.profile,
    alternativeNames: [...new Set([...breed.alternativeNames, ...(breedAliases[breed.slug] ?? [])])],
    ...(national || topics.length ? { documentation: { national, topics }, lastReviewed: reviewDate } : {}),
    images: appendPhotographs([...breed.images, ...(imagesByBreed.get(breed.slug) ?? [])], supplementalPhotos(breed.slug)),
  }
  const measurements = [...(expansion?.measurements ?? [])]
  const research = [...(expansion?.findings ?? [])]
  const reviewed = nationalMeasurements.records[breed.slug]
  if (national && reviewed) {
    for (const dimension of ['height', 'weight']) {
      const { observations, issues } = reviewed[dimension]
      const observationField = dimension === 'height' ? 'heightObservations' : 'weightObservations'
      if (Object.keys(observations).length && !result[observationField]) result[observationField] = observations
      for (const [sex, value] of Object.entries(observations)) {
        measurements.push({
          id: 'fao-' + dimension + '-' + sex.toLowerCase(), dimension, unit: dimension === 'height' ? 'cm' : 'kg',
          kind: 'observation', basis: 'population', sex, value,
          scope: national.country + ' national record' + (dimension === 'height' ? ' · height at the withers' : ''),
          method: 'The morphology record gives no sample size or measurement method.',
          source: national.source, checkedOn: nationalMeasurements.checkedOn,
        })
      }
      if (!Object.keys(observations).length || issues) {
        const text = issues?.join(' ') ?? 'The ' + national.country + ' national morphology record supplies no numeric ' + dimension + ' for either sex.'
        research.push({
          id: 'fao-' + dimension + '-review', field: dimension,
          title: (dimension === 'height' ? 'Height' : 'Weight') + ' in the national morphology record',
          status: issues ? 'conflicting' : 'undocumented', text,
          checkedOn: nationalMeasurements.checkedOn, sources: [national.source],
        })
      }
    }
  }
  if (measurements.length) result.measurements = measurements
  if (research.length) result.research = research
  if (expansion || reviewed) result.lastReviewed = nationalMeasurements.checkedOn
  return result
})
export { breedAliases, breedCorrections }
export { photoKey, photoSources } from './photos.js'
export { articles, facts, historyEvents, coatColours } from './data/education.js'
export const staticRoutes = ['/', '/breeds', '/anatomy', '/care', '/behaviour', '/history', '/coat-colours', '/facts', '/compare', '/about']
export function dayNumber(now = new Date()) { return Math.floor(now.getTime() / 86400000) }
