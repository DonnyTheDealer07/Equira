import { Link } from 'react-router-dom'
import { ArrowDown } from 'lucide-react'
import { Eyebrow } from '../ui/Eyebrow.jsx'
import { Photo } from '../ui/Photo.jsx'

export function Hero({ image }) {
  return <section className="hero">
      <div className="hero-image" data-parallax><Photo image={image} use="hero" priority sizes="100vw" /></div>
      <div className="hero-wash" />
      <div className="wrap hero-body">
        <div data-enter><Eyebrow>The horse encyclopedia</Eyebrow></div>
        <h1 data-enter>Every Horse<br />Has a <em>Story.</em></h1>
        <p data-enter>Discover the breeds, history and quiet wonder of the horse. An illustrated field guide for the endlessly curious.</p>
        <div className="button-row" data-enter><Link className="button button-accent" to="/breeds">Explore the Breeds</Link><Link className="button button-outline" to="/history">Discover Their Story</Link></div>
      </div>
      <div className="wrap hero-bottom"><a href="#breed-library"><ArrowDown size={14} /> Scroll to explore</a>{image && <Link className="hero-credit" to="/about#photography">Photography by {image.photographer}</Link>}</div>
    </section>
}
