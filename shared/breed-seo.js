import { photoSources, safePhotoLink } from './photos.js'

export function breedSeo(breed, site) {
  const primary = breed.images[0]
  const image = safePhotoLink(primary?.licenseUrl) ? photoSources(primary, 'hero')[0]?.url : undefined
  const canonical = site ? new URL('/breeds/' + breed.slug, site).href : undefined
  const imageUrl = image && site ? new URL(image, site).href : undefined
  return {
    title: breed.name, description: breed.description, canonical, image: imageUrl, imageAlt: imageUrl ? primary.alt : undefined,
    structured: {
      '@context': 'https://schema.org', '@type': 'Article', headline: breed.name, description: breed.description,
      about: { '@type': 'Thing', name: breed.name, ...(breed.alternativeNames.length && { alternateName: breed.alternativeNames }) },
      ...(canonical && { mainEntityOfPage: canonical }),
      ...(imageUrl && { image: imageUrl }),
    },
  }
}
