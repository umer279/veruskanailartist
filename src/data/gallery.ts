export type GalleryImage = {
  id: string
  src: string
  alt: string
  placeholder?: boolean
}

export const galleryImages: GalleryImage[] = [
  {
    id: 'hero-work',
    src: '/images/hero.jpg',
    alt: 'Lavoro nail art professionale di Veruska',
  },
  {
    id: 'gallery-1',
    src: '/images/gallery-1.jpg',
    alt: 'Manicure e nail art — galleria Veruska',
  },
  {
    id: 'gallery-2',
    src: '/images/gallery-2.jpg',
    alt: 'Ricostruzione unghie — galleria Veruska',
  },
  {
    id: 'placeholder-1',
    src: '',
    alt: 'Nuovo lavoro in arrivo',
    placeholder: true,
  },
  {
    id: 'placeholder-2',
    src: '',
    alt: 'Nuovo lavoro in arrivo',
    placeholder: true,
  },
  {
    id: 'placeholder-3',
    src: '',
    alt: 'Nuovo lavoro in arrivo',
    placeholder: true,
  },
]
