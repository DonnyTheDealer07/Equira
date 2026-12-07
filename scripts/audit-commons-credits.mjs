import { mkdir, writeFile } from 'node:fs/promises'
import { setTimeout as delay } from 'node:timers/promises'
import { media } from '../shared/index.js'

const work = new URL('../.media-work/', import.meta.url)
await mkdir(work, { recursive: true })
const commons = media.filter(photo => new URL(photo.sourceUrl).hostname === 'commons.wikimedia.org')
const fileTitle = photo => decodeURIComponent(new URL(photo.sourceUrl).pathname.replace(/^\/wiki\//, '')).replaceAll('_', ' ')
const normalize = value => value.trim().toLowerCase().replace(/\s+/g, ' ')
const credits = []
const headers = { 'User-Agent': 'EQUIRA/1.3 (Commons source audit; https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia)' }
for (let start = 0; start < commons.length; start += 20) {
  const photos = commons.slice(start, start + 20)
  const url = new URL('https://commons.wikimedia.org/w/api.php')
  url.search = new URLSearchParams({
    action: 'query', format: 'json', formatversion: '2', maxlag: '5', redirects: '1',
    titles: photos.map(fileTitle).join('|'), prop: 'imageinfo', iiprop: 'sha1|extmetadata',
    iiextmetadatafilter: 'Artist|LicenseShortName|LicenseUrl|ImageDescription|Restrictions',
  })
  let query
  for (let attempt = 0; attempt < 3 && !query; attempt++) {
    await delay(550)
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(16000) }).catch(() => null)
    if (response?.ok) query = (await response.json().catch(() => null))?.query
    if (query) break
    const retryAfter = Number(response?.headers.get('retry-after'))
    if (retryAfter > 25) break
    if (attempt < 2) await delay(Math.max(1200 * (attempt + 1), (retryAfter || 0) * 1000))
  }
  const titles = new Map([...(query?.normalized ?? []), ...(query?.redirects ?? [])].map(item => [item.from, item.to]))
  const pages = new Map((query?.pages ?? []).map(page => [page.title, page.imageinfo?.[0]]))
  for (const photo of photos) {
    const expected = fileTitle(photo)
    const normalized = titles.get(expected) ?? expected
    const info = pages.get(titles.get(normalized) ?? normalized)
    const metadata = info?.extmetadata
    const license = metadata?.LicenseShortName?.value
    const projectLicense = photo.license
    const licenseMatch = license && normalize(license) === normalize(projectLicense)
    const result = {
      file: expected, sourceUrl: photo.sourceUrl, title: photo.title, license: license ?? null, projectLicense,
      artistListed: Boolean(metadata?.Artist?.value), sha1Match: photo.sourceSha1 ? photo.sourceSha1 === info?.sha1 : null,
      matched: Boolean(metadata), licenseMatch: Boolean(licenseMatch),
    }
    if (metadata?.Restrictions?.value) result.restrictions = String(metadata.Restrictions.value).replace(/<[^>]+>/g, '').trim()
    credits.push(result)
  }
}
await writeFile(new URL('commons-credits.json', work), JSON.stringify(credits, null, 2) + '\n')
const missing = credits.filter(item => !item.matched || item.sha1Match === false)
const differences = credits.filter(item => !item.licenseMatch || !item.artistListed || item.restrictions)
console.log(credits.length, 'Commons file records checked;', missing.length, 'missing or changed files;', differences.length, 'credits requiring manual review')
for (const item of differences) console.log(item.title + ' | ' + item.projectLicense + ' | ' + item.license + ' | ' + (item.restrictions ?? ''))
if (missing.length) process.exitCode = 1
