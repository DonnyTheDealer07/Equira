import { useCallback, useEffect, useRef, useState } from 'react'
import { Menu, Search } from 'lucide-react'
import { matchPath, NavLink, useLocation } from 'react-router-dom'
import { Brand } from './Brand.jsx'
import { GlobalSearch } from './GlobalSearch.jsx'
import { LearnMegaMenu } from './LearnMegaMenu.jsx'
import { MobileMenu } from './MobileMenu.jsx'
import { SiteDialog } from './SiteDialog.jsx'
import { learningLinks, mobileNavigationQuery, navigation } from './navigation.js'

export function Navbar() {
  const location = useLocation()
  const searchButton = useRef(null)
  const menuButton = useRef(null)
  const [overlay, setOverlay] = useState({ location, name: null })
  const active = overlay.location === location ? overlay.name : null
  const learningActive = learningLinks.some(link => matchPath(link.path, location.pathname))

  if (overlay.location !== location) setOverlay({ location, name: null })

  const closeLearn = useCallback(() => {
    setOverlay(current => current.name === 'learn' ? { ...current, name: null } : current)
  }, [])

  useEffect(() => {
    const compact = matchMedia(mobileNavigationQuery)
    function resetForLayout(event) {
      if (!active) return
      setOverlay({ location, name: null })
      if (active !== 'learn' || event.matches) {
        // Wait until the dialog has left the top layer and the new controls are visible.
        requestAnimationFrame(() => {
          const target = event.matches && active !== 'search' ? menuButton.current : searchButton.current
          target?.focus({ preventScroll: true })
        })
      }
    }
    compact.addEventListener('change', resetForLayout)
    return () => compact.removeEventListener('change', resetForLayout)
  }, [active, location])

  function open(name) {
    setOverlay({ location, name })
  }

  function dismissModal() {
    open(null)
    const button = active === 'mobile' ? menuButton : searchButton
    button.current?.focus({ preventScroll: true })
  }

  const modal = active === 'mobile' || active === 'search'
  return <header className="site-header">
    <div className="wrap nav-wrap">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(item => item.groups
          ? <LearnMegaMenu key={item.label} active={learningActive} open={active === 'learn'}
            onClose={closeLearn} onToggle={() => open(active === 'learn' ? null : 'learn')} />
          : <NavLink key={item.path} className="nav-item" to={item.path} end={item.end}
            aria-current={matchPath(item.path, location.pathname) ? 'page' : 'location'}>{item.label}</NavLink>)}
      </nav>
      <div className="nav-actions">
        <button ref={searchButton} className="nav-search-trigger" type="button" aria-label="Search breeds"
          aria-haspopup="dialog" aria-controls={active === 'search' ? 'site-dialog' : undefined} aria-expanded={active === 'search'}
          onClick={() => open('search')}>
          <Search size={20} aria-hidden="true" /> <span>Search breeds</span>
        </button>
        <button ref={menuButton} className="button-icon nav-icon menu-toggle" type="button" aria-label="Open menu"
          aria-haspopup="dialog" aria-controls={active === 'mobile' ? 'site-dialog' : undefined} aria-expanded={active === 'mobile'}
          onClick={() => open('mobile')}>
          <Menu size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
    {modal && <SiteDialog kind={active} onDismiss={dismissModal}>{close => active === 'mobile'
      ? <MobileMenu learningActive={learningActive} onSearch={() => open('search')} onClose={close} />
      : <GlobalSearch onMenu={() => open('mobile')} onClose={close} />}</SiteDialog>}
  </header>
}
