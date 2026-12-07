import { photoKey } from '@equira/shared/photos'
import { Link } from 'react-router-dom'
import { Loading, Problem } from '../components/ui/CatalogStatus.jsx'
import { PageIntro } from '../components/ui/PageIntro.jsx'
import { Photo, PhotoCredit } from '../components/ui/Photo.jsx'
import { Sources, TopicSources } from '../components/ui/Sources.jsx'
import { useArticle } from '../hooks/useCatalog.js'
import { useSeo } from '../hooks/useSeo.js'
import { useFragmentScroll } from '../hooks/useFragmentScroll.js'

const intro = {
  care: { title: 'Horse Care & Welfare', summary: 'Daily routines, a suitable environment and attentive people are the foundations of good horse care.' },
  behaviour: { title: 'Reading Horse Behaviour', summary: 'Learn to interpret the signals horses give through posture, expression, movement and sound.' },
}
export default function Article({ slug }) {
  const result = useArticle(slug)
  const entry = result.data
  useFragmentScroll(Boolean(entry))
  useSeo(intro[slug].title, intro[slug].summary, entry?.images[0]?.externalUrl ?? entry?.images[0]?.localPath)
  return <><PageIntro tag="The learning library" {...intro[slug]} /><div className="wrap section">
    {result.loading && <Loading />}{result.error && <Problem error={result.error} retry={result.retry} />}
    {entry && <>{entry.images[0] && <figure className="article-hero"><Photo image={entry.images[0]} use="hero" priority sizes="90vw" /><figcaption><PhotoCredit image={entry.images[0]} /></figcaption></figure>}
      <div className="article-layout"><div className="article-body">{entry.content.map((section,index) => <section id={'topic-' + (index+1)} key={section.title}><h2>{section.title}</h2><p>{section.text}</p><TopicSources items={section.sources ?? []} /></section>)}</div><aside>
        <nav className="sources" aria-label="Sections in this guide"><h3>In this guide</h3><ul>{entry.content.map((section,index) => <li key={section.title}><a href={'#topic-' + (index+1)}>{section.title}</a></li>)}</ul></nav>
        {entry.images.slice(1).map(image => <figure className="support-photo" key={photoKey(image)}><Photo image={image} use="card" /><figcaption><PhotoCredit image={image} /></figcaption></figure>)}
        <Sources items={entry.sources} /><div className="sources"><h3>Related reading</h3><Link className="text-link" to={slug === 'care' ? '/behaviour' : '/care'}>{slug === 'care' ? 'Horse behaviour' : 'Horse care & welfare'}</Link></div>
      </aside></div>
    </>}
  </div></>
}
