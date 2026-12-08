import { Link } from 'react-router-dom'
import { Photo, PhotoCredit } from '../ui/Photo.jsx'
import { BreedMeasurements } from '../breeds/BreedMeasurements.jsx'

const rows = [
  ['Origin', breed => breed.originCountry], ['Type', breed => breed.breedType],
  ['Height', breed => <BreedMeasurements breed={breed} dimension="height" compact />],
  ['Weight', breed => <BreedMeasurements breed={breed} dimension="weight" compact />],
  ['Lifespan', breed => breed.lifespan],
  ['Conservation', breed => {
    const record = breed.documentation?.national
    return record?.risk ? record.risk + ' · ' + record.country + ' (FAO DAD-IS)' : null
  }],
  ['Coat colours', breed => breed.coatColours.join(', ')],
  ['Common uses', breed => breed.commonUses.join(', ')], ['Physical characteristics', breed => breed.physicalCharacteristics],
  ['Temperament', breed => breed.temperament],
]

export function ComparisonTable({ breeds }) {
  return <div className="compare-scroll" tabIndex={0} aria-label="Scroll the comparison table horizontally if needed"><table className="compare-table">
        <thead><tr><th scope="col">Characteristic</th>{breeds.map(breed => <th scope="col" key={breed.slug}><Photo image={breed.images[0]} use="thumbnail" sizes="(max-width: 768px) 180px, (max-width: 1440px) 23vw, 330px" /><Link className="comparison-breed-link" to={'/breeds/' + breed.slug}>{breed.name}</Link>{breed.images[0] && <details className="comparison-photo-credit"><summary>Photo credit</summary><PhotoCredit image={breed.images[0]} /></details>}</th>)}</tr></thead>
        <tbody>{rows.map(([label, read]) => <tr key={label}><th scope="row">{label}</th>{breeds.map(breed => <td key={breed.slug}>{read(breed) || 'Not documented'}</td>)}</tr>)}</tbody>
      </table></div>
}
