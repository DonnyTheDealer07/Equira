import { mkdir, open, readFile, writeFile } from 'node:fs/promises'
import { resolve, sep } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { setTimeout as delay } from 'node:timers/promises'
import { articles, breeds, coatColours, facts, historyEvents, media, photoKey } from '../shared/index.js'

const { values: options } = parseArgs({ options: {
  'output-dir': { type: 'string' }, 'images-only': { type: 'boolean' },
  'cache-from': { type: 'string' }, cached: { type: 'boolean' }, 'strict-links': { type: 'boolean' },
} })
const work = options['output-dir'] ? pathToFileURL(resolve(options['output-dir']) + sep)
  : new URL('../.media-work/', import.meta.url)
const publicRoot = fileURLToPath(new URL('../client/public', import.meta.url))
const reportFile = options['output-dir'] ? new URL('IMAGE-AUDIT.md', work) : new URL('../IMAGE-AUDIT.md', import.meta.url)
const output = new URL('image-audit.json', work)
const checkedOn = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Johannesburg' }).format(new Date())
const references = new Map()
const owners = new Map()
const metadataIssues = []
const assetKeys = new Set(media.map(photoKey))
const localPaths = new Set()
const include = (url, usage, role) => {
  if (!url) return
  const entry = references.get(url) ?? { url, roles: new Set(), uses: new Set() }
  entry.roles.add(role)
  entry.uses.add(usage)
  references.set(url, entry)
}

function add(photo, location, breed) {
  const key = photoKey(photo)
  const usage = location + ' / ' + photo.title
  if (!assetKeys.has(key)) metadataIssues.push({ usage, problem: 'Image missing from the media catalog' })
  for (const field of ['title', 'photographer', 'license', 'licenseUrl', 'sourceUrl', 'attribution', 'alt']) {
    if (!photo[field]?.trim()) metadataIssues.push({ usage, problem: 'Missing ' + field })
  }
  if (!photo.localPath && !photo.externalUrl && !photo.secureUrl) metadataIssues.push({ usage, problem: 'No image URL' })
  if (breed) {
    if (photo.associatedBreed !== breed) metadataIssues.push({ usage, problem: 'Breed association disagrees with the profile' })
    const locations = owners.get(key) ?? new Set()
    locations.add(breed)
    owners.set(key, locations)
  }
  for (const path of [photo.localPath, photo.widePath].filter(Boolean)) {
    localPaths.add(path)
    include(path, usage, 'image')
  }
  for (const url of [photo.externalUrl, photo.secureUrl, ...(photo.variants ?? []).map(variant => variant.url)]) {
    include(url, usage, 'image')
  }
  include(photo.sourceUrl, usage, 'source')
  include(photo.licenseUrl, usage, 'license')
  for (const evidence of photo.evidence ?? []) include(evidence.url, usage, 'evidence')
}

for (const photo of media) add(photo, 'Media catalog / About')
for (const breed of breeds) for (const photo of breed.images) add(photo, '/breeds/' + breed.slug, breed.slug)
for (const [route, entries] of [
  ['/learn', articles], ['/facts', facts], ['/history', historyEvents], ['/coat-colours', coatColours],
]) {
  for (const entry of entries) {
    const location = route === '/learn' ? '/' + entry.slug : route + '#' + entry.slug
    for (const photo of entry.images ?? []) add(photo, location)
  }
}
for (const photo of media.filter(photo => photo.localPath?.startsWith('/images/editorial/'))) add(photo, '/')
const duplicateMappings = [...owners].filter(([, locations]) => locations.size > 1)
  .map(([image, locations]) => ({ image, breeds: [...locations] }))
for (const [key, copies] of Map.groupBy(media, photoKey)) {
  if (copies.length > 1) metadataIssues.push({ usage: key, problem: 'Duplicate media catalog record' })
}

async function local(url) {
  const file = resolve(publicRoot, '.' + url)
  if (!file.startsWith(publicRoot + sep)) return { ok: false, status: 'outside public directory' }
  try {
    const handle = await open(file, 'r')
    try {
      const header = Buffer.alloc(12)
      await handle.read(header)
      const ok = header.toString('ascii', 0, 4) === 'RIFF' && header.toString('ascii', 8, 12) === 'WEBP'
      return { ok, status: ok ? 200 : 'invalid file signature', type: ok ? 'image/webp' : null }
    } finally {
      await handle.close()
    }
  } catch {
    return { ok: false, status: 'missing local file' }
  }
}

