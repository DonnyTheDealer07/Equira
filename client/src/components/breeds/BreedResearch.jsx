import { TopicSources } from '../ui/Sources.jsx'

const number = new Intl.NumberFormat('en')
function populationText({ min, max }) {
  if (min != null && max != null) return min === max ? number.format(min) : number.format(min) + '–' + number.format(max)
  return min != null ? 'At least ' + number.format(min) : 'Up to ' + number.format(max)
}

export function NationalRecord({ record }) {
  const population = record.population
  const hasCount = population && (population.min != null || population.max != null)
  return <div className="national-record">
    <h3 id="national-record">National breed record</h3>
    <p>{record.recordName} in {record.country}, as reported to FAO DAD-IS.</p>
    <dl>
      {record.classification && <div><dt>National classification</dt><dd>{record.classification}</dd></div>}
      {record.risk && <div><dt>National risk classification</dt><dd>{record.risk}</dd></div>}
      {hasCount && <div><dt>Reported population, {population.year}</dt>
        <dd>{populationText(population)}
          {population.method && <small>{population.method}</small>}
          {population.reliability && <small>Source rating of {population.reliability}</small>}
        </dd></div>}
      {record.herdbookYear && <div><dt>Herdbook year in this record</dt><dd>{record.herdbookYear}</dd></div>}
      {!!record.programmes?.length && <div><dt>Reported programmes</dt><dd>{record.programmes.join(' · ')}</dd></div>}
    </dl>
    <TopicSources items={[record.source]} />
  </div>
}

export function Paragraphs({ items }) {
  return items.flatMap((text, index) => text.split(/\n\s*\n/).map((paragraph, line) => <p key={index + '-' + line}>{paragraph}</p>))
}

function Finding({ item }) {
  return <article className="profile-finding">
    <h3>{item.title}</h3>
    {item.status === 'conflicting' && <p className="profile-conflict">Conflicting or uncertain evidence</p>}
    <Paragraphs items={[item.text]} />
    {item.milestones?.length >= 2 && <ol className="profile-timeline">
      {item.milestones.map(({ year, text }) => <li key={year}><time dateTime={String(year)}>{year}</time><span>{text}</span></li>)}
    </ol>}
    <TopicSources items={item.sources} />
  </article>
}

export function BreedFindings({ items, first }) {
  if (!items.length) return null
  return <div className="profile-findings" id={first ? 'breed-research' : undefined}>
    {items.map(item => <Finding key={item.id} item={item} />)}
  </div>
}

export function BreedReferences({ section, reviewed }) {
  return <>
    <p>Source links appear next to individual research findings. Catalog summaries draw on the references below.</p>
    {section.sources.length > 0 && <TopicSources items={section.sources} details />}
    {section.topics.map(topic => <details className="breed-research" key={topic.title}>
      <summary>{topic.title}</summary>
      <Paragraphs items={[topic.text]} />
      <TopicSources items={topic.sources} />
    </details>)}
    <details className="breed-research">
      <summary>Research coverage</summary>
      <p>Coverage varies by topic. Omitted topics have limited or unavailable breed-specific evidence. Dated estimates describe the reporting area and year.</p>
      {section.gaps.map(gap => <Finding key={gap.id} item={gap} />)}
    </details>
    {reviewed && <p className="profile-reviewed"><small>Catalog record reviewed <time dateTime={reviewed}>{reviewed}</time></small></p>}
  </>
}
