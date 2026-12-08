import { writeFile } from 'node:fs/promises'
import { breeds } from '../shared/index.js'
import { measurementRecords } from '../shared/measurements.js'
import { auditFields, validSource } from '../shared/research.js'
import { withProfileResearch } from '../server/src/services/profile-research.js'
import progress from '../docs/breed-research-progress.json' with { type: 'json' }

const labels = [
  'Official or reported breed name', 'Alternative names', 'Country of origin', 'Geographic region', 'Breed classification',
  'Historical origins', 'Breed development', 'Physical characteristics', 'Typical height range', 'Typical weight range',
  'Lifespan', 'Temperament', 'Behaviour', 'Trainability', 'Common uses', 'Equestrian disciplines', 'Coat colours', 'Markings',
  'Feeding', 'Exercise', 'Grooming', 'General care', 'Health conditions', 'Genetic predispositions',
  'Environmental suitability', 'Conservation status', 'Population estimates', 'Verified photographs', 'Research references',
]
const statuses = ['verified', 'partially documented', 'conflicting', 'unavailable', 'not applicable']
const findingFields = {
  identity: ['officialName'], history: ['history', 'development'], conformation: ['characteristics'],
  coat: ['coatColours'], temperament: ['temperament'], performance: ['disciplines'], uses: ['commonUses'],
  care: ['generalCare'], exercise: ['exercise'], health: ['health'],
  conservation: ['conservation'], height: ['height'], weight: ['weight'], lifespan: ['lifespan'],
}
const rated = (value, status = 'partially documented') => value ? status : 'unavailable'
const normalize = value => value.normalize('NFKD').replace(/\p{Mark}/gu, '').toLowerCase()

function assessment(breed) {
  const national = breed.documentation?.national
  const sameOrigin = breed.originCountry.split(/\s*\/\s*/).includes(national?.country) && national?.classification !== 'Exotic'
  const measurements = dimension => {
    const records = measurementRecords(breed, dimension)
    if (records.some(record => record.kind === 'range' && record.basis !== 'standard' &&
        record.basis !== 'model' && validSource(record.source))) return 'verified'
    return rated(records.length)
  }
  const matchingName = national && [breed.name, ...breed.alternativeNames].some(name => normalize(name) === normalize(national.recordName))
  const result = {
    officialName: matchingName ? 'verified' : rated(breed.name),
    alternativeNames: rated(breed.alternativeNames.length),
    country: rated(breed.originCountry, sameOrigin && national.classification === 'Native' ? 'verified' : 'partially documented'),
    region: rated(breed.originRegion && breed.originRegion !== breed.originCountry),
    classification: rated(breed.breedType, national?.classification && sameOrigin ? 'verified' : 'partially documented'),
    history: rated(breed.history), development: rated(breed.history),
    characteristics: rated(breed.physicalCharacteristics),
    height: measurements('height'), weight: measurements('weight'), lifespan: rated(breed.lifespan),
    temperament: rated(breed.temperament), behaviour: rated(breed.temperament),
    trainability: rated(/trainab|will(ing|ingness) to work|learning/i.test(breed.temperament ?? '')),
    commonUses: rated(breed.commonUses.length || breed.historicalUses),
    disciplines: rated(breed.commonUses.some(use => /show|drive|driving|jump|dressage|reining|racing|endurance|eventing|polo|trail|sport|rodeo/i.test(use))),
    coatColours: rated(breed.coatColours.length), markings: rated(breed.markings.length),
    feeding: rated(/feed|forage|diet|graz/i.test(breed.careRequirements ?? '')),
    exercise: rated(breed.exerciseRequirements),
    grooming: rated(/groom|brush|wash|feather/i.test(breed.careRequirements ?? '')),
    generalCare: rated(breed.careRequirements), health: rated(breed.healthConsiderations),
    genetics: rated(/genetic|inherited|mutation|variant|allele/i.test(breed.healthConsiderations ?? '')),
    environment: 'unavailable',
    conservation: rated(national?.risk, 'verified'),
    population: rated(national?.population, national?.population?.reliability === 'not reliable' ? 'partially documented' : 'verified'),
    photographs: rated(breed.images.some(image => image.associatedBreed === breed.slug && image.photographer && image.license &&
      validSource({ url: image.sourceUrl, title: image.title })), 'verified'),
    references: rated(breed.sources.some(validSource), 'verified'),
  }
  for (const finding of breed.research ?? []) {
    let claims = finding.auditFields ?? findingFields[finding.field] ?? []
    if (finding.field === 'health' && /genetic|inherited|mutation|variant|allele/i.test(finding.text)) claims = [...claims, 'genetics']
    for (const field of claims) {
      if (finding.status === 'conflicting') result[field] = 'conflicting'
      else if (finding.status === 'documented' && result[field] !== 'conflicting' && finding.sources.some(validSource)) {
        const scopedField = finding.field === 'height' || finding.field === 'weight' || finding.id === 'p8-dadis-uses'
        if (!scopedField || result[field] === 'unavailable') result[field] = scopedField ? 'partially documented' : 'verified'
      } else if (finding.status === 'not-applicable' && result[field] === 'unavailable') result[field] = 'not applicable'
    }
  }
  return result
}

