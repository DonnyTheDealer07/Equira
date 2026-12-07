let gsap
const loadMotion = import('gsap').then(module => { gsap = module.gsap }).catch(() => {})

export function navigationTimeline(panel, { rise, duration, stagger = 0, backdrop = false }) {
  let timeline
  let preference
  let completion
  let disposed = false
  let open = false

  function finish() {
    delete panel.dataset.animating
    const callback = completion
    completion = undefined
    callback?.()
  }

  function setup() {
    if (!gsap || disposed) return
    preference = gsap.matchMedia(panel)
    preference.add('(prefers-reduced-motion: no-preference)', () => {
      timeline = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' }, onReverseComplete: finish })
        .fromTo(panel, { opacity: 0, y: rise }, { opacity: 1, y: 0, duration, immediateRender: false }, 0)
      if (backdrop) {
        timeline.fromTo(panel, { '--dialog-shade': 0 }, { '--dialog-shade': .56, duration, immediateRender: false }, 0)
      }
      const items = panel.querySelectorAll('[data-nav-reveal]')
      if (stagger && items.length) {
        timeline.fromTo(items, { opacity: .5, y: 5 }, { opacity: 1, y: 0, duration: .16, stagger, immediateRender: false }, .035)
      }
      // Keep an already visible panel in place when motion loads or the preference changes.
      if (open) timeline.progress(1).pause()
      return () => {
        timeline = undefined
        if (!disposed) finish()
      }
    })
  }

  if (gsap) setup()
  else void loadMotion.then(setup)

  return {
    transition(next, finished) {
      open = next
      completion = finished
      if (open) {
        delete panel.dataset.animating
        timeline?.play()
      } else if (timeline?.time() > 0) {
        panel.dataset.animating = ''
        timeline.reverse()
      } else finish()
    },
    dispose() {
      disposed = true
      delete panel.dataset.animating
      preference?.revert()
    },
  }
}
