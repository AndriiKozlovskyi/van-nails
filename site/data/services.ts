// Single source of truth for services and prices.
// Service cards and the price list both read from `priceItems`.

export interface PriceItem {
  id: string
  name: string
  amount: number
  /** true → shown as "ab X €" */
  from?: boolean
}

export const priceItems: PriceItem[] = [
  { id: 'manicure', name: 'Klassische Maniküre', amount: 25, from: true },
  { id: 'pedicure', name: 'Wellness Pediküre inkl. Massage', amount: 38, from: true },
  { id: 'gel-new', name: 'Gel-Neumodellage (Natur)', amount: 45 },
  { id: 'gel-fill', name: 'Gel auffüllen', amount: 38 },
  { id: 'shellac', name: 'Shellac Maniküre', amount: 35 },
  { id: 'repair', name: 'Nagelreparatur (pro Nagel)', amount: 5 },
]

export const featuredPrice = {
  name: 'Pediküre mit French Gel',
  subtitle: 'Inklusive entspannender Massage',
  amount: 47,
  from: true,
}

export const formatPrice = (p: { amount: number; from?: boolean }) =>
  `${p.from ? 'ab ' : ''}${p.amount} €`

export const priceById = (id: string): PriceItem => {
  const item = priceItems.find((p) => p.id === id)
  if (!item) throw new Error(`Unknown price id: ${id}`)
  return item
}

export interface Service {
  id: string
  icon: string
  title: string
  description: string
  /** price list entry the card's "ab" price is taken from */
  priceId: string
  schemaType: string
  schemaDescription: string
}

export const services: Service[] = [
  {
    id: 'maniküre',
    icon: 'spa',
    title: 'Klassische Maniküre',
    description: 'Gepflegte Hände durch präzise Nagelhautentfernung, Formgebung und auf Wunsch hochwertigen Farblack.',
    priceId: 'manicure',
    schemaType: 'Maniküre',
    schemaDescription: 'Klassische Maniküre und Shellac Maniküre für gepflegte Hände.',
  },
  {
    id: 'pediküre',
    icon: 'footprint',
    title: 'Wellness Pediküre',
    description: 'Entspannung pur mit Fußbad, Peeling, Hornhautbehandlung und einer wohltuenden Massage.',
    priceId: 'pedicure',
    schemaType: 'Pediküre',
    schemaDescription: 'Wellness Pediküre inklusive entspannender Massage, mit und ohne French Gel.',
  },
  {
    id: 'gel',
    icon: 'brush',
    title: 'Gel-Nageldesign',
    description: 'Langanhaltende Brillanz und Stabilität. Von natürlicher Verstärkung bis zu kunstvollem Nail-Art.',
    priceId: 'gel-new',
    schemaType: 'Gel-Nägel',
    schemaDescription: 'Gel-Nageldesign, Modellage und Aufbau. Langanhaltende Brillanz und Stabilität.',
  },
]

/** Lowest price of a service, always shown as "ab X €" on the cards. */
export const servicePrice = (s: Service) => formatPrice({ amount: priceById(s.priceId).amount, from: true })
