import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { setTimeout as delay } from 'node:timers/promises'
import catalog from '../shared/data/breeds.json' with { type: 'json' }
import national from '../shared/data/national-records.json' with { type: 'json' }

const root = new URL('../.media-work/phase-08-national/', import.meta.url)
const checkedOn = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Johannesburg' }).format(new Date())
await mkdir(root, { recursive: true })

async function check({ slug }) {
  const record = national[slug]
  if (!record) return { slug, status: 'no national source' }
  const { url } = record.source
  const file = new URL(slug + '.json', root)
  const cached = JSON.parse(await readFile(file, 'utf8').catch(() => 'null'))
  if (cached?.url === url && cached.status === 'matched' && !process.argv.includes('--refresh')) {
    return { slug, url, checkedOn: cached.checkedOn, status: cached.status, sha256: cached.sha256 }
  }
  let status = 'unavailable'
  for (let attempt = 0; attempt < 2; attempt++) {
    const response = await fetch(url, { signal: AbortSignal.timeout(14000) }).catch(() => null)
    const data = response?.ok ? (await response.json().catch(() => null))?.response : null
    if (data?.species === 'Horse' && data.breed === record.recordName &&
        data.country === new URL(url).pathname.split('/')[5] && data.details?.General) {
      const entry = { slug, url, checkedOn, status: 'matched', sha256: createHash('sha256').update(JSON.stringify(data)).digest('hex') }
      await writeFile(file, JSON.stringify({ ...entry, data }))
      return entry
    }
    status = response?.ok ? 'identity or payload mismatch' : response?.status ?? 'network error'
    if (response && response.status >= 400 && response.status < 500 && response.status !== 429) break
    await delay(500)
  }
  return { slug, url, checkedOn, status }
}

const batches = []
for (let start = 0; start < catalog.length; start += 15) {
  const entries = []
  for (let i = start; i < Math.min(start + 15, catalog.length); i += 4) {
    entries.push(...await Promise.all(catalog.slice(i, Math.min(i + 4, start + 15, catalog.length)).map(check)))
  }
  batches.push({ batch: batches.length + 1, entries })
  await writeFile(new URL('progress.json', root), JSON.stringify({ batches }, null, 2) + '\n')
  console.log('Batch', batches.length, entries.filter(entry => entry.status === 'matched').length, 'matched national records')
}
