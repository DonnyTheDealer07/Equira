import { photoKey } from '@equira/shared/photos'
import { Eyebrow } from '../ui/Eyebrow.jsx'
import { cardPhotoSizes, Photo, PhotoCredit } from '../ui/Photo.jsx'

export function BreedGallery({ images }) {
  if (!images.length) return null
  return <section className="gallery" aria-labelledby="breed-photographs"><Eyebrow>Photography</Eyebrow><h2 id="breed-photographs">Photo Gallery</h2><div className="card-grid">{images.map(image => <figure key={photoKey(image)}><Photo image={image} use="card" sizes={cardPhotoSizes} /><figcaption><PhotoCredit image={image} /></figcaption></figure>)}</div></section>
}
