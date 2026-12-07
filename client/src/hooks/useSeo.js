import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useSeo(title, description, image, structured) {
  const { pathname } = useLocation()
  const site = import.meta.env.VITE_SITE_URL?.replace(/\/$/, '')
  const schema = structured ? JSON.stringify(structured) : undefined
  useEffect(() => {
    document.title = title + ' | EQUIRA'
    const meta = (key, value, prop = false) => {
      const attribute = prop ? 'property' : 'name'
      const node = document.head.querySelector(`meta[${attribute}="${key}"]`) ?? document.createElement('meta')
      node.setAttribute(attribute, key)
      node.content = value
      document.head.append(node)
      return node
    }
    meta('description', description)
    meta('og:title', document.title, true)
    meta('og:description', description, true)
    const elements = []
    if (site) {
      const link = document.createElement('link')
      link.rel = 'canonical'
      link.href = site + pathname
      document.head.append(link)
      elements.push(link, meta('og:url', link.href, true))
      if (image) elements.push(meta('og:image', new URL(image, site).href, true))
    }
    if (schema) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.textContent = schema
      document.head.append(script)
      elements.push(script)
    }
    return () => elements.forEach(node => node.remove())
  }, [description, image, pathname, schema, site, title])
}
