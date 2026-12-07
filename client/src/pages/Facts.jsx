import { useEffect, useRef, useState } from 'react'
import { Shuffle, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { photoKey } from '@equira/shared/photos'
import { Eyebrow } from '../components/ui/Eyebrow.jsx'
import { Loading, Problem } from '../components/ui/CatalogStatus.jsx'
import { PageIntro } from '../components/ui/PageIntro.jsx'
import { Photo, PhotoCredit } from '../components/ui/Photo.jsx'
import { Sources } from '../components/ui/Sources.jsx'
import { queryPath, request } from '../services/catalogApi.js'
import { useFacts, useHome } from '../hooks/useCatalog.js'
import { useSeo } from '../hooks/useSeo.js'
export default function Facts() {
  const result = useFacts()
  const home = useHome()
  const [category,setCategory] = useState('')
  const [random,setRandom] = useState()
  const [error,setError] = useState()
  const [busy,setBusy] = useState(false)
  const pending = useRef(null)
  useEffect(() => () => pending.current?.abort(), [])
  const categories = [...new Set(result.data?.map(item => item.category))].sort()
  const displayed = result.data?.filter(item => !category || item.category === category)
  const daily = category ? undefined : home.data?.fact
  const featured = random ?? daily ?? displayed?.[0]
  useSeo('Horse Facts','Discover sourced horse facts about anatomy, history, coats and more.')
  async function shuffle() {
    const controller = new AbortController()
    pending.current = controller
    setBusy(true); setError(undefined)
    try {
      const response = await request(queryPath('/facts/random', { category, exclude: featured?.slug }), controller.signal)
      if (!controller.signal.aborted) setRandom(response.data)
    }
    catch (error) { if (!controller.signal.aborted && error instanceof Error) setError(error) }
    finally { if (!controller.signal.aborted) { pending.current = null; setBusy(false) } }
  }
  function switchCategory(value) {
    pending.current?.abort()
    setBusy(false); setError(undefined); setRandom(undefined); setCategory(value)
  }
  return <><PageIntro tag="The learning library" title="Remarkable Horse Facts" summary="Short reads for curious people, from what lies beneath a hoof to how a coat gets its colour." />
    <section className="wrap section">
      {result.loading && <Loading />}{result.error && <Problem error={result.error} retry={result.retry} />}
      {featured && <div className="featured-fact"><Sparkles size={26} /><div aria-live="polite"><Eyebrow>{random ? 'Random fact' : daily ? 'Fact of the day' : 'Featured fact'}</Eyebrow><h2>{featured.title}</h2><p>{featured.description}</p><Sources items={featured.sources} /></div>
        <button className="button button-outline" type="button" onClick={shuffle} disabled={busy} aria-busy={busy}><Shuffle size={17} /> {busy ? 'Finding a fact…' : 'Surprise Me'}</button></div>}
      {error && <Problem error={error} retry={shuffle} />}
      {!!categories.length && <div className="choice-row fact-categories">{['',...categories].map(item => <button type="button" className="chip" key={item} aria-pressed={item === category} onClick={() => switchCategory(item)}>{item || 'All facts'}</button>)}</div>}
      <div className="card-grid">{displayed?.map(item => <article className="fact-card" key={item.slug}><Eyebrow>{item.category}</Eyebrow><h3>{item.title}</h3><p>{item.description}</p>
        {item.images?.map(image => <figure className="support-photo" key={photoKey(image)}><Photo image={image} use="card" /><figcaption><PhotoCredit image={image} /></figcaption></figure>)}
        <details><summary>Sources and related reading</summary><Sources items={item.sources} />{item.relatedBreeds.map(slug => <Link className="text-link" to={'/breeds/'+slug} key={slug}>Related breed profile</Link>)}</details>
      </article>)}</div>
    </section>
  </>
}
