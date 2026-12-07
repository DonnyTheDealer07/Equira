export function safePhotoLink(value) {
  if (typeof value !== 'string' || /\s/.test(value)) return undefined
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : undefined
  } catch {
    return undefined
  }
}

const bundledPath = value => typeof value === 'string' &&
  value.startsWith('/images/') && !value.includes('..') && /^\/[\w/.-]+\.(?:webp|avif|png|jpe?g)$/i.test(value)

export function photoKey(image) {
  if (image.sourceSha1) return image.sourceSha1
  try {
    const url = new URL(image.sourceUrl)
    return url.hostname + decodeURIComponent(url.pathname).replaceAll(' ', '_').toLowerCase()
  } catch {
    return image.localPath ?? image.externalUrl ?? image.title
  }
}

export function appendPhotographs(photos, additions = []) {
  if (!additions.length) return photos
  const keys = new Set(photos.map(photoKey))
  const sources = new Set(photos.map(photo => safePhotoLink(photo.sourceUrl)).filter(Boolean))
  return [...photos, ...additions.filter(photo => {
    const key = photoKey(photo)
    const source = safePhotoLink(photo.sourceUrl)
    if (keys.has(key) || sources.has(source)) return false
    keys.add(key)
    if (source) sources.add(source)
    return true
  })]
}

export function photoSources(image, use) {
  if (!image) return []
  const options = []
  const compact = use === 'thumbnail' || use === 'card'
  const external = safePhotoLink(image.externalUrl)
  if (external) {
    const variants = (image.variants ?? []).flatMap(item => {
      const url = safePhotoLink(item?.url)
      return url && Number.isInteger(item.width) && item.width > 0 && item.width < image.width
        ? [{ url, width: item.width }] : []
    }).sort((a, b) => a.width - b.width)
    const small = variants.at(-1)
    const full = { url: external, width: image.width }
    const responsive = [...variants, full]
    if (small) {
      options.push({ url: (compact ? small : full).url, srcSet: responsive.map(item => `${item.url} ${item.width}w`).join(', ') })
    }
    options.push({ url: full.url })
    options.push(...variants.slice().reverse().map(item => ({ url: item.url })))
  }
  if (bundledPath(image.localPath)) {
    const srcSet = bundledPath(image.widePath) && Number.isInteger(image.width) && image.width > 0 &&
      Number.isInteger(image.wideWidth) && image.wideWidth > image.width
      ? `${image.localPath} ${image.width}w, ${image.widePath} ${image.wideWidth}w` : undefined
    options.push({ url: image.localPath, srcSet })
    if (srcSet) options.push({ url: image.localPath }, { url: image.widePath })
  }
  const secure = safePhotoLink(image.secureUrl)
  if (secure && secure !== external) options.push({ url: secure })
  return options
}
