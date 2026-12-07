import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { setTimeout as delay } from 'node:timers/promises'
import { articles, breeds, coatColours, facts, historyEvents } from '../shared/index.js'
import { measurementRecords, validMeasurement } from '../shared/measurements.js'
import { researchFields, researchStatuses, validReviewDate, validSource } from '../shared/research.js'

const checkedOn = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Johannesburg' }).format(new Date())
const work = new URL('../.media-work/', import.meta.url)
const output = new URL('content-audit.json', work)
await mkdir(work, { recursive: true })
const previous = JSON.parse(await readFile(output, 'utf8').catch(() => 'null'))
const links = new Map()
const issues = []
const slugs = new Set()
for (const breed of breeds) {
  if (slugs.has(breed.slug)) issues.push('Duplicate breed slug ' + breed.slug)
  slugs.add(breed.slug)
}
function citations(sources, usage) {
  for (const { title, url } of sources) {
    if (!validSource({ title, url })) {
      issues.push('Invalid citation for ' + usage)
      continue
    }
    const used = links.get(url) ?? new Set()
    used.add(usage)
    links.set(url, used)
  }
}
for (const entry of [...breeds, ...articles, ...facts, ...historyEvents, ...coatColours]) {
  if (!entry.sources?.length) issues.push('Missing references on ' + entry.slug)
  citations(entry.sources ?? [], entry.slug)
  for (const linked of entry.relatedBreeds ?? []) {
    if (!slugs.has(linked)) issues.push(entry.slug + ' links to missing breed ' + linked)
  }
  for (const section of entry.content ?? []) citations(section.sources ?? [], entry.slug + ' / ' + section.title)
  for (const field of ['measurements', 'research']) {
    const records = entry[field] ?? []
    if (new Set(records.map(record => record.id)).size !== records.length) issues.push('Duplicate ' + field + ' ID on ' + entry.slug)
    for (const record of records) {
      const label = entry.slug + ' / ' + record.id
      if (!record.id || !validReviewDate(record.checkedOn)) issues.push('Invalid review metadata for ' + label)
      if (field === 'measurements') {
        if (!validMeasurement(record)) issues.push('Invalid measurement for ' + label)
        if (!record.source) issues.push('Missing source for ' + label)
        else citations([record.source], label)
      } else {
        if (!researchFields.includes(record.field) || !researchStatuses.includes(record.status) ||
            !record.title?.trim() || !record.text?.trim()) issues.push('Invalid research finding for ' + label)
        if (!record.sources?.length) issues.push('Missing source for ' + label)
        else citations(record.sources, label)
      }
    }
  }
  for (const dimension of ['height', 'weight']) {
    const legacy = entry[dimension + 'Range']
    if (legacy) {
      const { min, max, mean, unit } = legacy
      const record = min === max ? { dimension, unit, kind: 'typical', value: min } : { dimension, unit, kind: 'range', min, max }
      if (!validMeasurement(record) || (mean != null &&
          (!validMeasurement({ dimension, unit, kind: 'average', value: mean }) || mean < min || mean > max))) {
        issues.push('Invalid legacy ' + dimension + ' range or mean on ' + entry.slug)
      }
    }
    for (const value of Object.values(entry[dimension + 'Observations'] ?? {})) {
      if (!validMeasurement({ dimension, kind: 'observation', value, unit: dimension === 'height' ? 'cm' : 'kg' })) {
        issues.push('Invalid legacy ' + dimension + ' observation on ' + entry.slug)
      }
    }
  }
  const research = entry.documentation
  if (!research) continue
  if (research.national) citations([research.national.source], entry.slug + ' / national record')
  for (const { title, sources } of research.topics) {
    if (!sources.length) issues.push('Missing section citation for ' + entry.slug + ' / ' + title)
    citations(sources, entry.slug + ' / ' + title)
  }
}

