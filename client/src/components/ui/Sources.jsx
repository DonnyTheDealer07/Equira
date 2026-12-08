import { BookOpen } from 'lucide-react'
import { validSource } from '@equira/shared/research'

function validLinks(items) {
  return [...new Map(items.filter(validSource).map(item => [item.url, item])).values()]
}

export function Sources({ items }) {
  const links = validLinks(items)
  if (!links.length) return null
  return <div className="sources"><h3><BookOpen size={17} aria-hidden="true" /> Sources</h3><ul>{links.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.title}</a></li>)}</ul></div>
}

export function TopicSources({ items, details = false }) {
  const links = validLinks(items)
  if (!links.length) return null
  return <ul className={details ? 'topic-sources profile-source-list' : 'topic-sources'} aria-label="References">{links.map(item =>
    <li key={item.url}><a href={item.url} target="_blank" rel="noreferrer">{item.title}</a>
      {details && (item.publisher || item.accessedOn) && <small>
        {item.publisher}{item.publisher && item.accessedOn && ' · '}
        {item.accessedOn && <>Accessed <time dateTime={item.accessedOn}>{item.accessedOn}</time></>}
      </small>}</li>
  )}</ul>
}
