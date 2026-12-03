// Central business data. Real client data – do not change without confirmation.
export const site = {
  name: 'Vãn Nails',
  url: 'https://vannails-hamburg.de/',
  tagline: 'Eimsbüttel, Hamburg',
  whatsappNumber: '+4915788909077',
  whatsappDisplay: '+49 157 88909077',
  instagramHandle: '@vannails_hamburg',
  instagramUrl: 'https://instagram.com/vannails_hamburg',
  mapsUrl: 'https://www.google.com/maps/search/Osterstraße+31,+20259+Hamburg',
  address: {
    street: 'Osterstraße 31',
    postalCode: '20259',
    city: 'Hamburg',
    cityLine: '20259 Hamburg-Eimsbüttel',
  },
  hours: {
    weekdays: 'Montag – Samstag: 10:00 – 20:00 Uhr',
    sunday: 'Sonntag: Geschlossen',
  },
  availability: 'Oft noch heute Termin frei',
}

// Keyless Google Maps embed, built from the address above.
export const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent('Vãn Nails, Osterstraße 31, 20259 Hamburg')}&z=16&hl=de&output=embed`

export const whatsappMessage = 'Hallo Vãn Nails, ich möchte gerne einen Termin buchen für: '
export const whatsappLink = `https://wa.me/4915788909077?text=${encodeURIComponent(whatsappMessage)}`

// `id` = section id used for the active-state highlight while scrolling.
export const navLinks = [
  { label: 'Start', href: '/', id: 'start' },
  { label: 'Leistungen', href: '#services', id: 'services' },
  { label: 'Preise', href: '#pricing', id: 'pricing' },
  { label: 'Galerie', href: '#galerie', id: 'galerie' },
  { label: 'Über uns', href: '#about', id: 'about' },
  { label: 'Standort', href: '#location', id: 'location' },
]

/** Scroll back to the start of the page and drop any #hash from the URL. */
export function goHome(e?: Event) {
  if (window.location.pathname !== '/') return // let the browser navigate to "/"
  e?.preventDefault()
  window.scrollTo({ top: 0, behavior: 'smooth' })
  history.replaceState(history.state, '', '/')
}
