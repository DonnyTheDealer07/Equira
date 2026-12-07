import { Suspense, useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { Loading } from '../ui/CatalogStatus.jsx'
import { Footer } from './Footer.jsx'
import { Navbar } from './Navbar.jsx'

export default function Layout() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const previous = useRef(location)
  const main = useRef(null)

  useLayoutEffect(() => {
    const before = previous.current
    previous.current = location
    if (before.pathname === location.pathname) return
    main.current?.focus({ preventScroll: true })
    if (navigationType !== 'POP' && !location.hash) window.scrollTo(0, 0)
  }, [location, navigationType])

  return <div className="site-shell">
    <a className="skip" href="#main" onClick={event => {
      event.preventDefault()
      main.current.focus()
    }}>Skip to content</a>
    <Navbar />
    <main id="main" ref={main} tabIndex={-1}>
      <Suspense fallback={<Loading />}><Outlet /></Suspense>
    </main>
    <Footer />
  </div>
}
