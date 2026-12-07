import { TopicSources } from '../ui/Sources.jsx'

const number = new Intl.NumberFormat('en')
function populationText({ min, max }) {
  if (min !== null && max !== null) return min === max ? number.format(min) : number.format(min) + '–' + number.format(max)
  if (min !== null) return 'At least ' + number.format(min)
  return max === null ? 'Not documented' : 'Up to ' + number.format(max)
}

function NationalRecord({ record }) {
  const population = record.population
  return <section className="national-record" aria-labelledby="national-record">
    <h3 id="national-record">National breed record</h3>
    <p>{record.recordName} in {record.country}. Population figures and risk classifications describe this reporting country.</p>
    <dl>
      {record.classification && <div><dt>National classification</dt><dd>{record.classification}</dd></div>}
      <div><dt>Conservation risk</dt><dd>{record.risk ?? 'Not documented'}</dd></div>
      <div><dt>{population ? 'Reported population (' + population.year + ')' : 'Reported population'}</dt>
        <dd>{population ? populationText(population) : 'Not documented'}
          {population?.method && <small>{population.method}</small>}
          {population?.reliability && <small>Source rating: {population.reliability}</small>}
        </dd></div>
      {record.herdbookYear && <div><dt>Herdbook year in this record</dt><dd>{record.herdbookYear}</dd></div>}
      {record.regions && <div><dt>Regions with recorded animals ({record.regions.year})</dt><dd>{record.regions.names.join(', ')}</dd></div>}
      {!!record.programmes.length && <div><dt>Reported programmes</dt><dd>{record.programmes.join(' · ')}</dd></div>}
    </dl>
    <TopicSources items={[record.source]} />
  </section>
}

export function BreedResearch({ documentation, findings = [] }) {
  const published = findings.filter(finding => finding.status === 'documented' || finding.status === 'conflicting')
  const gaps = findings.filter(finding => finding.status === 'undocumented' || finding.status === 'not-applicable')
  return <>
    {published.length > 0 && <section className="profile-findings" aria-labelledby="breed-research">
      <h3 id="breed-research">Breed research</h3>
      {published.map(finding => <article key={finding.id}>
        <h4>{finding.title}</h4>
        {finding.status === 'conflicting' && <small>Figure needs verification</small>}
        {finding.text.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        <TopicSources items={finding.sources} />
      </article>)}
    </section>}
    {documentation?.topics?.map(topic => <details className="breed-research" key={topic.title}>
      <summary>{topic.title}</summary>
      <p>{topic.text}</p>
      <TopicSources items={topic.sources} />
    </details>)}
    {documentation?.national && <NationalRecord record={documentation.national} />}
    {gaps.length > 0 && <details className="breed-research">
      <summary>Research gaps</summary>
      {gaps.map(gap => <section key={gap.id}>
        <h4>{gap.title}</h4><p>{gap.text}</p><TopicSources items={gap.sources} />
      </section>)}
    </details>}
  </>
}
