import { Link } from 'react-router-dom'
import { useHealth } from '../../hooks/useCatalog.js'
import { Brand } from './Brand.jsx'
import { footerGroups } from './navigation.js'

export function Footer() {
  const health = useHealth()

  return <footer className="site-footer">
    <div className="wrap footer-grid">
      <div className="footer-brand">
        <Brand variant="footer" />
        <p>An independent encyclopedia of horse breeds, their history, and the people and places that shaped them.</p>
      </div>
      {footerGroups.map(group => <nav key={group.label} aria-label={`${group.label} footer links`} className="footer-links">
        <h2>{group.label}</h2>
        <ul>{group.links.map(link => <li key={link.path}><Link to={link.path}>{link.footerLabel ?? link.label}</Link></li>)}</ul>
      </nav>)}
    </div>
    <div className="wrap footer-end">
      <span>The Horse Encyclopedia</span>
      {health.error && <span className="catalog-notice catalog-notice--warning" role="status">Catalog connection unavailable</span>}
      {!health.error && health.mode === 'preview' && <span className="footer-preview">Local preview · bundled catalog data</span>}
    </div>
  </footer>
}
