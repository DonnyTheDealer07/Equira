import { useEffect, useState } from 'react'
import { queryPath, request, RequestError } from '../services/catalogApi.js'

function useApi(path, retryUnavailable = false, debounce = 0, retain = false) {
  const [state, setState] = useState()
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (!path) return
    const controller = new AbortController()
    let retryTimer
    const load = () => request(path, controller.signal).then(({ data, mode }) => {
      if (!controller.signal.aborted) setState({ path, data, mode })
    }).catch((error) => {
      if (controller.signal.aborted) return
      const mode = error instanceof RequestError ? error.mode : undefined
      setState({ path, error, mode })
      if (retryUnavailable && attempt < 2 && error instanceof RequestError && (error.status === 0 || error.status === 408 || error.status >= 500)) {
        retryTimer = setTimeout(() => setAttempt(i => i + 1), 5000)
      }
    })
    let timer
    if (debounce) timer = setTimeout(load, debounce)
    else void load()
    return () => { controller.abort(); clearTimeout(timer); clearTimeout(retryTimer) }
  }, [path, attempt, retryUnavailable, debounce])
  const current = state?.path === path ? state : undefined
  return { ...current, previousData: retain && !current ? state?.data : undefined, loading: Boolean(path && !current),
    retry: () => { setState(undefined); setAttempt(i => i + 1) } }
}

export const useHome = () => useApi('/home')
export const useHealth = () => useApi('/health', true)
export const useBreeds = (query) => useApi(queryPath('/breeds', { ...query }))
export const useDirectoryBreeds = query => useApi(queryPath('/breeds', { ...query, fields: 'card' }), false, 0, true)
export const useBreedSearch = query => useApi(query ? queryPath('/breeds', { q: query, limit: 5, fields: 'suggestion', sort: 'relevance' }) : null, false, 180)
export const useBreed = (slug) => useApi('/breeds/' + encodeURIComponent(slug))
export const useBreedOptions = () => useApi('/breeds/options')
export const useBreedLookup = (slugs) => useApi(slugs.length ? queryPath('/breeds/lookup', { slugs: slugs.join(',') }) : null)
export const useFacts = (category) => useApi(queryPath('/facts', { category }))
export const useArticle = (slug) => useApi('/articles/' + encodeURIComponent(slug))
export const useTimeline = () => useApi('/history')
export const useColours = () => useApi('/coat-colours')
export const useMedia = () => useApi('/media')
