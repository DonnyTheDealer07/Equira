import { BreedCard } from './BreedCard.jsx'
import { useBreedLookup, useBreeds } from '../../hooks/useCatalog.js'

export function RelatedBreeds({ slug, type, preferred }) {
  if (preferred.length) return <RelatedBySlug slugs={preferred.slice(0, 3)} />
  return <RelatedByType slug={slug} type={type} />
}

function RelatedBySlug({ slugs }) {
  return <RelatedCards items={useBreedLookup(slugs).data ?? []} />
}

function RelatedByType({ slug, type }) {
  const result = useBreeds({ type, limit: 4 })
  const others = (result.data?.items ?? []).filter(item => item.slug !== slug)
  return <RelatedCards items={others.slice(0, 3)} />
}

function RelatedCards({ items }) {
  if (!items.length) return null
  return <section className="gallery"><h2>Related breeds</h2><div className="card-grid">{items.map(item => <BreedCard breed={item} key={item.slug} />)}</div></section>
}
