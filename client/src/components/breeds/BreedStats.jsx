import { Clock3, Globe2, Leaf, Ruler, Scale } from 'lucide-react'
import { BreedMeasurements } from './BreedMeasurements.jsx'

export function BreedStats({ breed }) {
  const national = breed.documentation?.national
  return <dl className="breed-stats" aria-label="Key breed statistics" id="measurements" data-enter-visible>
    <div>
      <dt><Globe2 size={17} aria-hidden="true" /> Origin</dt>
      <dd>{breed.originCountry}{breed.originRegion !== breed.originCountry && <small>{breed.originRegion}</small>}</dd>
    </div>
    <BreedMeasurements breed={breed} dimension="height" summary icon={<Ruler size={17} aria-hidden="true" />} />
    <BreedMeasurements breed={breed} dimension="weight" summary icon={<Scale size={17} aria-hidden="true" />} />
    {breed.lifespan && <div><dt><Clock3 size={17} aria-hidden="true" /> Lifespan</dt><dd>{breed.lifespan}</dd></div>}
    {national?.risk && <div><dt><Leaf size={17} aria-hidden="true" /> Conservation</dt>
      <dd>{national.risk}<small>{national.country} · FAO DAD-IS</small></dd></div>}
  </dl>
}