const hostReady = new Map()
function provider(url) {
  if (url.hostname.endsWith('.wikimedia.org')) return 'wikimedia.org'
  return url.hostname
}
async function turn(url) {
  const host = provider(url)
  const scheduled = Math.max(Date.now(), hostReady.get(host) ?? 0)
  hostReady.set(host, scheduled + (host === 'wikimedia.org' ? 450 : 300))
  await delay(Math.max(0, scheduled - Date.now()))
}
const mime = /^image\/(?:jpeg|png|webp|gif|avif|tiff)$/
const headers = { 'User-Agent': 'EQUIRA/1.3 (horse image audit; https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia)' }
async function external(link, mustBeImage) {
  let url
  try { url = new URL(link) } catch { return { ok: false, status: 'invalid URL' } }
  if (url.protocol !== 'https:' || url.username || url.password) return { ok: false, status: 'insecure URL' }
  if (['thumb.wikimedia.org', 'upload.wikimedia.org'].includes(url.hostname) && mustBeImage &&
      [...url.searchParams.keys()].some(key => /token|signature|expir/i.test(key))) {
    return { ok: false, status: 'temporary image URL' }
  }
  let result
  let method = 'HEAD'
  for (let attempt = 0; attempt < 3; attempt++) {
    await turn(url)
    const response = await fetch(url, { method, headers, signal: AbortSignal.timeout(9000), redirect: 'follow' }).catch(() => null)
    const type = response?.headers.get('content-type')?.split(';')[0] ?? null
    const final = response?.url
    if (response?.body) await response.body.cancel().catch(() => {})
    const ok = Boolean(response?.ok && final?.startsWith('https://') && (!mustBeImage || mime.test(type ?? '')))
    result = { ok, status: response?.status ?? 'network error', type, ...(final && final !== url.href ? { resolvedUrl: final } : {}) }
    if (ok) break
    if (method === 'HEAD' && [403, 405, 501].includes(response?.status)) {
      method = 'GET'
      continue
    }
    if (response && ![408, 429, 500, 502, 503, 504].includes(response.status)) break
    if (attempt < 2) {
      const header = response?.headers.get('retry-after')
      const retry = header ? (/^\d+$/.test(header) ? Number(header) * 1000 : Date.parse(header) - Date.now()) : 0
      if (retry > 20000) break
      const wait = Math.max(1200 * (attempt + 1), Number.isFinite(retry) ? retry : 0)
      const host = provider(url)
      hostReady.set(host, Math.max(Date.now() + wait, hostReady.get(host) ?? 0))
    }
  }
  return result
}

await mkdir(work, { recursive: true })
const cacheFile = options['cache-from'] ?? (options.cached ? output : null)
const prior = cacheFile ? JSON.parse(await readFile(cacheFile, 'utf8').catch(error => {
  if (error.code !== 'ENOENT') throw error
  return 'null'
})) : null
const cached = new Map(prior?.checkedOn === checkedOn ? prior.results.filter(result => result.ok).map(result => [result.url, result]) : [])
const list = [...references.values()].filter(entry => !options['images-only'] || entry.roles.has('image') ||
  /^https:\/\/(?:www\.)?pexels\.com\//i.test(entry.url))
const results = []
let cursor = 0
async function check() {
  while (cursor < list.length) {
    const entry = list[cursor++]
    const { url } = entry
    const result = cached.get(url) ?? (localPaths.has(url) ? await local(url) : await external(url, entry.roles.has('image')))
    results.push({ ...result, url, roles: [...entry.roles], uses: [...entry.uses] })
    if (results.length % 75 === 0) console.log(results.length, 'of', list.length, 'references checked')
  }
}
await Promise.all([check(), check()])
results.sort((a, b) => a.url.localeCompare(b.url, 'en'))
const images = results.filter(result => result.roles.includes('image'))
const broken = images.filter(result => !result.ok)
const unavailableSources = results.filter(result => !result.ok && !result.roles.includes('image'))
const missingPhotos = breeds.filter(breed => !breed.images.length).map(({ slug, name }) => ({ slug, name }))
const report = { checkedOn, scope: options['images-only'] ? 'images and Pexels supporting pages' : 'all references',
  media: media.length, breeds: breeds.length, imageUrls: images.length, missingPhotos, results, broken,
  unavailableSources, metadataIssues, duplicateMappings }
await writeFile(output, JSON.stringify(report, null, 2) + '\n')
const problems = [...broken, ...unavailableSources]
const lines = [
  '# EQUIRA image audit', '', 'Checked on ' + checkedOn + '.', '',
  '| Measure | Count |', '| --- | ---: |',
  '| Media records | ' + media.length + ' |',
  '| Breed profiles included in the scan | ' + breeds.length + ' |',
  '| Profiles with a labelled photo placeholder | ' + missingPhotos.length + ' |',
  '| Unique local image files | ' + localPaths.size + ' |',
  '| Unique external image URLs, including responsive renditions | ' + (images.length - localPaths.size) + ' |',
  '| Working image references | ' + (images.length - broken.length) + ' |',
  '| Unavailable image references | ' + broken.length + ' |',
  '| Unavailable source, evidence or licence links | ' + unavailableSources.length + ' |',
  '| Metadata issues | ' + metadataIssues.length + ' |',
  '| Images assigned to multiple breed profiles | ' + duplicateMappings.length + ' |',
  '',
  'The scan checks local file signatures and external HTTP status, MIME type and HTTPS redirects. The JSON report records every usage location and lists profiles still using a placeholder. Source, evidence and licence link failures have their own count. See the photo coverage report for Brave decoding and breed identification.',
  '',
  ...(problems.length ? ['## URLs requiring review', '', ...problems.map(item => '- ' + item.status + ' · <' + item.url + '> · ' + item.uses[0]), ''] : []),
  ...(metadataIssues.length ? ['## Metadata issues', '', ...metadataIssues.map(item => '- ' + item.usage + ' · ' + item.problem), ''] : []),
  ...(duplicateMappings.length ? ['## Duplicate breed mappings', '', ...duplicateMappings.map(item => '- ' + item.image + ' · ' + item.breeds.join(', ')), ''] : []),
]
await writeFile(reportFile, lines.join('\n') + '\n')
console.log(images.length, 'image references;', broken.length, 'unavailable images;', unavailableSources.length, 'unavailable supporting links;', metadataIssues.length, 'metadata issues')
const strictLinks = options['strict-links']
const invalidSupportingLink = unavailableSources.some(result =>
  [404, 410, 'invalid URL', 'insecure URL'].includes(result.status))
if (unavailableSources.length) console.warn('Supporting links require review. See IMAGE-AUDIT.md.')
if (broken.length || metadataIssues.length || duplicateMappings.length || invalidSupportingLink ||
    strictLinks && unavailableSources.length) process.exitCode = 1
