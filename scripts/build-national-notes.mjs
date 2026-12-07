import { readFile, writeFile } from 'node:fs/promises'
import breeds from '../shared/data/breeds.json' with { type: 'json' }

const cache = new URL('../.media-work/dad-is/', import.meta.url)
const output = new URL('../shared/data/national-records.json', import.meta.url)
const checkedOn = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Johannesburg' }).format(new Date())
const currentYear = Number(checkedOn.slice(0, 4))
const previous = JSON.parse(await readFile(output, 'utf8').catch(() => '{}'))
const records = {}
const riskLabels = {
  critical: 'Critical', criticalMaintained: 'Critical-maintained', endangered: 'Endangered',
  endangeredMaintained: 'Endangered-maintained', vulnerable: 'Vulnerable', notAtRisk: 'Not at risk', extinct: 'Extinct',
}
const methods = new Set(['census at breed level', 'survey at breed level', 'established animal registration system'])
const countryNames = { BEL: 'Belgium', ISL: 'Iceland' }
const positive = number => Number.isSafeInteger(number) && number > 0 ? number : null
const validYear = year => Number.isInteger(year) && year >= 1600 && year <= currentYear

function population(rows) {
  const valid = Object.values(rows ?? {}).flatMap(row => {
    if ((row.deleted && row.deleted !== 'N') || !validYear(row.year)) return []
    // A species-level total cannot be treated as a breed count.
    if (row.populationFiguresBasedOn?.includes('species level')) return []
    const min = positive(row.populationSizeMin)
    const max = positive(row.populationSizeMax)
    if ((!min && !max) || (min && max && min > max)) return []
    const method = methods.has(row.populationFiguresBasedOn) ? row.populationFiguresBasedOn : null
    const reliability = ['reliable', 'very reliable', 'not reliable'].includes(row.reliability) ? row.reliability : null
    return [{ year: row.year, min, max, method, reliability }]
  })
  valid.sort((a, b) => b.year - a.year || Number(Boolean(b.method)) - Number(Boolean(a.method)))
  return valid[0] ?? null
}

function regions(features) {
  const places = new Map()
  for (const feature of Object.values(features ?? {})) {
    if (typeof feature.admNameLevel1 !== 'string' || !feature.admNameLevel1.trim()) continue
    for (const entry of Object.values(feature.years ?? {})) {
      if (!validYear(entry.year) || !positive(entry.populationSize)) continue
      const names = places.get(entry.year) ?? new Set()
      names.add(feature.admNameLevel1.trim())
      places.set(entry.year, names)
    }
  }
  if (!places.size) return null
  const year = Math.max(...places.keys())
  return { year, names: [...places.get(year)].sort((a, b) => a.localeCompare(b, 'en')) }
}

for (const breed of breeds) {
  const cached = JSON.parse(await readFile(new URL(breed.slug + '.json', cache), 'utf8').catch(() => 'null'))
  const source = breed.sources.find(item => item.url === cached?.url)
  if (!source || cached.data.breed !== decodeURIComponent(new URL(source.url).pathname.split('/').at(-1))) {
    if (previous[breed.slug]) records[breed.slug] = previous[breed.slug]
    continue
  }
  const { details, breed: recordName, country: code } = cached.data
  if (new URL(source.url).pathname.split('/')[5] !== code) throw new Error('Reporting country mismatch for ' + breed.slug)
  const label = source.title.match(/\(([^()]+)\)$/)?.[1]
  if (!label) throw new Error('Missing reporting country for ' + breed.slug)
  const country = countryNames[label] ?? label
  const origin = details.OriginAndDevelopment ?? {}
  const programme = details.BreedingProgramme ?? {}
  const herdbook = Number(origin.HerdbookEstablished)
  const classification = ['Exotic', 'Locally adapted', 'Native'].includes(origin.BreedClassification) ? origin.BreedClassification : null
  const programmes = [
    origin.Herdbook === 'y' && 'Herdbook reported',
    programme.breedingProgrammeImplemented === 'Yes' && 'Breeding programme reported',
    details.Conservation?.InVivoProgramme?.Programme?.isInPlace === true && 'Live-animal conservation programme reported',
    details.Conservation?.Cryo?.Programme?.isInPlace === true && 'Gene-bank programme reported',
  ].filter(Boolean)
  records[breed.slug] = {
    country, recordName, source: { ...source, title: source.title.replace('(' + label + ')', '(' + country + ')') }, checkedOn, classification,
    risk: riskLabels[details.General?.Risk?.breedRiskDetail] ?? null,
    population: population(details.Population), herdbookYear: validYear(herdbook) ? herdbook : null,
    programmes, regions: regions(details.Geodistribution?.Features),
  }
}
await writeFile(output, JSON.stringify(records, null, 2) + '\n')
console.log(Object.keys(records).length, 'national records;',
  Object.values(records).filter(item => item.population).length, 'with population figures')
