import { photoKey } from '@equira/shared/photos'
import { useSearchParams } from 'react-router-dom'
import { Eyebrow } from '../components/ui/Eyebrow.jsx'
import { Loading, Problem } from '../components/ui/CatalogStatus.jsx'
import { PageIntro } from '../components/ui/PageIntro.jsx'
import { Photo, PhotoCredit } from '../components/ui/Photo.jsx'
import { Sources } from '../components/ui/Sources.jsx'
import { useColours } from '../hooks/useCatalog.js'
import { useSeo } from '../hooks/useSeo.js'
export default function Coats() {
  const result = useColours()
  const [params, setParams] = useSearchParams()
  const slug = params.get('colour') ?? 'bay'
  const selected = result.data?.find(item => item.slug === slug) ?? result.data?.[0]
  useSeo('Coat Colours','Explore base colours, dilutions, markings and the genetics of horse coats.')
  return <><PageIntro tag="The learning library" title="Coat Colours" summary="Explore how pigments, dilution and white patterns create the variety we see in horses." />
  <section className="wrap section">{result.loading && <Loading />}{result.error && <Problem error={result.error} retry={result.retry} />}
    {result.data && <div className="coat-layout"><div className="coat-choices" aria-label="Coat colours">{result.data.map(item =>
      <button key={item.slug} type="button" aria-pressed={selected?.slug === item.slug} onClick={() => setParams({ colour: item.slug }, { replace: true, preventScrollReset: true })}><span style={{ backgroundColor:item.swatch }} />{item.name}</button>)}</div>
      {selected && <article className="coat-detail" aria-live="polite"><Eyebrow>Coat colour explorer</Eyebrow><h2>{selected.name}</h2><p className="lead">{selected.description}</p>
        {selected.images.length ? selected.images.map(image => <figure key={photoKey(image)}><Photo image={image} /><figcaption><PhotoCredit image={image} /></figcaption></figure>) : <div className="coat-swatch" style={{backgroundColor:selected.swatch}} role="img" aria-label={`Illustrative ${selected.name} swatch`} />}
        <h3>Genetics</h3><p>{selected.genetics}</p><h3>Examples</h3><p>{selected.examples.join(' · ')}</p><Sources items={selected.sources}/></article>}
    </div>}
  </section></>
}
