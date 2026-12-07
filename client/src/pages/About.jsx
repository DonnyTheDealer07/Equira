import { photoKey } from '@equira/shared/photos'
import { Link } from 'react-router-dom'
import { Eyebrow } from '../components/ui/Eyebrow.jsx'
import { Loading, Problem } from '../components/ui/CatalogStatus.jsx'
import { PageIntro } from '../components/ui/PageIntro.jsx'
import { Photo, PhotoCredit } from '../components/ui/Photo.jsx'
import { Sources } from '../components/ui/Sources.jsx'
import { useMedia } from '../hooks/useCatalog.js'
import { useSeo } from '../hooks/useSeo.js'
import { useFragmentScroll } from '../hooks/useFragmentScroll.js'
const references = [
  { title:'FAO · Domestic Animal Diversity Information System', url:'https://www.fao.org/dad-is/' },
  { title:'Oklahoma State University · Breeds of horses', url:'https://breeds.okstate.edu/horses' },
  { title:'SA Stud Book · Breeders’ societies', url:'https://studbook.co.za/societies.php' },
  { title:'UC Davis Veterinary Genetics Laboratory · Equine coat colour', url:'https://vgl.vetmed.ucdavis.edu/resources/horse-coat-color' },
]
export default function About() {
  const result = useMedia()
  useFragmentScroll()
  useSeo('About EQUIRA','Meet EQUIRA and find the research and photography credits behind this horse encyclopedia.')
  return <><PageIntro tag="About EQUIRA" title="Every Horse Has a Story" summary="An independent field guide to the horse, made for people who want to look a little closer." />
    <section className="wrap section">
      <div className="article-layout"><div className="article-body"><Eyebrow>Our mission</Eyebrow><h2>Explore the horse in context.</h2><p>EQUIRA celebrates the diversity of horses and ponies and the places and people that shaped them. Here you can compare a pair of breeds, explore the parts of a horse, or follow one story through centuries of change.</p>
      <p>Profiles cite their underlying records. Where reliable measurements or images are unavailable, the catalog leaves a gap so that readers can see the limits of the available evidence.</p><h3>Educational use</h3><p>The guides are for general learning. Ask a qualified equine veterinarian or farrier about an individual horse’s health and care.</p><Link className="button button-primary" to="/breeds">Browse the breed library</Link></div><Sources items={references} /></div>
      <section className="gallery" id="photography"><Eyebrow>Image credits</Eyebrow><h2>Photography</h2><p>The credits below link to each original and its reuse licence.</p>
        {result.loading && <Loading />}{result.error && <Problem error={result.error} retry={result.retry} />}
        {result.data && <div className="card-grid">{result.data.map(image => <figure key={photoKey(image)}><Photo image={image} /><figcaption><PhotoCredit image={image}/></figcaption></figure>)}</div>}
      </section>
    </section>
  </>
}
