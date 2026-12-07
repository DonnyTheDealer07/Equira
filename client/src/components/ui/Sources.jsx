import { BookOpen } from 'lucide-react'

export function Sources({ items }) {
  if (!items.length) return null
  return <div className="sources"><h3><BookOpen size={17} /> Sources</h3><ul>{items.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.title}</a></li>)}</ul></div>
}

export function TopicSources({ items }) {
  if (!items.length) return null
  return <ul className="topic-sources" aria-label="References">{items.map(item =>
    <li key={item.url}><a href={item.url} target="_blank" rel="noreferrer">{item.title}</a></li>
  )}</ul>
}
