const CM_PER_INCH = 2.54
const KG_PER_POUND = 0.45359237
export const measurementKinds = ['range', 'average', 'observation', 'typical', 'minimum', 'maximum']
export const measurementBases = ['standard', 'population', 'individual', 'reference', 'model']
const units = { height: ['cm', 'hh'], weight: ['kg', 'lb'] }
const order = ['range', 'typical', 'average', 'minimum', 'maximum', 'observation']

function toMetric(unit, value) {
  if (unit === 'hh') return value * 4 * CM_PER_INCH
  if (unit === 'lb') return value * KG_PER_POUND
  return value
}

export function validMeasurement(record) {
  if (!record || typeof record !== 'object') return false
  const { dimension, unit, kind, basis, value, min, max } = record
  if (!Object.hasOwn(units, dimension) || !units[dimension].includes(unit) || !measurementKinds.includes(kind) ||
      (basis != null && !measurementBases.includes(basis))) return false
  const plausible = amount => Number.isFinite(amount) && toMetric(unit, amount) >= (dimension === 'height' ? 20 : 5)
    && toMetric(unit, amount) <= (dimension === 'height' ? 250 : 2000)
  return kind === 'range'
    ? value == null && plausible(min) && plausible(max) && min < max
    : min == null && max == null && plausible(value)
}

export function measurementRecords(breed, dimension) {
  const records = (breed.measurements ?? []).filter(record => record?.dimension === dimension && validMeasurement(record))
  const range = dimension === 'height' ? breed.heightRange : breed.weightRange
  const observations = dimension === 'height' ? breed.heightObservations : breed.weightObservations
  const matching = (kind, basis) => records.some(record => record.kind === kind && record.basis === basis)
  const legacy = []
  if (range) {
    const basis = range.kind === 'breed standard' ? 'standard' : 'reference'
    const base = { dimension, unit: range.unit, basis }
    const kind = range.min === range.max ? 'typical' : 'range'
    if (!matching(kind, basis)) legacy.push({ ...base, ...(kind === 'range' ? { kind, min: range.min, max: range.max } : { kind, value: range.min }) })
    if (range.mean != null && !matching('average', basis)) legacy.push({ ...base, kind: 'average', value: range.mean })
  }
  for (const [sex, value] of Object.entries(observations ?? {})) {
    const unit = dimension === 'height' ? 'cm' : 'kg'
    if (records.some(record => record.kind === 'observation' && record.value === value && record.unit === unit && record.sex === sex)) continue
    legacy.push({ dimension, kind: 'observation', unit, sex, value })
  }
  return [...records, ...legacy.filter(validMeasurement)].sort((a, b) =>
    Number(a.basis === 'model') - Number(b.basis === 'model') || order.indexOf(a.kind) - order.indexOf(b.kind))
}

export function parseHands(notation) {
  const match = /^([1-9]|1\d|2[0-4])(?:\.([0-3]))?$/.exec(notation)
  return match ? Number(match[1]) + Number(match[2] ?? 0) / 4 : undefined
}

export function heightIntervals(breed) {
  return measurementRecords(breed, 'height').filter(record =>
    record.kind !== 'minimum' && record.kind !== 'maximum' && record.basis !== 'model').map(record => {
    const inches = value => Math.round(record.unit === 'hh' ? value * 4 : value / CM_PER_INCH)
    return record.kind === 'range' ? [inches(record.min), inches(record.max)] : [inches(record.value), inches(record.value)]
  })
}

export function matchesHeight(breed, decimalHands) {
  const inches = decimalHands * 4
  return heightIntervals(breed).some(([min, max]) => min <= inches && max >= inches)
}

export function measurementLabel({ kind, basis, sex }) {
  const label = {
    range: basis === 'standard' ? 'Breed standard range' : basis === 'population' ? 'Reported population range' : 'Typical range',
    typical: basis === 'model' ? 'Published model reference' : 'Reported typical value',
    average: 'Documented average',
    observation: 'Reported observation',
    minimum: basis === 'standard' ? 'Breed standard minimum' : 'Reported minimum',
    maximum: basis === 'standard' ? 'Breed standard maximum' : 'Reported maximum',
  }[kind]
  return sex ? `${sex} · ${label}` : label
}

function handsText(inches) {
  const hands = Math.floor(inches / 4)
  const remainder = inches - hands * 4
  const fraction = remainder % 1
  const symbol = { 0: '', 0.25: '¼', 0.5: '½', 0.75: '¾' }[fraction]
  return `${hands}.${Math.floor(remainder)}${symbol}`
}

function round(value, places) {
  return String(Number(value.toFixed(places)))
}

export function formatMeasurement(record) {
  const { dimension, unit, kind } = record
  const values = kind === 'range' ? [record.min, record.max] : [record.value]
  const metric = values.map(value => unit === 'cm' || unit === 'kg' ? String(value) : round(toMetric(unit, value), dimension === 'height' ? 2 : 1))
  const roundHands = unit === 'cm' || (unit === 'hh' && values.some(value => !Number.isInteger(value * 16)))
  const secondary = values.map(value => dimension === 'height'
    ? handsText(unit === 'cm' ? Math.round(value / CM_PER_INCH) : roundHands ? Math.round(value * 4) : value * 4)
    : unit === 'lb' ? String(value) : round(value / KG_PER_POUND, 0))
  const approximate = dimension === 'height' ? roundHands : unit === 'kg'
  return {
    metric: `${unit === 'lb' ? '≈ ' : ''}${[...new Set(metric)].join('–')} ${dimension === 'height' ? 'cm' : 'kg'}`,
    secondary: `${approximate ? '≈ ' : ''}${[...new Set(secondary)].join('–')} ${dimension === 'height' ? 'hh' : 'lb'}`,
  }
}
