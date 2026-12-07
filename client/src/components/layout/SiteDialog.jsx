import { useLayoutEffect, useRef } from 'react'
import { navigationTimeline } from '../../animations/navigationMotion.js'

export function SiteDialog({ kind, onDismiss, children }) {
  const dialog = useRef(null)
  const motion = useRef(null)
  const restorePage = useRef(null)

  useLayoutEffect(() => {
    const node = dialog.current
    const root = document.documentElement
    const { scrollX, scrollY } = window
    root.style.setProperty('--modal-scrollbar', Math.max(0, window.innerWidth - root.clientWidth) + 'px')
    node.showModal()
    function restore() {
      if (!node.open) return
      node.close()
      root.style.removeProperty('--modal-scrollbar')
      window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' })
    }
    restorePage.current = restore
    return restore
  }, [])

  useLayoutEffect(() => {
    const node = dialog.current
    node.querySelector('[data-dialog-focus]')?.focus({ preventScroll: true })
    const animation = navigationTimeline(node, kind === 'mobile'
      ? { rise: -8, duration: .23, stagger: .022, backdrop: true }
      : { rise: -9, duration: .22, backdrop: true })
    motion.current = animation
    animation.transition(true)
    return () => animation.dispose()
  }, [kind])

  function close() {
    motion.current.transition(false, () => {
      restorePage.current()
      onDismiss()
    })
  }

  function handleKeys(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      return
    }
    if (event.key !== 'Tab') return
    const items = [...event.currentTarget.querySelectorAll('a[href], button:not(:disabled), input:not(:disabled)')]
      .filter(control => control.getClientRects().length)
    const index = items.indexOf(document.activeElement)
    const next = event.shiftKey ? (index > 0 ? index - 1 : items.length - 1) : (index + 1) % items.length
    const target = items[next]
    if (!target) return

    event.preventDefault()
    target.focus({ preventScroll: true })
    const panel = event.currentTarget
    const frame = panel.getBoundingClientRect()
    const control = target.getBoundingClientRect()
    const padding = Number.parseFloat(getComputedStyle(panel).scrollPaddingTop) || 0
    const above = control.top - frame.top - padding
    const below = control.bottom - frame.bottom
    panel.scrollTop += Math.min(above, 0) || Math.max(below, 0)
  }

  return <dialog ref={dialog} id="site-dialog" className={`site-dialog site-dialog--${kind}`}
    aria-labelledby="site-dialog-title" onKeyDown={handleKeys}
    onCancel={event => { event.preventDefault(); close() }}
    onClick={event => { if (event.target === event.currentTarget) close() }}>
    {children(close)}
  </dialog>
}
