import { photoKey } from '@equira/shared/photos'
import { useState } from 'react'
import { AnatomyDiagram } from '../components/learning/AnatomyDiagram.jsx'
import { Eyebrow } from '../components/ui/Eyebrow.jsx'
import { Loading, Problem } from '../components/ui/CatalogStatus.jsx'
import { PageIntro } from '../components/ui/PageIntro.jsx'
import { Photo, PhotoCredit } from '../components/ui/Photo.jsx'
import { Sources, TopicSources } from '../components/ui/Sources.jsx'
import { useArticle } from '../hooks/useCatalog.js'
import { useSeo } from '../hooks/useSeo.js'

const layers = [
  { label:'Body parts', points:[['Poll',178,49,'Upper part of the head just behind the ears.'],['Muzzle',87,125,'The region around the mouth and nostrils.'],['Withers',300,122,'The ridge above the shoulders where height is measured.'],['Barrel',392,206,'The trunk behind the shoulder, which contains the rib cage.'],['Croup',537,139,'The top of the hindquarters, near the base of the tail.'],['Hock',569,298,'A group of joints in the hind limb.'],['Fetlock',286,353,'The joint between the cannon bone and long pastern bone.']] },
  { label:'Skeleton', points:[['Skull',148,90,'The bones of the head protect the brain and support the teeth and jaws.'],['Scapula',254,164,'The shoulder blade lies against the rib cage.'],['Rib cage',370,176,'The ribs protect the organs in the chest and move with breathing.'],['Pelvis',526,158,'The pelvis transmits force from the hind limbs to the trunk.'],['Cannon bone',288,317,'The long bone between the knee or hock and the fetlock.']] },
  { label:'Muscles', points:[['Neck muscles',239,117,'These help support and move the head and neck.'],['Shoulder muscles',275,193,'These suspend the trunk between the forelimbs and move the shoulder.'],['Abdominal muscles',390,216,'These support the abdomen and stabilise the trunk.'],['Gluteal muscles',523,174,'These extend the hip and contribute to propulsion.']] },
  { label:'Hoof', points:[['Coronary band',351,150,'The tissue where much of the hoof wall grows.'],['Hoof wall',286,225,'Tough outer horn that bears load and protects deeper structures.'],['Frog (sole view)',550,241,'A triangular structure on the underside between the heels.']] },
  { label:'Digestion', points:[['Oesophagus',228,146,'A muscular tube that carries feed to the stomach.'],['Stomach',343,172,'The stomach receives feed and begins digestion with acid and enzymes.'],['Small intestine',416,189,'Enzymes digest nutrients, many of which are absorbed here.'],['Cecum',480,213,'A pouch at the start of the hindgut where microbes ferment fibre.'],['Large colon',381,231,'Here fermentation continues and water is absorbed.']] },
  { label:'Respiration', points:[['Nostril',93,113,'An external opening to the upper airway.'],['Trachea',243,146,'The windpipe carries air towards the lungs.'],['Lungs',353,182,'Oxygen enters the blood and carbon dioxide leaves it through the lungs.']] },
]



export default function Anatomy() {
  const [layer, setLayer] = useState(0)
  const [part, setPart] = useState(0)
  const result = useArticle('anatomy')
  const current = layers[layer]
  const [name,,,detail] = current.points[part]
  useSeo('Horse Anatomy', 'Explore horse anatomy with a labelled illustration and a guide to six equine body systems.')
  return <><PageIntro tag="The learning library" title="Horse Anatomy" summary="Get to know the body of a horse. Choose a system, then select a point on the illustration." />
    <section className="wrap section">
      <div className="choice-row" aria-label="Body systems">{layers.map((item,index) => <button type="button" className="chip" key={item.label} aria-pressed={index === layer} onClick={() => { setLayer(index); setPart(0) }}>{item.label}</button>)}</div>
      <div className="anatomy-workspace"><div className="anatomy-diagram"><AnatomyDiagram layer={layer} />{current.points.map(([name,x,y],index) =>
        <button type="button" className="diagram-point" key={name} style={{ left: x / 7 + '%', top: y / 4 + '%' }} aria-label={`${index + 1}. ${name} on diagram`} aria-pressed={part === index} onClick={() => setPart(index)}>{index + 1}</button>)}</div>
        <div className="anatomy-labels"><Eyebrow>{current.label}</Eyebrow><div className="choice-row">{current.points.map(([name],index) => <button type="button" className="chip" key={name} aria-pressed={part === index} onClick={() => setPart(index)}>{index+1}. {name}</button>)}</div><div aria-live="polite"><h2>{name}</h2><p>{detail}</p></div></div>
      </div>
      <p className="caption">Schematic illustration. Positions and proportions are approximate.</p>
      {result.loading && <Loading />}{result.error && <Problem error={result.error} retry={result.retry} />}
      {result.data && <div className="article-layout"><div className="article-body">{result.data.content.map(section => <section key={section.title}><h3>{section.title}</h3><p>{section.text}</p><TopicSources items={section.sources ?? []} /></section>)}</div>
        <aside>{result.data.images.map(image => <figure className="support-photo" key={photoKey(image)}><Photo image={image} use="card" /><figcaption><PhotoCredit image={image} /></figcaption></figure>)}<Sources items={result.data.sources} /></aside></div>}
    </section>
  </>
}
