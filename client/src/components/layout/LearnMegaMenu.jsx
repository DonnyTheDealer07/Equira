import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { navigationTimeline } from '../../animations/navigationMotion.js'
import { learnGroups } from './navigation.js'

export function LearnMegaMenu({ active, open, onToggle, onClose }) {
  const region = useRef(null)
  const trigger = useRef(null)
  const panel = useRef(null)
  const motion = useRef(null)

  useLayoutEffect(() => {
    const animation = navigationTimeline(panel.current, { rise: 7, duration: .24, stagger: .025 })
    motion.current = animation
    return () => animation.dispose()
  }, [])

  useLayoutEffect(() => {
    motion.current.transition(open)
  }, [open])

  useLayoutEffect(() => {
    if (!open) return
    function dismissOutside(event) {
      if (!region.current?.contains(event.target)) onClose()
    }
    function dismissOnEscape(event) {
      if (event.key !== 'Escape') return
      event.preventDefault()
      onClose()
      trigger.current?.focus()
    }
    document.addEventListener('pointerdown', dismissOutside)
    document.addEventListener('keydown', dismissOnEscape)
    return () => {
      document.removeEventListener('pointerdown', dismissOutside)
      document.removeEventListener('keydown', dismissOnEscape)
    }
  }, [open, onClose])

  return <div ref={region} className="learn-disclosure" onBlur={event => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) onClose()
  }}>
    <button ref={trigger} type="button" className={active ? 'nav-item active' : 'nav-item'}
      aria-expanded={open} aria-controls="learn-mega-menu" onClick={onToggle}>
      Learn <ChevronDown size={15} aria-hidden="true" />
    </button>
    <div id="learn-mega-menu" ref={panel} className="learn-panel" inert={!open} aria-hidden={!open}>
      <p className="learn-panel-title">The Learning Library</p>
      <div className="learn-grid">
        {learnGroups.map(group => <div className="learn-group" key={group.label}>
          <p className="learn-group-label">{group.label}</p>
          <ul>{group.links.map(link => <li key={link.path} data-nav-reveal>
            <NavLink to={link.path} onClick={onClose} aria-describedby={`learn-description-${link.path.slice(1)}`}>
              <span>{link.label}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </NavLink>
            <p id={`learn-description-${link.path.slice(1)}`}>{link.description}</p>
          </li>)}</ul>
        </div>)}
      </div>
    </div>
  </div>
}
