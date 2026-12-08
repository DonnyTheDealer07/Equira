import assert from 'node:assert/strict'
import test from 'node:test'
import { breeds } from '../shared/index.js'
import { auditFields, validProfileFinding } from '../shared/research.js'
import { breedSeo } from '../shared/breed-seo.js'
import { withProfileResearch } from '../server/src/services/profile-research.js'
import { BreedModel } from '../server/src/models/index.js'
import { profileSections } from '../client/src/components/breeds/profileSections.js'
import supplement from '../shared/data/phase-08-research.json' with { type: 'json' }
import completeness from '../docs/breed-research-completeness.json' with { type: 'json' }
import progress from '../docs/breed-research-progress.json' with { type: 'json' }

const bySlug = new Map(breeds.map(breed => [breed.slug, breed]))
const find = slug => withProfileResearch(bySlug.get(slug))

test('all catalog slugs have batch and field audit entries', () => {
  assert.equal(bySlug.size, 207)
  assert.deepEqual(completeness.entries.map(row => row.slug), [...bySlug.keys()])
  assert.deepEqual(progress.batches.flatMap(batch => batch.entries.map(row => row.slug)), [...bySlug.keys()])
  for (const row of completeness.entries) {
    assert.deepEqual(Object.keys(row.before), auditFields)
    assert.deepEqual(Object.keys(row.after), auditFields)
    assert.deepEqual(row.newFindings, (supplement[row.slug] ?? []).map(finding => finding.id))
  }
})

test('the research overlay preserves catalog entries and survives model validation', async () => {
  for (const [slug, findings] of Object.entries(supplement)) {
    const original = bySlug.get(slug)
    assert.ok(original, slug)
    const overlaid = find(slug)
    assert.strictEqual(overlaid.images, original.images)
    assert.strictEqual(overlaid.measurements, original.measurements)
    assert.deepEqual(overlaid.research.slice(0, original.research?.length ?? 0), original.research ?? [])
    assert.deepEqual(withProfileResearch(overlaid), overlaid)
    for (const finding of findings) {
      assert.ok(validProfileFinding(finding), finding.id)
      assert.ok((finding.related ?? []).every(item => item.slug !== slug && bySlug.has(item.slug)))
    }
    await new BreedModel(overlaid).validate()
  }
})

test('source protocols, duplicate citations and historical events are validated', () => {
  const sample = supplement.oldenburg.find(item => item.milestones)
  const [source] = sample.sources
  for (const url of ['javascript:alert(1)', 'http://example.com', 'https://user:pass@example.com/']) {
    assert.equal(validProfileFinding({ ...sample, sources: [{ ...source, url }] }), false)
  }
  assert.equal(validProfileFinding({ ...sample, sources: [source, source] }), false)
  assert.equal(validProfileFinding({ ...sample, sources: [{ ...source, accessedOn: '2026-02-30' }] }), false)
  assert.equal(validProfileFinding({ ...sample, milestones: [sample.milestones[1], sample.milestones[0]] }), false)
  assert.equal(validProfileFinding({ ...sample, related: [{ reason: 'Missing slug' }] }), false)
})

test('profile section selection hides missing data and retains scoped findings', () => {
  const sparse = profileSections(find('andravida'))
  assert.ok(sparse.some(section => section.id === 'conservation'))
  assert.ok(sparse.some(section => section.id === 'sources'))
  assert.ok(sparse.every(section => !['health', 'temperament', 'care'].includes(section.id)))
  const welsh = profileSections(find('welsh-pony'))
  assert.ok(welsh.find(section => section.id === 'characteristics').findings.some(item => item.status === 'conflicting'))
  const arabian = profileSections(find('arabian'))
  const { sources } = arabian.find(section => section.id === 'sources')
  assert.equal(new Set(sources.map(source => source.url)).size, sources.length)
  assert.ok(arabian.find(section => section.id === 'health').paragraphs.some(text => text.includes('SCID')))
})

test('breed metadata has unique canonical URLs and excludes missing social images', () => {
  const site = 'https://equira-eta.vercel.app'
  const records = breeds.map(breed => breedSeo(breed, site))
  assert.equal(new Set(records.map(item => item.canonical)).size, 207)
  assert.equal(new Set(records.map(item => item.title)).size, 207)
  assert.ok(records.every(item => item.structured.mainEntityOfPage === item.canonical && item.description))
  assert.match(breedSeo(find('arabian'), site).image, /arabian\.webp$/)
  assert.equal(breedSeo(find('andravida'), site).image, undefined)
})
