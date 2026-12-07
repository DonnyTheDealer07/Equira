import { parseArgs } from 'node:util'
import { readFile } from 'node:fs/promises'
import { breeds, media } from '../shared/index.js'
import manifest from '../shared/data/verified-media.json' with { type: 'json' }

const { values: opts } = parseArgs({ options: { audit: { type: 'string' }, json: { type: 'boolean' } } })
const audit = opts.audit ? JSON.parse(await readFile(opts.audit, 'utf8')) : null
const status = new Map(audit?.results.filter(row => row.roles.includes('image')).map(row => [row.url, row.ok]))
const missing = breeds.filter(breed => !breed.images.length).map(({slug,name}) => ({slug,name}))
const available = audit ? breeds.filter(breed => breed.images.some(photo => [
  photo.localPath, photo.widePath, photo.externalUrl, photo.secureUrl, ...(photo.variants ?? []).map(item => item.url),
].some(path => status.get(path) === true))).length : undefined
const localPaths = new Set(media.flatMap(image => [image.localPath, image.widePath]).filter(Boolean))
const remoteUrls = new Set(media.flatMap(image => [
  image.externalUrl, image.secureUrl, ...(image.variants ?? []).map(item => item.url),
]).filter(Boolean))
const won = [...new Set(manifest.filter(record => record.kind === 'photograph').map(record => record.photo.associatedBreed))]
const report = {
  breeds: breeds.length,
  withPhotographs: breeds.length - missing.length,
  withAvailableAuditedPhotographs: available,
  withoutPhotographs: missing.length,
  coveragePercentage: Number(((breeds.length - missing.length) * 100 / breeds.length).toFixed(2)),
  media: media.length,
  uniqueLocalFiles: localPaths.size,
  uniqueRemoteRenditions: remoteUrls.size,
  historicalIllustrationsFromManifest: manifest.filter(record => record.kind === 'historical illustration').length,
  galleryPhotographsBeyondPrimary: breeds.reduce((sum, breed) => sum + Math.max(0, breed.images.length - 1), 0),
  supplementedBreedSlugs: won,
  missing,
}
if (opts.json) console.log(JSON.stringify(report, null, 2))
else {
  console.log(`${report.withPhotographs}/${report.breeds} breeds with photographs (${report.coveragePercentage}%)`)
  if (available !== undefined) console.log(`${available} breeds have at least one photograph with an available audited rendition`)
  console.log(`${report.withoutPhotographs} profiles with a photo placeholder`)
  for (const row of missing) console.log('- ' + row.name + ' (' + row.slug + ')')
}
