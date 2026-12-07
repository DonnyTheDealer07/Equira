import { photoKey } from '@equira/shared/photos'
import { useRef } from 'react'
import { Eyebrow } from '../components/ui/Eyebrow.jsx'
import { Loading, Problem } from '../components/ui/CatalogStatus.jsx'
import { PageIntro } from '../components/ui/PageIntro.jsx'
import { Photo, PhotoCredit } from '../components/ui/Photo.jsx'
import { Sources } from '../components/ui/Sources.jsx'
import { useTimeline } from '../hooks/useCatalog.js'
import { useEditorialMotion } from '../animations/useEditorialMotion.js'
import { useSeo } from '../hooks/useSeo.js'
export default function History() {
  const result = useTimeline()
  const scope = useRef(null)
  useEditorialMotion(scope, result.data)
  useSeo('Horse History','From fossil horses to the Olympic arena, follow a timeline of the horse and its relationship with people.')
  return <div ref={scope}><PageIntro tag="The learning library" title="A History of Horses" summary="Follow the story from the earliest branches of the horse family to enduring traditions of work, travel and sport." />
  <section className="wrap section">{result.loading && <Loading />}{result.error && <Problem error={result.error} retry={result.retry} />}
    {result.data && <ol className="timeline">{result.data.map(event => <li key={event.slug} data-reveal><Eyebrow>{event.period}</Eyebrow><h2>{event.title}</h2><p>{event.description}</p>
      {event.images.map(image => <figure key={photoKey(image)}><Photo image={image} /><figcaption><PhotoCredit image={image}/></figcaption></figure>)}<Sources items={event.sources}/>
    </li>)}</ol>}
  </section></div>
}
