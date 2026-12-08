import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

export function useFragmentScroll(ready = true, smooth = false) {
  const { pathname, hash, key } = useLocation()
  const navigation = useNavigationType()
  useEffect(() => {
    if (!ready || !hash) return
    let id
    try { id = decodeURIComponent(hash.slice(1)) } catch { return }
    const behavior = smooth && navigation === 'PUSH' && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant'
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior }))
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, key, ready, smooth, navigation])
}