const legacyFields = {
  history: 'history', conformation: 'physicalCharacteristics', temperament: 'temperament', coat: 'coatColours',
  care: 'careRequirements', exercise: 'exerciseRequirements', health: 'healthConsiderations', lifespan: 'lifespan',
  facts: 'interestingFacts', uses: 'commonUses',
}
function fieldStatus(breed, field) {
  const findings = (breed.research ?? []).filter(record => record.field === field && record.sources?.length && record.sources.every(validSource))
  if (findings.some(record => record.status === 'documented')) return 'documented'
  if (field === 'height' || field === 'weight') {
    const values = measurementRecords(breed, field)
    if (values.some(record => record.basis !== 'model' && record.source && validSource(record.source))) return 'documented'
    if (values.some(record => record.basis !== 'model')) return 'legacy'
    if (values.length) return 'model only'
  }
  if (field === 'conservation' && breed.documentation?.national?.risk && validSource(breed.documentation.national.source)) return 'documented'
  if (breed[legacyFields[field]]?.length) return 'legacy'
  if (findings.some(record => record.status === 'conflicting')) return 'conflicting'
  if (findings.some(record => record.status === 'not-applicable')) return 'not-applicable'
  return findings.some(record => record.status === 'undocumented') ? 'reviewed gap' : 'unreviewed'
}
const perBreed = breeds.map(breed => ({
  slug: breed.slug, name: breed.name,
  national: breed.documentation?.national?.country ?? null,
  populationYear: breed.documentation?.national?.population?.year ?? null,
  topics: breed.documentation?.topics.length ?? 0,
  photos: breed.images.length,
  findings: breed.research?.length ?? 0,
  fields: Object.fromEntries(researchFields.map(field => [field, fieldStatus(breed, field)])),
  conflicts: (breed.research ?? []).filter(record => record.status === 'conflicting').map(record => record.id),
}))
const statuses = ['documented', 'legacy', 'model only', 'reviewed gap', 'conflicting', 'not-applicable', 'unreviewed']
const complete = perBreed.filter(breed => Object.values(breed.fields).every(status => status === 'documented' || status === 'not-applicable') &&
  !breed.conflicts.length)
const totals = Object.fromEntries(researchFields.map(field => [field, Object.fromEntries(statuses.map(status =>
  [status, perBreed.filter(breed => breed.fields[field] === status).length]))]))
const national = breeds.filter(breed => breed.documentation?.national)
const topics = breeds.filter(breed => breed.documentation?.topics.length)
const populations = national.filter(breed => breed.documentation.national.population)
const linksChecked = []
if (process.argv.includes('--links')) {
  const urls = [...links.keys()].filter(link => !link.startsWith('https://us-central1-fao-dadis-dev.cloudfunctions.net/'))
  const prior = process.argv.includes('--cached') && previous?.checkedOn === checkedOn ? previous.linksChecked ?? [] : []
  const cached = new Map(prior.map(link => [link.url, link]))
  const next = new Map()
  let cursor = 0
  async function check() {
    while (cursor < urls.length) {
      const url = urls[cursor++]
      const previous = cached.get(url)
      if (previous) {
        linksChecked.push({ ...previous, uses: [...links.get(url)] })
        continue
      }
      const provider = new URL(url).hostname
      const time = Math.max(next.get(provider) ?? 0, Date.now())
      next.set(provider, time + 550)
      await delay(Math.max(0, time - Date.now()))
      let response
      for (const method of ['HEAD', 'GET']) {
        response = await fetch(url, {
          method, signal: AbortSignal.timeout(9000),
          headers: { 'User-Agent': 'EQUIRA/1.3 (encyclopedia citation check)' },
        }).catch(() => null)
        if (response?.body) await response.body.cancel().catch(() => {})
        if (method === 'GET' || (response && ![403, 405, 500, 503].includes(response.status))) break
        await delay(800)
      }
      linksChecked.push({ url, status: response?.status ?? 'network error', ok: Boolean(response?.ok), uses: [...links.get(url)] })
    }
  }
  await Promise.all([check(), check(), check()])
} else if (previous?.checkedOn === checkedOn) {
  linksChecked.push(...(previous.linksChecked ?? []))
}

