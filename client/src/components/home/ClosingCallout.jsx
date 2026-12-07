import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'
import { HorseMark } from '../ui/HorseMark.jsx'
import { Photo } from '../ui/Photo.jsx'

export function ClosingCallout({ image }) {
  return <section className="closing-cta"><Photo image={image} use="hero" sizes="100vw" decorative /><div className="wrap"><HorseMark /><h2>Find your next favourite.</h2><Link className="button button-accent" to="/breeds"><BookOpen size={17} /> Open the Breed Library</Link>{image && <Link className="editorial-photo-credit" to="/about#photography">Photography by {image.photographer}</Link>}</div></section>
}
