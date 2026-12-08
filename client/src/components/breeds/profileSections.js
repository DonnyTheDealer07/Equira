import { validSource } from '@equira/shared/research'
import { measurementRecords } from '@equira/shared/measurements'

const text = value => typeof value === 'string' && value.trim()
const fields = {
  overview: ['identity', 'facts'],
  history: ['history', 'breeding'],
  characteristics: ['conformation', 'height', 'weight'],
  temperament: ['temperament'],
  uses: ['uses', 'performance'],
  coats: ['coat'],
  care: ['care', 'exercise'],
  health: ['health'],
  conservation: ['conservation'],
}

export function profileSections(breed) {
  const national = breed.documentation?.national
  const measurements = ['height', 'weight'].filter(dimension => measurementRecords(breed, dimension).length)
  const candidates = [
    { id: 'overview', title: 'Overview', items: breed.interestingFacts, region: national?.regions },
    { id: 'history', title: 'History & heritage', label: 'History', paragraphs: [breed.history] },
    { id: 'characteristics', title: 'Physical characteristics', label: 'Characteristics', paragraphs: [breed.physicalCharacteristics], measurements },
    { id: 'temperament', title: 'Temperament & behaviour', label: 'Temperament', paragraphs: [breed.temperament] },
    { id: 'uses', title: 'Uses & disciplines', label: 'Uses', items: breed.commonUses, paragraphs: [breed.historicalUses] },
    { id: 'coats', title: 'Coat colours & markings', label: 'Coat colours', colours: breed.coatColours, markings: breed.markings },
    { id: 'care', title: 'Care & management', label: 'Care', paragraphs: [breed.careRequirements, breed.exerciseRequirements] },
    { id: 'health', title: 'Health & genetics', label: 'Health', paragraphs: [breed.healthConsiderations] },
    { id: 'conservation', title: 'Conservation', national },
  ]
  const findings = breed.research ?? []
  const narrative = findings.filter(item => item.status === 'documented' || item.status === 'conflicting')
  const gaps = findings.filter(item => item.status === 'undocumented' || item.status === 'not-applicable')
  const sections = candidates.map(section => ({
    ...section,
    paragraphs: (section.paragraphs ?? []).filter(text),
    findings: narrative.filter(finding => fields[section.id].includes(finding.field)),
  })).filter(section => section.paragraphs.length || section.items?.length || section.findings.length || section.region ||
    section.colours?.length || section.markings?.length || section.national || section.measurements?.length)
  const topics = breed.documentation?.topics ?? []
  const sources = new Map()
  const candidatesForSources = [...(breed.sources ?? []), ...topics.flatMap(item => item.sources),
    ...findings.flatMap(item => item.sources), ...(breed.measurements ?? []).map(item => item.source), national?.source]
  for (const source of candidatesForSources.filter(validSource)) {
    const saved = sources.get(source.url)
    sources.set(source.url, { ...saved, ...source })
  }
  if (sources.size || gaps.length || topics.length) {
    sections.push({ id: 'sources', title: 'Research & references', label: 'Sources', sources: [...sources.values()], gaps, topics })
  }
  return sections
}
