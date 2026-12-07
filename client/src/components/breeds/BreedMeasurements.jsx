import { formatMeasurement, measurementLabel, measurementRecords } from '@equira/shared/measurements'

export function BreedMeasurements({ breed, dimension, icon, compact = false }) {
  const records = measurementRecords(breed, dimension)
  const content = records.length ? <ul className="measurement-list">
    {records.map((record, index) => {
      const { metric, secondary } = formatMeasurement(record)
      const next = records[index + 1]
      const sharesContext = next && record.source?.url === next.source?.url && record.scope === next.scope && record.method === next.method
      return <li className={sharesContext ? 'measurement-shared-context' : undefined} key={record.id ?? index}>
        <span className="measurement-label">{measurementLabel(record)}</span>
        <div className="measurement-values"><strong>{metric}</strong><span className="measurement-secondary">{secondary}</span></div>
        {!compact && !sharesContext && <>
          {record.scope && <small>{record.scope}</small>}
          {record.method && <small>{record.method}</small>}
          {record.source && <small><a href={record.source.url} target="_blank" rel="noreferrer">{record.source.title}</a></small>}
        </>}
      </li>
    })}
  </ul> : 'Not documented'
  if (compact) return content
  return <div><dt>{icon}{dimension === 'height' ? 'Height' : 'Weight'}</dt><dd>{content}</dd></div>
}
