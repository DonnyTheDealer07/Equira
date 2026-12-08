import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export function BreedSectionNavigation({ sections }) {
  const { hash, state } = useLocation()
  const bar = useRef(null)
  const list = useRef(null)
  const [active, setActive] = useState(sections[0]?.id)
  useLayoutEffect(() => {
    const headings = sections.map(({ id }) => document.getElementById(id)).filter(Boolean)
    const linked = headings.find(heading => '#' + heading.id === hash)
    let frame = 0
    function update() {
      const navigation = bar.current
      if (!navigation) return
      const line = navigation.getBoundingClientRect().bottom + 26
      const linkedTop = linked?.getBoundingClientRect().top
      if (linkedTop >= line - 26 && linkedTop < Math.min(innerHeight / 2, line + 120)) {
        setActive(linked.id)
        return
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) {
        setActive(headings.at(-1)?.id)
        return
      }
      const index = headings.findLastIndex(heading => heading.getBoundingClientRect().top <= line)
      setActive(headings[Math.max(0, index)]?.id)
    }
    function check() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    check()
    addEventListener('scroll', check, { passive: true })
    addEventListener('resize', check)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', check)
      removeEventListener('resize', check)
    }
  }, [hash, sections])

  useEffect(() => {
    const track = list.current
    const link = track?.querySelector('[aria-current="location"]')
    if (!link || track.matches(':focus-within')) return
    const frame = track.getBoundingClientRect()
    const item = link.getBoundingClientRect()
    track.scrollLeft += Math.min(0, item.left - frame.left) || Math.max(0, item.right - frame.right)
  }, [active])

  return <nav className="profile-nav" aria-label="On this profile" ref={bar}>
    <div className="wrap wrap--wide" ref={list}>
      {sections.map(({ id, title, label }) => <Link key={id} to={'#' + id} state={state} preventScrollReset
        aria-current={active === id ? 'location' : undefined}
        onClick={event => {
          if (event.button || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
          document.getElementById(id)?.focus({ preventScroll: true })
        }}>{label ?? title}</Link>)}
    </div>
  </nav>
}
