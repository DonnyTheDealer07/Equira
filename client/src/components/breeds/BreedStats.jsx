import { MapPin, Ruler, Scale } from 'lucide-react'
import { BreedMeasurements } from './BreedMeasurements.jsx'

export function BreedStats({ breed }) {
  return <dl className="breed-stats" aria-label="Origin and measurements" id="measurements"><div><dt><MapPin size={18} /> Origin</dt><dd>{breed.originCountry}{breed.originRegion && <small>{breed.originRegion}</small>}</dd></div>
      <BreedMeasurements breed={breed} dimension="height" icon={<Ruler size={18} />} />
      <BreedMeasurements breed={breed} dimension="weight" icon={<Scale size={18} />} /></dl>
}
