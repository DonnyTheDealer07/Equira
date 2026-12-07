import { useEffect, useState } from 'react'

const storageKey = 'equira.breed-comparison'
export const comparisonLimit = 3

function savedBreeds() {
  try {
    const entries = JSON.parse(sessionStorage.getItem(storageKey))
    if (!Array.isArray(entries)) return []
    const valid = entries.filter(entry => entry && typeof entry.slug === 'string' &&
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.slug) && entry.slug.length <= 100 &&
      typeof entry.name === 'string' && entry.name.length <= 120)
    return [...new Map(valid.map(({ slug, name }) => [slug, { slug, name }])).values()].slice(0, comparisonLimit)
  } catch {
    return []
  }
}

export function useBreedComparison() {
  const [selected, setSelected] = useState(savedBreeds)
  useEffect(() => {
    try { sessionStorage.setItem(storageKey, JSON.stringify(selected)) } catch { /* Current tab selection still works. */ }
  }, [selected])

  function toggle({ slug, name }) {
    setSelected(previous => previous.some(entry => entry.slug === slug)
      ? previous.filter(entry => entry.slug !== slug)
      : previous.length < comparisonLimit ? [...previous, { slug, name }] : previous)
  }

  return { selected, toggle, clear: () => setSelected([]) }
}
