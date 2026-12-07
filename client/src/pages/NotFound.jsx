import { Link } from 'react-router-dom'
import { Eyebrow } from '../components/ui/Eyebrow.jsx'
import { HorseMark } from '../components/ui/HorseMark.jsx'
import { useSeo } from '../hooks/useSeo.js'
export default function NotFound() {
  useSeo('Page not found','This page could not be found.')
  return <div className="wrap state-panel missing"><HorseMark /><Eyebrow>404</Eyebrow><h1>Off the beaten path.</h1><p>We couldn’t find that page.</p><Link className="button button-primary" to="/breeds">Visit the breed library</Link></div>
}
