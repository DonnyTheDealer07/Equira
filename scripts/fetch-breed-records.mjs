import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { setTimeout as delay } from 'node:timers/promises'
import breeds from '../shared/data/breeds.json' with { type: 'json' }

const cache = new URL('../.media-work/dad-is/', import.meta.url)
await mkdir(cache, { recursive: true })
const links = breeds.flatMap(breed => {
  const source = breed.sources.find(item => item.title.startsWith('FAO DAD-IS') &&
    new URL(item.url).hostname === 'us-central1-fao-dadis-dev.cloudfunctions.net')
  return source ? [{ slug: breed.slug, url: source.url }] : []
})
let cursor = 0
let checked = 0
const failed = []
async function collect() {
  while (cursor < links.length) {
    const { slug, url } = links[cursor++]
    const file = new URL(slug + '.json', cache)
    const saved = JSON.parse(await readFile(file, 'utf8').catch(() => 'null'))
    if (saved?.url === url && saved.data && !process.argv.includes('--refresh')) {
      checked++
      continue
    }
    let status
    for (let attempt = 0; attempt < 3; attempt++) {
      await delay(350)
      const response = await fetch(url, {
        headers: { 'User-Agent': 'EQUIRA/1.3 (FAO breed references; https://www.fao.org/dad-is/data/en/)' },
        signal: AbortSignal.timeout(20000),
      }).catch(() => null)
      status = response?.status ?? 'network error'
      if (response?.ok) {
        const body = await response.json().catch(() => null)
        if (body?.response?.details && body.response.species === 'Horse') {
          await writeFile(file, JSON.stringify({ url, data: body.response }))
          checked++
          if (checked % 25 === 0) console.log(checked, 'national records read')
          break
        }
        status = 'no matching horse record'
      }
      if (attempt === 2 || typeof status === 'number' && status >= 400 && status < 500 && status !== 429) {
        failed.push({ slug, status })
        break
      }
      const retryAfter = Number(response?.headers.get('retry-after'))
      await delay(Math.max(800 * (attempt + 1), Number.isFinite(retryAfter) ? retryAfter * 1000 : 0))
    }
  }
}
await Promise.all([collect(), collect(), collect()])
await writeFile(new URL('failures.json', cache), JSON.stringify(failed, null, 2) + '\n')
console.log(checked, 'national records read;', failed.length, 'unavailable;', breeds.length - links.length, 'without a national link')
if (failed.length) process.exitCode = 1
