import { Link } from 'react-router-dom'
import { Eyebrow } from '../ui/Eyebrow.jsx'
import { Photo } from '../ui/Photo.jsx'

export function EditorialFeature({ image }) {
  return <section className="editorial split-feature" data-reveal>
      <Photo image={image} sizes="(max-width: 720px) 100vw, 50vw" />
      <div className="split-copy"><Eyebrow>Beyond the breed</Eyebrow><h2>Discover the world <em>of horses.</em></h2><p>What can the angle of an ear tell you? How does a coat change with age? A closer look reveals the details that make horses such remarkable animals.</p><Link className="button button-outline" to="/behaviour">Read Their Body Language</Link>{image && <Link className="editorial-photo-credit" to="/about#photography">Photography by {image.photographer}</Link>}</div>
    </section>
}
