import { useRef } from 'react'
import { useHome } from '../hooks/useCatalog.js'
import { useSeo } from '../hooks/useSeo.js'
import { useEditorialMotion } from '../animations/useEditorialMotion.js'
import { BreedSpotlight } from '../components/home/BreedSpotlight.jsx'
import { ClosingCallout } from '../components/home/ClosingCallout.jsx'
import { EditorialFeature } from '../components/home/EditorialFeature.jsx'
import { FeaturedBreeds } from '../components/home/FeaturedBreeds.jsx'
import { Hero } from '../components/home/Hero.jsx'
import { HorseFact } from '../components/home/HorseFact.jsx'
import { HorseOfTheDay } from '../components/home/HorseOfTheDay.jsx'
import { LearningGuides } from '../components/home/LearningGuides.jsx'
import { dusk, hero, meadow } from '../components/home/homePhotos.js'

export default function Home() {
  const result = useHome()
  const scope = useRef(null)
  const catalog = result.data
  const liftedMeadow = catalog?.editorial?.find(image => image.localPath === meadow?.localPath) ?? meadow
  const liftedDusk = catalog?.editorial?.find(image => image.localPath === dusk?.localPath) ?? dusk
  useEditorialMotion(scope, catalog?.count)
  useSeo('Every Horse Has a Story', 'Explore horse breeds from around the world, their remarkable history and the science of equine care.', hero?.widePath ?? hero?.localPath)
  return <div ref={scope}>
    <Hero image={hero} />
    <FeaturedBreeds result={result} />
    <EditorialFeature image={liftedMeadow} />
    <HorseOfTheDay breed={catalog?.daily} />
    <LearningGuides />
    <HorseFact fact={catalog?.fact} />
    <BreedSpotlight breeds={catalog?.featured} />
    <ClosingCallout image={liftedDusk ?? hero} />
  </div>
}
