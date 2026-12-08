export const researchCategories = ['identity', 'history', 'conformation', 'coat', 'temperament', 'performance', 'uses', 'care', 'health', 'breeding', 'conservation', 'facts']
export const researchFields = [...researchCategories, 'height', 'weight', 'exercise', 'lifespan']
export const researchStatuses = ['documented', 'undocumented', 'conflicting', 'not-applicable']
export const auditFields = [
  'officialName', 'alternativeNames', 'country', 'region', 'classification', 'history', 'development', 'characteristics',
  'height', 'weight', 'lifespan', 'temperament', 'behaviour', 'trainability', 'commonUses', 'disciplines', 'coatColours',
  'markings', 'feeding', 'exercise', 'grooming', 'generalCare', 'health', 'genetics', 'environment', 'conservation',
  'population', 'photographs', 'references',
]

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

const nonempty = value => typeof value === 'string' && Boolean(value.trim())
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const unique = values => new Set(values).size === values.length
export function validProfileFinding(finding) {
  if (!finding || typeof finding !== 'object') return false
  const { id, field, title, status, text, checkedOn, sources, related, milestones, auditFields: claims } = finding
  return nonempty(id) && slugPattern.test(id) && researchFields.includes(field) && nonempty(title) &&
    researchStatuses.includes(status) && nonempty(text) && validReviewDate(checkedOn) &&
    Array.isArray(sources) && sources.length > 0 &&
    sources.every(source => validSource(source) && nonempty(source.publisher) && validReviewDate(source.accessedOn)) &&
    unique(sources.map(source => source.url)) &&
    (claims == null || (Array.isArray(claims) && claims.every(field => auditFields.includes(field)) && unique(claims))) &&
    (related == null || (Array.isArray(related) && related.every(item => item && nonempty(item.slug) && slugPattern.test(item.slug) && nonempty(item.reason)) &&
      unique(related.map(item => item.slug)))) &&
    (milestones == null || (Array.isArray(milestones) && milestones.length >= 2 &&
      milestones.every((item, index) => item && Number.isInteger(item.year) && item.year >= 1 &&
        item.year <= Number(checkedOn.slice(0, 4)) && (!index || milestones[index - 1].year < item.year) && nonempty(item.text))))
}
