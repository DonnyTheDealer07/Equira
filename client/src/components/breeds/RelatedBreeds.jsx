import { useEffect, useRef, useState } from 'react'
import { BreedCard } from './BreedCard.jsx'
import { TopicSources } from '../ui/Sources.jsx'
import { useBreedLookup, useBreeds } from '../../hooks/useCatalog.js'
import { useEditorialMotion } from '../../animations/useEditorialMotion.js'

export function RelatedBreeds({ breed }) {
  const marker = useRef(null)
  const [nearby, setNearby] = useState(false)
  const evidence = new Map((breed.research ?? []).flatMap(finding =>
    (finding.related ?? []).map(item => [item.slug, { reason: item.reason, sources: finding.sources }])))
  const preferred = [...new Set([...evidence.keys(), ...(breed.relatedBreeds ?? [])])].filter(slug => slug !== breed.slug).slice(0, 3)
  const regional = !preferred.length && breed.breedType === 'Regional breed'
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearby(true)
        observer.disconnect()
      }
    }, { rootMargin: '600px' })
    observer.observe(marker.current)
    return () => observer.disconnect()
  }, [])

  return <div ref={marker} className="profile-related-slot">{nearby && (preferred.length
    ? <RelatedBySlug slugs={preferred} evidence={evidence} />
    : <RelatedByType breed={breed} regional={regional} />)}</div>
}

function RelatedBySlug({ slugs, evidence }) {
  return <RelatedCards heading="Related breeds" items={useBreedLookup(slugs).data ?? []} evidence={evidence} />
}

function RelatedByType({ breed, regional }) {
  const result = useBreeds({ ...(regional ? { origin: breed.originCountry } : { type: breed.breedType }), fields: 'card', limit: 4 })
  const others = (result.data?.items ?? []).filter(item => item.slug !== breed.slug)
  return <RelatedCards heading={regional ? 'From the same country' : 'Explore the same breed type'} items={others.slice(0, 3)}
    context={regional ? breed.originCountry : breed.breedType} />
}

function RelatedCards({ heading, items, context, evidence }) {
  const scope = useRef(null)
  useEditorialMotion(scope, items.map(item => item.slug).join(','))
  if (!items.length) return null
  return <section className="profile-related" aria-labelledby="related-breeds" ref={scope}>
    <h2 id="related-breeds">{heading}</h2>{context && <p>{context}</p>}
    <div className="card-grid">{items.map(item => {
      const relationship = evidence?.get(item.slug)
      return <div key={item.slug} data-reveal><BreedCard breed={item} />
        {relationship && <div className="profile-relationship">
          <p>{relationship.reason}</p><TopicSources items={relationship.sources} />
        </div>}
      </div>
    })}</div>
  </section>
}
