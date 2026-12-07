import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { Eyebrow } from '../ui/Eyebrow.jsx'

export function HorseFact({ fact }) {
  if (!fact) return null
  return <section className="fact-banner"><div className="wrap fact-inner"><Sparkles size={27} strokeWidth={1.3} /><div><Eyebrow>Did you know?</Eyebrow><h2>{fact.title}</h2><p>{fact.description}</p></div><Link className="button button-outline" to="/facts">More Horse Facts</Link></div></section>
}
