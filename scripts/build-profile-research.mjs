import { readFile, writeFile } from 'node:fs/promises'
import catalog from '../shared/data/breeds.json' with { type: 'json' }
import nationalRecords from '../shared/data/national-records.json' with { type: 'json' }
import { breedAliases, breedCorrections } from '../shared/data/breed-research.js'
import { validProfileFinding } from '../shared/research.js'
import { editorialResearch } from './phase-08-editorial-research.mjs'

const root = new URL('../.media-work/phase-08-national/', import.meta.url)
const { batches } = JSON.parse(await readFile(new URL('progress.json', root), 'utf8'))
const output = {}
const progress = []
const format = new Intl.ListFormat('en', { type: 'conjunction' })
const useLabels = {
  Dressage: ['dressage'], Racing: ['racing'], RidingSport: ['riding sport', 'equestrian sport'],
  Tourism: ['tourism'], TouristAttraction: ['tourism'], AnimalTherapy: ['animal-assisted therapy'],
  RidingWork: ['working under saddle', 'work riding'], DraughtPower: ['draught work', 'draft work'],
  Transport: ['transport'], Carting: ['carting'], Herding: ['herding livestock', 'herding', 'cattle work', 'ranch work'],
  PackBaggage: ['carrying packs', 'pack work'], VegetationManagement: ['vegetation management'],
  ReligiousCeremonies: ['religious ceremonies'], FireProtection: ['fire prevention'],
}
const normalize = value => value.normalize('NFKD').replace(/\p{Mark}/gu, '').trim().toLowerCase()

function nationalFindings(breed, record, details, checkedOn) {
  const { country, recordName } = record
  const source = { ...record.source, publisher: 'FAO DAD-IS', accessedOn: checkedOn }
  const finding = (id, field, title, text, auditFields) => ({
    id, field, title, text, auditFields, sources: [source], status: 'documented', checkedOn,
  })
  const activeUses = new Set(Object.values(details.General.Uses ?? {}).flatMap(group =>
    Object.entries(group ?? {}).filter(([, value]) => value === true).map(([key]) => key)))
  const alreadyUsed = new Set(breed.commonUses.map(normalize))
  const uses = Object.entries(useLabels).filter(([key, labels]) =>
    activeUses.has(key) && !labels.some(label => alreadyUsed.has(label))).map(([, [label]]) => label)
  const aliases = Object.values(details.General.OtherNames ?? {}).map(item => item.OtherNames?.trim()).filter(name =>
    name && name.length > 1 && name.length < 70 && /^[\p{L}\p{M}'’. -]+$/u.test(name))
  const known = new Set([breed.name, recordName, ...breed.alternativeNames].map(normalize))
  const extraNames = [...new Set(aliases)].filter(name => !known.has(normalize(name)))
  const originReport = breed.originCountry.split(/\s*\/\s*/).includes(country) && record.classification !== 'Exotic'
  const findings = []
  if (originReport && uses.length) {
    findings.push(finding('p8-dadis-uses', 'uses', 'Uses recorded in ' + country,
      'The national return to FAO identifies ' + format.format([...new Set(uses)]) + ' among the uses of this population.',
      ['commonUses', ...(activeUses.has('Dressage') || activeUses.has('Racing') || activeUses.has('RidingSport') ? ['disciplines'] : [])]))
  }
  if (originReport && extraNames.length) {
    findings.push(finding('p8-dadis-names', 'identity', 'Names in the ' + country + ' return',
      'The national record lists ' + format.format(extraNames) + ' as ' + (extraNames.length === 1 ? 'another name.' : 'other names.'),
      ['alternativeNames']))
  }
  return findings
}

for (const { batch, entries } of batches) {
  const reviewed = []
  for (const evidence of entries) {
    const { slug, status } = evidence
    const breed = catalog.find(item => item.slug === slug)
    const findings = [...(editorialResearch[slug] ?? [])]
    if (status === 'matched') {
      const { data } = JSON.parse(await readFile(new URL(slug + '.json', root), 'utf8'))
      const record = nationalRecords[slug]
      findings.push(...nationalFindings({
        ...breed, ...breedCorrections[slug], alternativeNames: [...breed.alternativeNames, ...(breedAliases[slug] ?? [])],
      }, record, data.details, evidence.checkedOn))
    }
    if (findings.length) {
      const slugs = new Set(catalog.map(breed => breed.slug))
      if (new Set(findings.map(item => item.id)).size !== findings.length ||
          findings.some(item => !validProfileFinding(item) || item.related?.some(relation => !slugs.has(relation.slug) || relation.slug === slug))) {
        throw new Error('Invalid supplemental research for ' + slug)
      }
      output[slug] = findings
    }
    reviewed.push({ ...evidence, findingIds: findings.map(item => item.id),
      complementarySources: [...new Set((editorialResearch[slug] ?? []).flatMap(item => item.sources.map(source => source.url)))] })
  }
  progress.push({ batch, entries: reviewed })
}
if (progress.flatMap(batch => batch.entries).map(entry => entry.slug).join(',') !== catalog.map(breed => breed.slug).join(',')) {
  throw new Error('The national-source review must account for every catalog slug.')
}
const write = (path, content) => writeFile(new URL(path, import.meta.url), JSON.stringify(content, null, 2) + '\n')
await write('../shared/data/phase-08-research.json', output)
await write('../docs/breed-research-progress.json', { batches: progress })
console.log(Object.keys(output).length, 'breeds with publication-ready additions;', Object.values(output).flat().length, 'new findings')
