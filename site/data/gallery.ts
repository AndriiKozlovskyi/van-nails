// TODO: replace with real work photos from the studio (square, min. 800×800 px).
// Only distinct nail photos here – the hero image and the hero inset are not repeated.
// The grid adapts to 2–4 tiles in one row (up to 6 → 3 columns).
export interface GalleryItem {
  src: string
  alt: string
}

export const gallery: GalleryItem[] = [
  { src: '/images/2.jpg', alt: 'Nail-Art mit Blüten und Blattgold auf rosa Gel' },
  { src: '/images/1.jpg', alt: 'Natürliche rosa Gel-Nägel mit Glitzerstein' },
]
