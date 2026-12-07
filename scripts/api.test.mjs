import { once } from 'node:events'
import { access, readFile } from 'node:fs/promises'
import { execFile, spawn } from 'node:child_process'
import { createServer } from 'node:net'
import { setTimeout as wait } from 'node:timers/promises'
import { promisify } from 'node:util'
import assert from 'node:assert/strict'
import test, { after, before } from 'node:test'
import { articles, breeds, coatColours, facts, historyEvents, media, photoKey, photoSources } from '../shared/index.js'
import { appendPhotographs, safePhotoLink } from '../shared/photos.js'
import { heightIntervals } from '../shared/measurements.js'
import manifest from '../shared/data/verified-media.json' with { type: 'json' }

const root = new URL('../', import.meta.url)
let child
let base
let startup = ''

before(async () => {
  const harness = [
    'import { app } from "./server/src/app.js";',
    'const server = app.listen(0, "127.0.0.1", () => console.log("PORT=" + server.address().port));',
  ].join('\n')
  child = spawn(process.execPath, ['--input-type=module', '-e', harness], {
    cwd: root, env: { ...process.env, NODE_ENV: 'test', MONGODB_URI: '', TRUST_PROXY: '0', CLIENT_ORIGIN: 'http://localhost:5173' },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  child.stdout.on('data', chunk => { startup += chunk })
  child.stderr.on('data', chunk => { startup += chunk })
  for (let attempt = 0; attempt < 70; attempt++) {
    const port = startup.match(/PORT=(\d+)/)?.[1]
    if (port) { base = 'http://127.0.0.1:' + port + '/api'; return }
    if (child.exitCode !== null) break
    await wait(100)
  }
  throw new Error('Test API did not start. ' + startup)
})
after(async () => {
  if (child?.exitCode === null) {
    const closed = once(child, 'exit')
    child.kill()
    await closed
  }
})

async function get(path, status = 200, options) {
  const response = await fetch(base + path, options)
  assert.equal(response.status, status, path)
  const payload = await response.json()
  if (status === 200) assert.equal(payload.mode, 'preview')
  else assert.equal(typeof payload.error?.message, 'string')
  return payload.data
}

test('preview health and homepage include sourced featured content', async () => {
  assert.deepEqual(await get('/health'), { status: 'ok' })
  const home = await get('/home')
  assert.equal(home.count, breeds.length)
  assert.ok(home.featured.length > 3 && home.daily && home.fact)
  assert.ok(home.featured.every(entry => entry.sources.length && entry.images.length))
})

test('start:preview overrides a configured database and serves all bundled breeds', async () => {
  const manifest = JSON.parse(await readFile(new URL('package.json', root), 'utf8'))
  const command = manifest.scripts['start:preview'].match(/^node (scripts\/[\w-]+\.mjs)$/)
  assert.ok(command)
  const probe = createServer().listen(0, '127.0.0.1')
  await once(probe, 'listening')
  const port = probe.address().port
  await new Promise(resolve => probe.close(resolve))
  const service = spawn(process.execPath, [command[1]], {
    cwd: root, env: { ...process.env, NODE_ENV: 'production', PORT: String(port), MONGODB_URI: 'invalid-preview-override' },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  const exited = once(service, 'exit')
  let output = ''
  service.stdout.on('data', chunk => { output += chunk })
  service.stderr.on('data', chunk => { output += chunk })
  try {
    for (let i = 0; i < 70 && service.exitCode === null && !output.includes('serving bundled catalog'); i++) await wait(100)
    assert.match(output, /serving bundled catalog/)
    assert.doesNotMatch(output, /invalid-preview-override|MongoDB connected/)
    const url = 'http://127.0.0.1:' + port + '/api'
    const health = await fetch(url + '/health')
    assert.equal(health.status, 200)
    assert.deepEqual(await health.json(), { data: { status: 'ok' }, mode: 'preview' })
    const slugs = []
    for (const page of [1, 2]) {
      const response = await fetch(url + '/breeds?limit=200&page=' + page)
      assert.equal(response.status, 200)
      const payload = await response.json()
      assert.equal(payload.mode, 'preview')
      assert.equal(payload.data.total, 207)
      slugs.push(...payload.data.items.map(breed => breed.slug))
    }
    assert.deepEqual(slugs.sort(), breeds.map(breed => breed.slug).sort())
    assert.equal((await fetch(url + '/breeds', { method: 'POST' })).status, 404)
  } finally {
    if (service.exitCode === null) service.kill()
    await exited
  }
})

test('directory filters, aliases, sort and pagination', async () => {
  const first = await get('/breeds?limit=12')
  const second = await get('/breeds?limit=12&page=2')
  const reverse = await get('/breeds?limit=1&sort=za')
  assert.equal(first.items.length, 12)
  assert.equal(first.total, breeds.length)
  assert.equal(first.pages, Math.ceil(breeds.length / 12))
  assert.notEqual(first.items[0].slug, second.items[0].slug)
  assert.equal(reverse.items[0].slug, (await get('/breeds?page=' + breeds.length + '&limit=1')).items[0].slug)
  const query = new URLSearchParams({ q: 'pura raza', origin: 'Spain', type: 'Light horse', coat: 'Grey' })
  assert.deepEqual((await get('/breeds?' + query)).items.map(entry => entry.slug), ['andalusian'])
  assert.deepEqual((await get('/breeds?q=Asturcon')).items.map(entry => entry.slug), ['asturcon'])
  assert.equal((await get('/breeds?q=' + encodeURIComponent('.*'))).total, 0)
  const height = await get('/breeds?q=arabian&height=14.5')
  const outside = await get('/breeds?q=arabian&height=18')
  assert.ok(height.items.some(entry => entry.slug === 'arabian'))
  assert.ok(!outside.items.some(entry => entry.slug === 'arabian'))
  const observed = await get('/breeds?q=misaki&height=13')
  assert.equal(observed.items[0].slug, 'misaki')
  assert.equal((await get('/breeds?q=does-not-exist')).total, 0)
  const facets = await get('/breeds/facets')
  assert.ok(facets.origins.includes('South Africa') && facets.types.includes('Pony') && facets.coats.includes('Grey'))
})

test('discovery search ranks exact names and verified aliases and normalizes Unicode and spacing', async () => {
  const queries = [
    ['Arabian', 'arabian'], ['Friesian', 'friesian'], ['Andalusian', 'andalusian'],
    ['Akhal‑Teke', 'akhal-teke'], ['Marismena', 'marismena'], ['Marismeña', 'marismena'],
    ['Moravsky   teplokrevnik', 'moravsky-teplokrevnik'], ['Nooitgedacht Pony', 'nooitgedachter'],
    ['SA Boerperd', 'sa-boerperd'], ['Australian Pony', 'australian-pony'],
  ]
  for (const [q, slug] of queries) {
    const result = await get('/breeds?' + new URLSearchParams({ fields: 'suggestion', q, sort: 'relevance' }))
    assert.equal(result.items[0]?.slug, slug, q)
    assert.deepEqual(Object.keys(result.items[0]).sort(), ['name', 'originCountry', 'slug'])
  }
  assert.deepEqual((await get('/breeds?q=Marismen%CC%83a')).items.map(breed => breed.slug), ['marismena'])
  assert.ok((await get('/breeds?q=teplokrev')).total > 1)
  assert.ok((await get('/breeds?q=South%20Africa')).items.some(breed => breed.slug === 'nooitgedachter'))
  assert.equal((await get('/breeds?q=')).total, breeds.length)
  assert.equal((await get('/breeds?q=unknown-test-term')).total, 0)
  for (const q of ['.*', 'a|b', '[$ne]']) assert.equal((await get('/breeds?' + new URLSearchParams({ q }))).total, 0)
})

test('compact directory combines repeatable facets and retains accurate self-excluding counts', async () => {
  const params = new URLSearchParams([
    ['fields', 'card'], ['type', 'Pony'], ['type', 'Draught horse'], ['type', 'Pony'], ['origin', 'France'], ['limit', '200'],
  ])
  const expected = breeds.filter(breed => breed.originCountry === 'France' && ['Pony', 'Draught horse'].includes(breed.breedType))
  assert.ok(expected.length > 2)
  const data = await get('/breeds?' + params)
  assert.equal(data.catalogTotal, breeds.length)
  assert.equal(data.total, expected.length)
  assert.deepEqual(data.items.map(breed => breed.slug).sort(), expected.map(breed => breed.slug).sort())
  assert.equal(data.facets.origins.find(row => row.value === 'France').count, expected.length)
  assert.equal(data.facets.types.find(row => row.value === 'Warmblood').count,
    breeds.filter(breed => breed.originCountry === 'France' && breed.breedType === 'Warmblood').length)
  assert.ok(data.items.every(breed => !('description' in breed) && !('research' in breed) && breed.images.length <= 1))
  const countries = await get('/breeds?fields=card&origin=Uruguay&limit=200')
  assert.ok(countries.items.some(breed => breed.originCountry.includes('Argentina / Uruguay')))
  const exhausted = await get('/breeds?fields=card&page=10000')
  assert.equal(exhausted.page, 18)
  assert.equal(exhausted.items.length, 3)
  assert.ok((await get('/breeds?fields=card&q=nordestino')).items[0].images.length)
  await get('/breeds?type=' + Array(9).fill('Pony').join('&type='), 400)
  await get('/breeds?origin%5B%24ne%5D=test', 400)
})

test('range filters use overlap and height sorting places unrecorded heights last', async () => {
  const height = await get('/breeds?fields=card&q=Arabian&minHeight=14&maxHeight=14.5')
  assert.ok(height.items.some(breed => breed.slug === 'arabian'))
  assert.equal((await get('/breeds?fields=card&q=Arabian&minHeight=19')).items.length, 0)
  assert.deepEqual(heightIntervals(breeds.find(breed => breed.slug === 'sarcidano')), [])
  assert.equal((await get('/breeds?fields=card&q=Sarcidano&minHeight=12&maxHeight=15')).items.length, 0)
  for (const sort of ['height-asc', 'height-desc']) {
    const last = await get('/breeds?fields=card&page=18&sort=' + sort)
    assert.ok(last.items.every(entry => !heightIntervals(breeds.find(breed => breed.slug === entry.slug)).length))
  }
  const first = await get('/breeds?fields=card&sort=height-asc&limit=1')
  const tallest = await get('/breeds?fields=card&sort=height-desc&limit=1')
  assert.notEqual(first.items[0].slug, tallest.items[0].slug)
  await get('/breeds?fields=card&minHeight=18&maxHeight=12', 400)
})

test('detail, directory options and compare lookup', async () => {
  const profile = await get('/breeds/nooitgedachter')
  assert.equal(profile.originCountry, 'South Africa')
  assert.equal(profile.documentation.national.country, 'South Africa')
  assert.ok(profile.documentation.national.population.year > 2000)
  assert.ok(profile.documentation.topics.every(topic => topic.sources.length > 0))
  const saddlebred = await get('/breeds/american-saddlebred')
  assert.equal(saddlebred.documentation.national.country, 'Canada')
  assert.notEqual(saddlebred.originCountry, saddlebred.documentation.national.country)
  await get('/breeds/nonexistent-breed', 404)
  const options = await get('/breeds/options')
  assert.equal(options.length, breeds.length)
  const names = [options.at(-1).slug, 'arabian', 'friesian']
  assert.deepEqual((await get('/breeds/lookup?slugs=' + names.join(','))).map(item => item.slug), names)
  await get('/breeds/lookup?slugs=one,two,three,four', 400)
})

test('fact, article, timeline, colour and media routes', async () => {
  assert.equal((await get('/facts')).length, facts.length)
  const filtered = await get('/facts?category=Coats')
  const random = await get('/facts/random?category=Coats&exclude=' + filtered[0].slug)
  assert.equal(random.category, 'Coats')
  assert.notEqual(random.slug, filtered[0].slug)
  assert.equal((await get('/articles')).length, articles.length)
  const care = await get('/articles/care')
  assert.ok(care.content.find(section => section.title === 'Routine veterinary care').sources.length)
  await get('/articles/no-such-article', 404)
  assert.equal((await get('/history')).length, historyEvents.length)
  assert.equal((await get('/coat-colours')).length, coatColours.length)
  assert.equal((await get('/media')).length, media.length)
})

test('validates client inputs, CORS and read-only routes', async () => {
  for (const query of ['limit=201','limit=1&limit=2','height=14.3','page=0','sort=wrong','invalid=true']) await get('/breeds?' + query, 400)
  await get('/breeds/INVALID', 400)
  await get('/breeds/%ZZ', 400)
  await get('/unknown', 404)
  await get('/breeds', 404, { method: 'POST' })
  await get('/breeds', 403, { headers: { Origin: 'https://unlisted.example' } })
  const allowed = await fetch(base+'/health', { headers: { Origin: 'http://localhost:5173' } })
  assert.equal(allowed.headers.get('access-control-allow-origin'), 'http://localhost:5173')
  assert.equal(allowed.headers.get('x-content-type-options'), 'nosniff')
  assert.ok(allowed.headers.get('ratelimit'))
})

test('the API host serves bundled public photographs without exposing the repository', async () => {
  const server = new URL(base).origin
  const entry = media.find(image => image.localPath)
  const response = await fetch(server + entry.localPath, { headers: { Origin: 'http://localhost:5173' } })
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('content-type'), 'image/webp')
  assert.equal(response.headers.get('cross-origin-resource-policy'), 'cross-origin')
  assert.equal(response.headers.get('access-control-allow-origin'), 'http://localhost:5173')
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), await readFile(new URL('client/public' + entry.localPath, root)))
  for (const path of ['/.env', '/images/.env', '/images/%2E%2E%2F.env', '/images/no-such-file.webp']) {
    assert.equal((await fetch(server + path)).status, 404, path)
  }
  assert.equal((await fetch(server + entry.localPath, { headers: { Origin: 'https://unlisted.example' } })).status, 403)
})

test('configured database failure returns a structured 503 without serving preview data', async () => {
  const harness = 'import { app } from "./server/src/app.js"; const server = app.listen(0, "127.0.0.1", () => console.log(server.address().port));'
  const unavailable = spawn(process.execPath, ['--input-type=module', '-e', harness], {
    cwd: root, env: { ...process.env, NODE_ENV: 'development', MONGODB_URI: 'mongodb://127.0.0.1:1' },
    stdio: ['ignore', 'pipe', 'inherit'],
  })
  const closed = once(unavailable, 'exit')
  try {
    const [chunk] = await once(unavailable.stdout, 'data', { signal: AbortSignal.timeout(7000) })
    const url = 'http://127.0.0.1:' + String(chunk).trim()
    const health = await fetch(url + '/api/health')
    assert.equal(health.status, 503)
    assert.deepEqual(await health.json(), { data: { status: 'unavailable' }, mode: 'unavailable' })
    const response = await fetch(url + '/api/breeds')
    assert.equal(response.status, 503)
    const body = await response.json()
    assert.equal(body.mode, 'unavailable')
    assert.match(body.error.message, /database connection/)
    assert.doesNotMatch(JSON.stringify(body), /mongodb:\/\//)
  } finally {
    unavailable.kill()
    await closed
  }
})

test('startup rejects missing production settings and malformed settings without logging their values', async () => {
  const execute = promisify(execFile)
  const start = overrides => execute(process.execPath, ['server/src/index.js'], {
    cwd: root,
    env: {
      ...process.env,
      NODE_ENV: 'production',
      PORT: '3001',
      TRUST_PROXY: '0',
      CLIENT_ORIGIN: 'http://localhost:5173',
      MONGODB_URI: '',
      ...overrides,
    },
  })
  await assert.rejects(start({}), error => {
    assert.equal(error.code, 1)
    assert.match(error.stderr, /MONGODB_URI: Required in production/)
    assert.doesNotMatch(error.stdout, /EQUIRA API listening/)
    return true
  })
  await assert.rejects(start({
    MONGODB_URI: 'invalid-placeholder-uri',
    CLIENT_ORIGIN: 'https://placeholder.example/private-path',
    TRUST_PROXY: 'not-a-number',
  }), error => {
    assert.equal(error.code, 1)
    assert.match(error.stderr, /MONGODB_URI: Use a valid MongoDB connection string/)
    assert.match(error.stderr, /CLIENT_ORIGIN: Use a comma-separated list/)
    assert.match(error.stderr, /TRUST_PROXY must be an integer/)
    assert.doesNotMatch(error.stderr, /invalid-placeholder-uri|placeholder\.example|not-a-number/)
    assert.doesNotMatch(error.stdout, /EQUIRA API listening/)
    return true
  })
})

test('development startup reports an occupied API port before starting either app', async () => {
  const port = new URL(base).port
  await assert.rejects(promisify(execFile)(process.execPath, ['scripts/check-dev-ports.mjs'], {
    cwd: root,
    env: { ...process.env, PORT: port },
  }), error => {
    assert.equal(error.code, 1)
    assert.match(error.stderr, new RegExp('API port ' + port + ' is already in use'))
    return true
  })
})

test('catalog records, qualification and credit metadata are internally consistent', async () => {
  const slugs = new Set(breeds.map(entry => entry.slug))
  assert.equal(slugs.size, breeds.length)
  assert.ok(breeds.length >= 150)
  const keys = new Set(media.map(photoKey))
  const reviewed = new Map(manifest.map(entry => [photoKey(entry.photo), entry]))
  assert.equal(keys.size, media.length)
  assert.equal(new Set(media.map(image => image.sourceUrl)).size, media.length)
  for (const entry of [...breeds, ...articles, ...facts, ...historyEvents, ...coatColours]) {
    assert.ok(entry.sources.length)
    assert.ok(entry.sources.every(item => item.url.startsWith('https://')))
    for (const related of entry.relatedBreeds ?? []) assert.ok(slugs.has(related), related)
    for (const asset of entry.images ?? []) assert.ok(keys.has(photoKey(asset)), asset.title)
  }
  for (const breed of breeds) {
    const { national, topics } = breed.documentation
    assert.ok(national || topics.length, breed.slug)
    assert.ok(topics.every(topic => topic.sources.length && topic.sources.every(item => item.url.startsWith('https://'))))
    if (!national?.population) continue
    const { min, max, method } = national.population
    assert.ok(min > 0 || max > 0)
    assert.ok(min === null || max === null || min <= max)
    assert.ok(!method?.includes('species level'))
  }
  for (const image of media) {
    assert.ok(image.photographer && image.licenseUrl && image.sourceUrl && image.alt && image.attribution)
    assert.ok(!image.associatedBreed || slugs.has(image.associatedBreed))
    if (image.externalUrl) {
      assert.ok(image.evidence?.length && image.sourceSha1, image.title)
      assert.equal(image.localPath, undefined, image.title)
      const entry = reviewed.get(photoKey(image))
      const primaryUse = breeds.find(breed => breed.slug === image.associatedBreed)?.images
        .filter(photo => photoKey(photo) === photoKey(image)).length
      assert.equal(primaryUse, entry?.kind === 'historical illustration' ? 0 : 1)
      for (const url of [image.externalUrl, ...(image.variants ?? []).map(item => item.url)]) {
        const approvedHost = entry?.sourceName === 'Agenzia Laore Sardegna'
          ? /^https:\/\/www\.biodiversitasardegna\.it\/laore\/.galleries\//
          : /^https:\/\/(?:thumb|upload)\.wikimedia\.org\/wikipedia\/commons\//
        assert.match(url, approvedHost, image.title)
        assert.match(new URL(url).pathname, /\.(?:gif|jpe?g|png|webp)$/i)
        assert.ok(safePhotoLink(url))
      }
    } else {
      assert.ok(image.localPath)
      const file = await readFile(new URL('client/public' + image.localPath, root))
      assert.equal(file.subarray(8, 12).toString(), 'WEBP')
    }
    if (image.widePath) await access(new URL('client/public' + image.widePath, root))
  }
})

test('verified supplemental media appears once and preserves the stored photo order', async () => {
  assert.ok(manifest.some(entry => entry.kind === 'photograph'))
  const credits = await get('/media')
  for (const { kind, photo, identityEvidence, verifiedOn } of manifest) {
    assert.ok(identityEvidence && verifiedOn)
    assert.equal(credits.filter(item => photoKey(item) === photoKey(photo)).length, 1)
    const breed = await get('/breeds/' + photo.associatedBreed)
    const collection = kind === 'photograph' ? breed.images : breed.illustrations
    assert.equal(collection.filter(item => photoKey(item) === photoKey(photo)).length, 1)
  }
  const original = media[0]
  const copy = { ...original, sourceSha1: 'different identity', title: 'duplicate source' }
  assert.deepEqual(appendPhotographs([original], [copy]), [original])
  assert.equal(safePhotoLink('javascript:alert(1)'), undefined)
  assert.deepEqual(photoSources({ localPath: '//example.org/img.webp' }, 'card'), [])
})

test('photo candidates retain host-provided renditions and allow fallback to a bundled image', () => {
  const exterior = media.find(item => item.externalUrl && item.variants?.length)
  assert.ok(exterior)
  const options = photoSources({ ...exterior, localPath: '/images/sample.webp' }, 'card')
  assert.ok(options[0].srcSet.includes(exterior.externalUrl))
  assert.equal(options[1].url, exterior.externalUrl)
  assert.equal(options.at(-1).url, '/images/sample.webp')
  assert.deepEqual(photoSources({ ...exterior, externalUrl: 'http://example.org/photo.jpg' }, 'card'), [])
})

test('the larger bundled rendition can recover when the smaller one fails', () => {
  const options = photoSources({ localPath: '/images/smaller.webp', widePath: '/images/wider.webp', width: 650, wideWidth: 1300 }, 'hero')
  assert.match(options[0].srcSet, /smaller.*650w, .*wider.*1300w/)
  assert.deepEqual(options.slice(1), [{ url: '/images/smaller.webp' }, { url: '/images/wider.webp' }])
})

test('the API enforces its request budget and sends a retry interval', async () => {
  for (let next = 0; next <= 200; next++) {
    const response = await fetch(base + '/health')
    if (response.status === 429) {
      assert.ok(Number(response.headers.get('retry-after')) > 0)
      assert.match((await response.json()).error.message, /too many requests/i)
      return
    }
    assert.equal(response.status, 200)
    await response.body.cancel()
  }
  assert.fail('The API never enforced its rate limit.')
})
