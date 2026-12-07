export const directoryPageSize = 12
export const directoryTermLimit = 85
export const directorySelectionLimit = 8

export const directoryGroups = [
  { key: 'origin', label: 'Origin', all: 'All origins', options: 'origins' },
  { key: 'type', label: 'Breed type', all: 'All types', options: 'types' },
  { key: 'coat', label: 'Coat colour', all: 'All colours', options: 'coats' },
]

export const directorySorts = [
  { value: 'az', label: 'Name A–Z' },
  { value: 'za', label: 'Name Z–A' },
  { value: 'relevance', label: 'Search relevance' },
  { value: 'height-asc', label: 'Height: shortest first' },
  { value: 'height-desc', label: 'Height: tallest first' },
  { value: 'origin', label: 'Origin A–Z' },
]

export function directoryTerm(value) {
  return value.normalize('NFC').replace(/\s+/gu, ' ').trim().slice(0, directoryTermLimit)
}
