import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useSeo(title, description, image, structured, imageAlt) {
  const { pathname } = useLocation()
  const site = import.meta.env.VITE_SITE_URL?.replace(/\/$/, '')
  const schema = structured ? JSON.stringify(structured) : undefined
  const type = structured?.['@type'] === 'Article' ? 'article' : 'website'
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
      const link = document.head.querySelector('link[rel="canonical"]') ?? document.createElement('link')
      link.rel = 'canonical'
      link.href = site + pathname
      document.head.append(link)
      elements.push(link, meta('og:url', link.href, true))
      if (image) {
        elements.push(meta('og:image', new URL(image, site).href, true))
        if (imageAlt) elements.push(meta('og:image:alt', imageAlt, true))
        else document.head.querySelector('meta[property="og:image:alt"]')?.remove()
      } else {
        document.head.querySelector('meta[property="og:image"]')?.remove()
        document.head.querySelector('meta[property="og:image:alt"]')?.remove()
      }
    }
    meta('og:type', type, true)
    if (schema) {
      const script = document.getElementById('page-structured-data') ?? document.createElement('script')
      script.id = 'page-structured-data'
      script.type = 'application/ld+json'
      script.textContent = schema
      document.head.append(script)
      elements.push(script)
    } else document.getElementById('page-structured-data')?.remove()
    return () => elements.forEach(node => node.remove())
  }, [description, image, imageAlt, pathname, schema, site, title, type])
}
