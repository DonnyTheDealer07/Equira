import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useFragmentScroll(ready = true) {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!ready || !hash) return
    let id
    try { id = decodeURIComponent(hash.slice(1)) } catch { return }
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, ready])
}
