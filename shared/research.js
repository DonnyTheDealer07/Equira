export const researchCategories = ['identity', 'history', 'conformation', 'coat', 'temperament', 'performance', 'uses', 'care', 'health', 'breeding', 'conservation', 'facts']
export const researchFields = [...researchCategories, 'height', 'weight', 'exercise', 'lifespan']
export const researchStatuses = ['documented', 'undocumented', 'conflicting', 'not-applicable']

export function validSource(source) {
  if (typeof source?.title !== 'string' || !source.title.trim() || typeof source.url !== 'string') return false
  try {
    const url = new URL(source.url)
    return url.protocol === 'https:' && Boolean(url.hostname) && !url.username && !url.password
  } catch {
    return false
  }
}

export function validReviewDate(date) {
  return typeof date === 'string' && /^\d{4}-\d\d-\d\d$/.test(date) &&
    Number.isFinite(Date.parse(date)) && new Date(date).toISOString().slice(0, 10) === date
}
