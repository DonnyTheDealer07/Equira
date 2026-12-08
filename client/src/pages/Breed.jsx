import { useMemo, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { Loading, Problem } from '../components/ui/CatalogStatus.jsx'
import { Photo, PhotoCredit } from '../components/ui/Photo.jsx'
import { photoKey } from '@equira/shared/photos'
import { breedSeo } from '@equira/shared/breed-seo'
import { BreedHeader } from '../components/breeds/BreedHeader.jsx'
import { BreedStats } from '../components/breeds/BreedStats.jsx'
import { BreedProfileContent } from '../components/breeds/BreedProfileContent.jsx'
import { BreedSectionNavigation } from '../components/breeds/BreedSectionNavigation.jsx'
import { profileSections } from '../components/breeds/profileSections.js'
import { RelatedBreeds } from '../components/breeds/RelatedBreeds.jsx'
import { RequestError } from '../services/catalogApi.js'
import { useBreed } from '../hooks/useCatalog.js'
import { useSeo } from '../hooks/useSeo.js'
import { useFragmentScroll } from '../hooks/useFragmentScroll.js'
import { useEditorialMotion } from '../animations/useEditorialMotion.js'
import NotFound from './NotFound.jsx'
import '../styles/pages/breed-entry.css'
import '../styles/components/breed-gallery.css'

function BreedEntry({ breed }) {
  const sections = useMemo(() => profileSections(breed), [breed])
  const scope = useRef(null)
  useEditorialMotion(scope, breed.slug)
  return <article className="profile-entry" ref={scope}>
    <BreedHeader breed={breed} />
    <div className="wrap wrap--wide"><BreedStats breed={breed} /></div>
    {sections.length > 0 && <BreedSectionNavigation sections={sections} />}
    <div className="wrap wrap--wide profile-body">
      <BreedProfileContent breed={breed} sections={sections} />
      {breed.illustrations?.length > 0 && <section className="gallery photo-archive" aria-labelledby="historical-illustrations">
        <h2 id="historical-illustrations">Historical Illustrations</h2>
        <div className="card-grid">{breed.illustrations.map(illustration => <figure key={photoKey(illustration)}>
          <Photo image={illustration} />
          <figcaption><PhotoCredit image={illustration} /></figcaption>
        </figure>)}</div>
      </section>}
      <RelatedBreeds breed={breed} />
    </div>
  </article>
}

export default function Breed() {
  const { slug = '' } = useParams()
  const result = useBreed(slug)
  const breed = result.data
  useFragmentScroll(Boolean(breed), true)
  const seo = breed && breedSeo(breed, import.meta.env.VITE_SITE_URL)
  useSeo(seo?.title ?? 'Breed profile', seo?.description ?? 'Read about this breed in the EQUIRA encyclopedia.',
    seo?.image, seo?.structured, seo?.imageAlt)
  if (result.loading) return <Loading />
  if (!breed) return result.error instanceof RequestError && result.error.status === 404
    ? <NotFound /> : <div className="wrap section"><Problem error={result.error} retry={result.retry} /></div>
  return <BreedEntry key={breed.slug} breed={breed} />
}
