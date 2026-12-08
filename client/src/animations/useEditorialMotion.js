import { useEffect } from 'react'

export function useEditorialMotion(scope, key, withScroll = true) {
  useEffect(() => {
    if (!withScroll && matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let revert
    let done = false
    Promise.all([import('gsap'), withScroll ? import('gsap/ScrollTrigger') : undefined]).then(([{ gsap }, scroll]) => {
      const root = scope.current
      if (done || !root) return
      if (scroll) gsap.registerPlugin(scroll.ScrollTrigger)
      const media = gsap.matchMedia(root)
      media.add({ animate: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 900px)' }, ({ conditions }) => {
        if (!conditions?.animate) return
        const entering = gsap.utils.toArray('[data-enter]', root)
        if (entering.length) gsap.from(entering, { opacity: 0, y: 18, duration: .75, stagger: .095, clearProps: 'all', ease: 'power2.out' })
        const visible = gsap.utils.toArray('[data-enter-visible]', root)
        if (visible.length) gsap.from(visible, { y: 9, duration: .5, stagger: .045, clearProps: 'transform', ease: 'power2.out' })
        if (!scroll) return
        gsap.utils.toArray('[data-reveal]', root).forEach(element => {
          if (element.getBoundingClientRect().top > innerHeight) {
            gsap.from(element, { opacity: .35, y: 22, duration: .65, clearProps: 'all', scrollTrigger: { trigger: element, start: 'top 94%', once: true } })
          }
        })
        if (conditions.desktop && root.querySelector('[data-parallax]')) {
          gsap.to(root.querySelector('[data-parallax]'), { yPercent: 6, ease: 'none', scrollTrigger: { trigger: root.querySelector('.hero'), start: 'top top', end: 'bottom top', scrub: true } })
        }
      })
      revert = () => media.revert()
    }).catch(() => {})
    return () => { done = true; revert?.() }
  }, [scope, key, withScroll])
}
