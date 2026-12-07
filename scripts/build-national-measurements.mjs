import { readFile, writeFile } from 'node:fs/promises'
import records from '../shared/data/national-records.json' with { type: 'json' }
import { validMeasurement } from '../shared/measurements.js'

const checkedOn = process.argv[2]
if (!/^\d{4}-\d\d-\d\d$/.test(checkedOn ?? '')) throw new Error('Supply the review date as YYYY-MM-DD.')
const dimensions = {
  height: ['cm', 'WitherHeightMales', 'WitherHeightfemales'],
  weight: ['kg', 'WeightMales', 'WeightFemales'],
}
const hold = {
  'highland-pony': { WitherHeightfemales: 'The female figure of 112 cm is 35 cm below the male report. The record gives no sample descriptions to explain the difference.' },
  kathiawari: { WitherHeightfemales: 'The female figure of 118 cm has no age or sample description and needs confirmation.' },
  'kerry-bog-pony': { WitherHeightMales: 'The male field contains 11, which is inconsistent with centimetres and may have been entered in hands.',
    WitherHeightfemales: 'The female field contains 10, which is inconsistent with centimetres and may have been entered in hands.' },
}
const output = {}
for (const [slug, record] of Object.entries(records)) {
  const input = new URL('../.media-work/dad-is/' + slug + '.json', import.meta.url)
  const { url, data } = JSON.parse(await readFile(input, 'utf8'))
  if (url !== record.source.url || data.species !== 'Horse') throw new Error('National source mismatch for ' + slug)
  const morphology = data.details?.Morphology?.Morphology
  const reviewed = {}
  for (const [dimension, [unit, male, female]] of Object.entries(dimensions)) {
    const observations = {}
    const issues = []
    for (const [sex, key] of [['Males', male], ['Females', female]]) {
      const value = morphology?.[key]
      if (value == null || value === '') continue
      if (hold[slug]?.[key]) issues.push(hold[slug][key])
      else if (validMeasurement({ dimension, unit, kind: 'observation', value })) observations[sex] = value
      else issues.push('The ' + sex.toLowerCase() + ' field contains an implausible ' + dimension + ' in the reported unit.')
    }
    reviewed[dimension] = { observations, ...(issues.length ? { issues } : {}) }
  }
  output[slug] = reviewed
}
await writeFile(new URL('../shared/data/national-measurements.json', import.meta.url),
  JSON.stringify({ checkedOn, records: output }, null, 2) + '\n')
console.log(Object.keys(output).length + ' national morphology records reviewed.')