const check = new Map(progress.batches.flatMap(batch => batch.entries.map(entry => [entry.slug, { ...entry, batch: batch.batch }])))
const entries = breeds.map(breed => {
  const { batch, status, checkedOn, findingIds } = check.get(breed.slug)
  return { slug: breed.slug, name: breed.name, batch, nationalSource: status, ...(checkedOn && { checkedOn }),
    newFindings: findingIds, before: assessment(breed), after: assessment(withProfileResearch(breed)) }
})

function totals(stage, fields = auditFields) {
  return Object.fromEntries(statuses.map(status => [status,
    entries.reduce((count, entry) => count + fields.filter(field => entry[stage][field] === status).length, 0),
  ]))
}
const byField = auditFields.map((field, i) => ({ field, label: labels[i], before: totals('before', [field]), after: totals('after', [field]) }))
const report = { breeds: entries.length, fields: auditFields.length, assessedCells: entries.length * auditFields.length,
  totals: { before: totals('before'), after: totals('after') }, byField, entries }
const root = new URL('../docs/', import.meta.url)
await writeFile(new URL('breed-research-completeness.json', root), JSON.stringify(report, null, 2) + '\n')

const table = byField.map(row => '| ' + row.label + ' | ' + statuses.map(status => row.before[status] + ' → ' + row.after[status]).join(' | ') + ' |')
const unresolved = entries.map(({ slug, name, after }) => {
  const list = status => auditFields.filter(field => after[field] === status)
  return '| ' + slug + ' | ' + name + ' | ' + list('partially documented').join(', ') + ' | ' +
    list('conflicting').join(', ') + ' | ' + list('unavailable').join(', ') + ' | ' + list('not applicable').join(', ') + ' |'
})
await writeFile(new URL('BREED_RESEARCH_AUDIT.md', root), [
  '# EQUIRA breed research audit',
  '',
  'The review covers all ' + entries.length + ' catalog entries and ' + auditFields.length +
    ' fields per entry. The same rules apply to the prior catalog and the Phase 8 supplement. Status measures the evidence held by EQUIRA for the named field.',
  '',
  '- **Verified** indicates a cited finding, licensed photograph, or documented national record that directly supports the scoped field.',
  '- **Partially documented** indicates legacy catalog text with general references, a scoped report, or a measurement that does not establish a typical breed-wide range.',
  '- **Conflicting** flags a difference in registry limits or data too uncertain to reconcile. The profile retains the source and scope.',
  '- **Unavailable** means the reviewed catalog evidence did not establish the field.',
  '- **Not applicable** requires an explicit applicability finding.',
  '',
  'National risk labels and dated population figures are verified only for their reporting countries. Colour descriptions reflect phenotypes or registry criteria when specified. References indicate a usable citation, while the individual claim states record the strength of attribution.',
  '',
  '[Machine-readable before and after audit](breed-research-completeness.json) · [Batch progress and source links](breed-research-progress.json) · [Research guidelines](BREED_RESEARCH_GUIDELINES.md)',
  '',
  '## Field coverage, before → after',
  '',
  '| Field | Verified | Partial | Conflicting | Unavailable | N/A |',
  '| --- | ---: | ---: | ---: | ---: | ---: |',
  ...table,
  '',
  '## Open fields by breed',
  '',
  'Field keys correspond to the machine-readable report. An empty cell means that no field has that status for the entry.',
  '',
  '| Slug | Breed | Partially documented | Conflicting | Unavailable | Not applicable |',
  '| --- | --- | --- | --- | --- | --- |',
  ...unresolved,
  '',
].join('\n'))
console.log(JSON.stringify({ ...report, entries: undefined }, null, 2))
