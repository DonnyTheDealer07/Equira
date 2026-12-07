import { Link } from 'react-router-dom'
import { Eyebrow } from '../ui/Eyebrow.jsx'
import { Photo, PhotoCredit } from '../ui/Photo.jsx'
import { featuredPhoto } from './homePhotos.js'

export function HorseOfTheDay({ breed }) {
  if (!breed) return null
  const dailyPhoto = featuredPhoto(breed)
  return <section className="section wrap"><div className="section-heading"><div><Eyebrow>From the field guide</Eyebrow><h2>Horse of the <em>Day</em></h2></div></div>
      <div className="day-card"><Photo image={dailyPhoto} /><div><span className="eyebrow">{breed.originCountry}</span><h3>{breed.name}</h3><p>{breed.description}</p><Link className="text-link" to={'/breeds/' + breed.slug}>Read the profile</Link>{dailyPhoto?.externalUrl && <p className="spotlight-credit"><PhotoCredit image={dailyPhoto} /></p>}</div></div>
    </section>
}
