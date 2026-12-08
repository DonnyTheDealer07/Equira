import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { BreedFindings, BreedReferences, NationalRecord, Paragraphs } from './BreedResearch.jsx'
import { BreedMeasurements } from './BreedMeasurements.jsx'
import { TopicSources } from '../ui/Sources.jsx'

const coatLinks = {
  bay: 'bay', 'dark bay': 'bay', black: 'black', chestnut: 'chestnut', grey: 'grey', gray: 'grey',
  palomino: 'palomino', buckskin: 'buckskin', dun: 'dun', roan: 'roan', cremello: 'cream',
  perlino: 'cream', pinto: 'pinto', piebald: 'pinto', skewbald: 'pinto', tobiano: 'pinto',
}

function CoatColours({ colours, markings }) {
  return <>
    {!!colours.length && <ul className="profile-coats" aria-label="Documented coat colours">
      {colours.map(colour => {
        const slug = coatLinks[colour.toLowerCase()]
        return <li key={colour}>{slug ? <Link to={'/coat-colours?colour=' + slug}>{colour}</Link> : colour}</li>
      })}
    </ul>}
    {!!markings.length && <p>{markings.join(' · ')}</p>}
    <Link className="text-link" to={'/coat-colours' + (markings.length ? '?colour=white-markings' : '')}>
      {markings.length ? 'Explore white markings' : 'Explore coat colours'} <ArrowUpRight size={15} aria-hidden="true" />
    </Link>
  </>
}

function SectionContent({ section, breed }) {
  if (section.id === 'sources') return <BreedReferences section={section} reviewed={breed.lastReviewed} />
  return <>
    <Paragraphs items={section.paragraphs} />
    {section.items?.length > 0 && <ul className={section.id === 'uses' ? 'profile-uses' : 'profile-facts'}>
      {section.items.map(item => <li key={item}>{item}</li>)}</ul>}
    {section.region && <div className="profile-distribution">
      <h3>Reported distribution</h3>
      <p>{section.region.names.join(', ')} ({section.region.year})</p>
      <TopicSources items={[breed.documentation.national.source]} />
    </div>}
    {section.id === 'coats' && <CoatColours colours={section.colours} markings={section.markings} />}
    {!!section.measurements?.length && <dl className="profile-measurements" aria-label="Documented measurements">
      {section.measurements.map(dimension => <BreedMeasurements key={dimension} dimension={dimension} breed={breed} />)}
    </dl>}
    {section.national && <NationalRecord record={section.national} />}
  </>
}

export function BreedProfileContent({ breed, sections }) {
  const researchAnchor = sections.find(section => section.findings?.length)?.id
  return <div className="profile-chapters">
    {sections.map(section => <section key={section.id} className="profile-chapter"
      aria-labelledby={section.id} data-reveal={section.id === 'sources' || section.id === 'history' ? '' : undefined}>
      <h2 id={section.id} tabIndex={-1}>{section.title}</h2>
      <div className="profile-chapter-content">
        <SectionContent section={section} breed={breed} />
        <BreedFindings items={section.findings ?? []} first={section.id === researchAnchor} />
        {section.id === 'temperament' && !breed.temperament?.includes('individual') && <p className="profile-context">Temperament and behaviour vary by individual.</p>}
        {section.id === 'health' && <p className="profile-context">A genetic predisposition indicates an increased likelihood. A veterinarian can advise on individual assessment and testing.</p>}
        {section.id === 'care' && <p className="profile-context">For general guidance, see the <Link to="/care">everyday horse care guide</Link>.</p>}
      </div>
    </section>)}
  </div>
}
