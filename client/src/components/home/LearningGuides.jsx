import { Link } from 'react-router-dom'
import { Heart, History, ScanLine } from 'lucide-react'
import { Eyebrow } from '../ui/Eyebrow.jsx'

const guides = [
  { icon: ScanLine, title: 'Anatomy', text: 'Explore how a horse is built, from the withers to the hooves.', path: '/anatomy' },
  { icon: History, title: 'History', text: 'Follow the horse through evolution, domestication and sport.', path: '/history' },
  { icon: Heart, title: 'Care & Welfare', text: 'Learn the everyday practices that support a healthy horse.', path: '/care' },
]

export function LearningGuides() {
  return <section className="learning section"><div className="wrap"><Eyebrow>The learning library</Eyebrow><h2>Get to know the <em>horse.</em></h2>
      <div className="guide-grid">{guides.map(({ icon: Icon, title, text, path }) => <Link className="guide-card" to={path} key={path}><Icon size={25} strokeWidth={1.4} /><h3>{title}</h3><p>{text}</p><span className="text-link">Explore {title.toLowerCase()}</span></Link>)}</div>
    </div></section>
}
