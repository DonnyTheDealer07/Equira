import { Eyebrow } from './Eyebrow.jsx'

export function PageIntro({ tag, title, summary }) {
  return <section className="page-intro"><div className="wrap"><Eyebrow>{tag}</Eyebrow><h1>{title}</h1><p className="lead">{summary}</p></div></section>
}
