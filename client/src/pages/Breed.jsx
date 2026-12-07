import { useParams } from 'react-router-dom'
import { Loading, Problem } from '../components/ui/CatalogStatus.jsx'
import { Photo, PhotoCredit } from '../components/ui/Photo.jsx'
import { photoKey, photoSources } from '@equira/shared/photos'
import { BreedHeader } from '../components/breeds/BreedHeader.jsx'
import { BreedStats } from '../components/breeds/BreedStats.jsx'
import { BreedProfileContent } from '../components/breeds/BreedProfileContent.jsx'
import { BreedGallery } from '../components/breeds/BreedGallery.jsx'
import { RelatedBreeds } from '../components/breeds/RelatedBreeds.jsx'
import { RequestError } from '../services/catalogApi.js'
import { useBreed } from '../hooks/useCatalog.js'
import { useSeo } from '../hooks/useSeo.js'
import { useFragmentScroll } from '../hooks/useFragmentScroll.js'
import NotFound from './NotFound.jsx'

export default function Breed() {
  const { slug = '' } = useParams()
  const result = useBreed(slug)
  const breed = result.data
  useFragmentScroll(Boolean(breed))
  const image = breed?.images[0]
  const photoUrl = photoSources(image, 'hero')[0]?.url
  useSeo(breed?.name ?? 'Breed profile', breed?.description ?? 'Read about this breed in the EQUIRA encyclopedia.', photoUrl, breed ? {
    '@context': 'https://schema.org', '@type': 'Article', headline: breed.name, description: breed.description,
    about: { '@type': 'Thing', name: breed.name }, ...(photoUrl && import.meta.env.VITE_SITE_URL ? { image: new URL(photoUrl, import.meta.env.VITE_SITE_URL).href } : {}),
  } : undefined)
  if (result.loading) return <Loading />
  if (!breed) return result.error instanceof RequestError && result.error.status === 404
    ? <NotFound /> : <div className="wrap section"><Problem error={result.error} retry={result.retry} /></div>
  return <>
    <BreedHeader breed={breed} />
    <section className="wrap section">
      <BreedStats breed={breed} />
      <BreedProfileContent breed={breed} />
      <BreedGallery images={breed.images} />
      {breed.illustrations?.length > 0 && <section className="gallery photo-archive" aria-labelledby="historical-illustrations">
        <h2 id="historical-illustrations">Historical Illustrations</h2>
        <div className="card-grid">{breed.illustrations.map(illustration => <figure key={photoKey(illustration)}>
          <Photo image={illustration} />
          <figcaption><PhotoCredit image={illustration} /></figcaption>
        </figure>)}</div>
      </section>}
      <RelatedBreeds slug={slug} type={breed.breedType} preferred={breed.relatedBreeds} />
    </section>
  </>
}
