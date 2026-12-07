import editorial from '../../../../shared/data/media.json' with { type: 'json' }

export const dusk = editorial.find(image => image.localPath.endsWith('/field-dusk.webp'))
export const meadow = editorial.find(image => image.localPath.endsWith('/field-portrait.webp'))
export const hero = editorial.find(image => image.localPath.endsWith('/field-close.webp')) ?? dusk
export const featuredPhoto = (breed) => breed?.images.find(image => image.externalUrl) ?? breed?.images[0]
