import supplements from '../../../shared/data/phase-08-research.json' with { type: 'json' }

export function withProfileResearch(breed) {
  const additions = supplements[breed.slug]
  if (!additions?.length) return breed
  const findings = new Map((breed.research ?? []).map(item => [item.id, item]))
  let lastReviewed = breed.lastReviewed
  for (const item of additions) {
    const saved = findings.get(item.id)
    if (!saved || saved.checkedOn < item.checkedOn) findings.set(item.id, item)
    if (!lastReviewed || lastReviewed < item.checkedOn) lastReviewed = item.checkedOn
  }
  return { ...breed, research: [...findings.values()], lastReviewed }
}
