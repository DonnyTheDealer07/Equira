import { Link } from 'react-router-dom'
import { HorseMark } from '../ui/HorseMark.jsx'

export function Brand({ variant = 'header' }) {
  return <Link to="/" className={`brand brand--${variant}`} aria-label="EQUIRA home">
    <HorseMark />
    <span>EQUIRA</span>
  </Link>
}
