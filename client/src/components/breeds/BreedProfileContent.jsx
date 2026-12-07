import { Link } from 'react-router-dom'
import { Eyebrow } from '../ui/Eyebrow.jsx'
import { Sources } from '../ui/Sources.jsx'
import { BreedResearch } from './BreedResearch.jsx'

export function BreedProfileContent({ breed }) {
  const fields = [
    ['History', breed.history], ['Physical characteristics', breed.physicalCharacteristics], ['Temperament', breed.temperament],
    ['Historical uses', breed.historicalUses], ['Modern disciplines & uses', breed.commonUses.join(', ')], ['Coat colours & markings', [...breed.coatColours, ...breed.markings].join(', ')],
    ['Grooming & care', breed.careRequirements], ['Exercise', breed.exerciseRequirements],
    ['Health considerations', breed.healthConsiderations], ['Lifespan', breed.lifespan],
  ].filter(([, value]) => value)
  const hasResearch = breed.research?.some(finding => finding.status === 'documented' || finding.status === 'conflicting')
  return <div className="article-layout">
        <div className="article-body"><Eyebrow>Breed profile</Eyebrow><h2>Get to know the {breed.name}</h2>
          {(hasResearch || breed.documentation?.national || !!breed.images.length) &&
            <nav className="profile-links" aria-label="On this profile">
              {hasResearch && <a href="#breed-research">Research</a>}
              {breed.documentation?.national && <a href="#national-record">National record</a>}
              {breed.images.length > 0 && <a href="#breed-photographs">Photographs</a>}
            </nav>}
          {fields.map(([label, value]) => <section key={label}><h3>{label}</h3>{value?.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</section>)}
          {!!breed.interestingFacts.length && <section><h3>Interesting facts</h3><ul>{breed.interestingFacts.map(fact => <li key={fact}>{fact}</li>)}</ul></section>}
          <BreedResearch documentation={breed.documentation} findings={breed.research} />
          {breed.lastReviewed && <p><small>Record updated <time dateTime={breed.lastReviewed}>{breed.lastReviewed}</time></small></p>}
        </div>
        <aside><Sources items={breed.sources} /><div className="sources care-link"><h3>Everyday horse care</h3><p>Care needs vary by age, health, workload and environment.</p><Link className="text-link" to="/care">Read the care guide</Link></div></aside>
      </div>
}
