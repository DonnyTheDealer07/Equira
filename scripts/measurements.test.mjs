import assert from 'node:assert/strict'
import test from 'node:test'
import { breeds } from '../shared/index.js'
import { formatMeasurement, matchesHeight, measurementLabel, measurementRecords, parseHands, validMeasurement } from '../shared/measurements.js'

test('missing and invalid measurements give no display records or height match', () => {
  assert.deepEqual(measurementRecords({}, 'height'), [])
  assert.deepEqual(measurementRecords({ measurements: [null] }, 'height'), [])
  assert.equal(validMeasurement({ dimension: '__proto__' }), false)
  const invalid = { dimension: 'height', kind: 'observation', value: 11, unit: 'cm' }
  assert.equal(validMeasurement(invalid), false)
  assert.equal(validMeasurement({ dimension: 'weight', kind: 'range', unit: 'kg', min: 500, max: 400 }), false)
  assert.equal(matchesHeight({ heightObservations: { Males: 0 } }, 14), false)
})

test('individual and national observations retain their reported sex without implying averages', () => {
  const observed = measurementRecords({ heightObservations: { Males: 164, Females: 164 } }, 'height')
  assert.deepEqual(observed.map(record => record.kind), ['observation', 'observation'])
  assert.deepEqual(observed.map(measurementLabel), ['Males · Reported observation', 'Females · Reported observation'])
  assert.deepEqual(formatMeasurement(observed[0]), { metric: '164 cm', secondary: '≈ 16.1 hh' })
  const cob = breeds.find(breed => breed.slug === 'cob-normand')
  assert.deepEqual(measurementRecords(cob, 'height').map(record => record.kind), ['range', 'observation', 'observation'])
  assert.deepEqual(measurementRecords(cob, 'weight').map(record => record.kind === 'range' ? [record.min, record.max] : record.value),
    [[550, 900], 650, 650])
  assert.ok(cob.measurements.every(record => record.source.url.startsWith('https://')))
})

test('legacy ranges and explicit means stay distinct and convert in both directions', () => {
  const shire = breeds.find(breed => breed.slug === 'shire')
  const [range, average] = measurementRecords(shire, 'height')
  assert.equal(average.kind, 'average')
  assert.deepEqual(formatMeasurement(range), { metric: '167.64–198.12 cm', secondary: '16.2–19.2 hh' })
  assert.deepEqual(formatMeasurement(average), { metric: '177.8 cm', secondary: '17.2 hh' })
  assert.deepEqual(formatMeasurement({ dimension: 'weight', kind: 'range', unit: 'lb', min: 900, max: 1100 }),
    { metric: '≈ 408.2–499 kg', secondary: '900–1100 lb' })
  assert.deepEqual(formatMeasurement({ dimension: 'weight', kind: 'average', unit: 'kg', value: 450 }),
    { metric: '450 kg', secondary: '≈ 992 lb' })
  assert.deepEqual(formatMeasurement({ dimension: 'height', kind: 'range', unit: 'cm', min: 145, max: 166 }),
    { metric: '145–166 cm', secondary: '≈ 14.1–16.1 hh' })
})

test('hands and inches match the displayed measurements and exclude standalone eligibility limits', () => {
  assert.equal(parseHands('14.2'), 14.5)
  assert.equal(parseHands('14.3'), 14.75)
  assert.equal(parseHands('14.4'), undefined)
  assert.deepEqual(formatMeasurement({ dimension: 'height', kind: 'typical', unit: 'hh', value: 14.5 }),
    { metric: '147.32 cm', secondary: '14.2 hh' })
  assert.equal(formatMeasurement({ dimension: 'height', kind: 'observation', unit: 'cm', value: 162.4 }).secondary, '≈ 16.0 hh')
  assert.equal(formatMeasurement({ dimension: 'height', kind: 'typical', unit: 'hh', value: 14.625 }).secondary, '14.2½ hh')
  const australianPony = breeds.find(breed => breed.slug === 'australian-pony')
  assert.equal(matchesHeight(australianPony, 14), false)
  assert.equal(matchesHeight({ measurements: [{ dimension: 'height', kind: 'typical', unit: 'hh', value: 14, basis: 'model' }] }, 14), false)
  assert.equal(matchesHeight({ measurements: [{ dimension: 'height', kind: 'range', unit: 'hh', min: 14, max: 15, basis: 'model' }] }, 14.5), false)
  assert.equal(matchesHeight({ measurements: [{ dimension: 'height', kind: 'range', unit: 'cm', min: 155, max: 172 }] }, 16.5), true)
  assert.equal(matchesHeight({ heightObservations: { Males: 164, Females: 150 } }, 15.5), false)
})
