import type { GalleryImage } from '@/data/gallery'
import { SafeImage } from './SafeImage'

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image, index) => (
        <div
          key={image.id}
          className={`overflow-hidden rounded-2xl ${index === 0 ? 'sm:col-span-2 sm:row-span-2 sm:min-h-[320px]' : ''}`}
        >
          <SafeImage
            src={image.src}
            alt={image.alt}
            placeholder={image.placeholder}
            priority={index === 0}
            className="aspect-square min-h-[240px]"
          />
        </div>
      ))}
    </div>
  )
}
