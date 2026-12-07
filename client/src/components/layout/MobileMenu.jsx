import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Search, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { navigation } from './navigation.js'

export function MobileMenu({ learningActive, onSearch, onClose }) {
  const [learnOpen, setLearnOpen] = useState(learningActive)
  return <div className="mobile-panel">
    <div className="mobile-panel-header">
      <h2 id="site-dialog-title">Menu</h2>
      <div className="mobile-panel-actions">
        <button className="button-icon nav-icon" type="button" onClick={onSearch} aria-label="Search breeds">
          <Search size={20} aria-hidden="true" />
        </button>
        <button className="button-icon nav-icon" type="button" onClick={onClose} data-dialog-focus aria-label="Close menu">
          <X size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
    <nav aria-label="Main navigation">
      <ul className="mobile-links">{navigation.map(item => item.groups
        ? <li key={item.label} data-nav-reveal>
          <button type="button" className={learningActive ? 'mobile-item active' : 'mobile-item'}
            aria-expanded={learnOpen} aria-controls="mobile-learn" onClick={() => setLearnOpen(open => !open)}>
            {item.label} <ChevronDown size={20} aria-hidden="true" />
          </button>
          <div className="mobile-learn" id="mobile-learn" hidden={!learnOpen}>
            {item.groups.map(group => <div key={group.label}>
              <p>{group.label}</p>
              <ul>{group.links.map(link => <li key={link.path}><NavLink to={link.path}>{link.label}</NavLink></li>)}</ul>
            </div>)}
          </div>
        </li>
        : <li key={item.path} data-nav-reveal>
          <NavLink className="mobile-item" to={item.path} end={item.end}>
            {item.label} <ArrowUpRight size={18} aria-hidden="true" />
          </NavLink>
        </li>)}</ul>
    </nav>
  </div>
}