const count = predicate => breeds.filter(predicate).length
const lines = [
  '# EQUIRA content audit', '', 'Audit date ' + checkedOn + '.', '',
  '| Measure | Count |', '| --- | ---: |',
  '| Catalog entries audited | ' + breeds.length + ' |',
  '| Entries with curated breed-specific research notes | ' + topics.length + ' |',
  '| Curated breed research sections | ' + topics.reduce((sum, breed) => sum + breed.documentation.topics.length, 0) + ' |',
  '| Entries with a checked national record | ' + national.length + ' |',
  '| National records with usable dated population figures | ' + populations.length + ' |',
  '| Profiles with source-specific measurement records | ' + count(breed => Boolean(breed.measurements?.length)) + ' |',
  '| Profiles with structured findings or recorded gaps | ' + count(breed => Boolean(breed.research?.length)) + ' |',
  '| Profiles meeting research completion criteria | ' + complete.length + ' |',
  '| Profiles with photography | ' + count(breed => breed.images.length > 0) + ' |',
  '| Profiles with photo placeholders | ' + count(breed => !breed.images.length) + ' |',
  '| Internal reference or citation-format issues | ' + issues.length + ' |',
  '',
  'A complete profile has field-level citations or a sourced reason why a field does not apply across every tracked category, with no unresolved conflicts. A reviewed gap records a source that was checked and supplied no usable figure. Legacy content and inherited research notes remain available while claim-level review proceeds.',
  '',
  'The research panels display country, risk, dated population, distribution and documented programmes where supplied. National figures stay separate from breed origin. A national register, survey and census can cover different sets of animals. Notes cite their breed-specific references.',
  '',
  '## Field coverage', '',
  '',
  '| Field | Sourced | Legacy | Model only | Reviewed gap | Conflicting | Inapplicable | Unreviewed |', '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
  ...Object.entries(totals).map(([field, counts]) => '| ' + [field, ...statuses.map(status => counts[status])].join(' | ') + ' |'),
  '',
  '## Educational reference checks', '',
  '- ' + articles.length + ' learning guides, ' + historyEvents.length + ' timeline entries, ' + coatColours.length + ' coat references and ' + facts.length + ' fact cards were included.',
  '- ' + count(breed => !!breed.documentation?.national?.risk) + ' breed entries have a documented national risk category.',
  '- ' + (linksChecked.length ? linksChecked.length + ' supporting external citations were checked separately from the national records. ' + linksChecked.filter(link => !link.ok).length + ' could not be verified by the HTTP check.' : 'Use the audit with `--links` to probe the supporting citations.'),
  '',
  ...(issues.length ? ['## Record issues', '', ...issues.map(issue => '- ' + issue), ''] : []),
  '## Per-breed audit', '',
  '| Breed | National record | Cited notes | Photos | Fields needing review or more evidence |', '| --- | --- | ---: | ---: | --- |',
  ...perBreed.map(breed => {
    const gaps = Object.entries(breed.fields).filter(([, status]) => status !== 'documented' && status !== 'not-applicable')
      .map(([field, status]) => status === 'unreviewed' ? field : field + ' (' + status + ')')
    gaps.push(...breed.conflicts.map(id => id + ' (figure needs verification)'))
    const nationalLabel = [breed.national, breed.populationYear].filter(Boolean).join(' · ') || 'Unavailable'
    return '| ' + [breed.name, nationalLabel, breed.topics, breed.photos, gaps.join(', ') || 'None'].join(' | ') + ' |'
  }),
  '',
]
await writeFile(new URL('../CONTENT-AUDIT.md', import.meta.url), lines.join('\n') + '\n')
const summary = { checkedOn, profiles: breeds.length, complete: complete.length, withPhotos: count(breed => breed.images.length > 0), totals }
const runs = previous?.runs ?? (previous ? [{ checkedOn: previous.checkedOn, profiles: previous.profiles, totals: previous.totals }] : [])
if (JSON.stringify(runs.at(-1)) !== JSON.stringify(summary)) runs.push(summary)
await writeFile(output, JSON.stringify({ ...summary, national: national.length,
  populations: populations.length, expandedWithNotes: topics.length, perBreed, runs, issues, linksChecked }, null, 2) + '\n')
console.log(breeds.length, 'profiles audited;', complete.length, 'meeting research completion criteria;', issues.length, 'internal issues')
if (linksChecked.length) console.log(linksChecked.length, 'supporting citations checked;', linksChecked.filter(link => !link.ok).length, 'unverified')
if (issues.length) process.exitCode = 1
